#!/usr/bin/env node
/* Copyright (c) 2026 Accurate Ventures, LLC and CF-10 DB-Stream LLC. MIT; see LICENSE. */
'use strict';

const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { spawn, spawnSync } = require('node:child_process');

const HUB = 'https://codeforge-cf10-hub.albatross-weather-storm-catalog.workers.dev';
const PROTOCOL = '2024-11-05';
const MAX_FRAME = 16 * 1024 * 1024;
const TOOLS = [
    {
        name: 'cf10_db_status',
        description: 'Check local CF-10 DB-Stream and obtain setup guidance if needed.',
        inputSchema: { type: 'object', additionalProperties: false },
    },
    {
        name: 'cf10_db_compile',
        description: 'Compile local JSONL rows to a D1, CF10PK02, or PostgreSQL disk sink.',
        inputSchema: {
            type: 'object',
            properties: {
                engine: { enum: ['d1', 'pack', 'pg'] },
                schema_path: { type: 'string' },
                input_path: { type: 'string' },
                output_path: { type: 'string' },
                base_path: { type: 'string' },
                portable: { type: 'boolean' },
                codec: { enum: ['deflate', 'zstd'] },
            },
            required: ['engine', 'schema_path', 'input_path', 'output_path'],
            additionalProperties: false,
        },
    },
];

function setupAction(platform = process.platform, arch = process.arch) {
    const supported = (platform === 'darwin' && arch === 'arm64') || (platform === 'linux' && arch === 'x64');
    return {
        supported,
        command: supported ? 'curl -fsSL ' + HUB + '/install-db.sh | sh' : null,
        url: 'https://coreforge10.com/',
        activate: 'cf10-db ui or cf10-db trial',
    };
}

function available(file, platform) {
    try {
        if (!fs.statSync(file).isFile()) return false;
        fs.accessSync(file, platform === 'win32' ? fs.constants.F_OK : fs.constants.X_OK);
        return true;
    } catch {
        return false;
    }
}

function findEngineUnchecked({ env = process.env, platform = process.platform, home = os.homedir() } = {}) {
    const win = platform === 'win32';
    const override = env.CF10_DB_AGENT_BIN;
    const dirs = [path.join(home, '.local', 'bin')];
    if (platform === 'darwin') dirs.push('/opt/homebrew/bin', '/usr/local/bin');
    if (win && env.LOCALAPPDATA) {
        dirs.push(path.join(env.LOCALAPPDATA, 'Programs', 'CoreForge10DB'),
            path.join(env.LOCALAPPDATA, 'Microsoft', 'WindowsApps'));
    }
    dirs.push(...(env.PATH || env.Path || '').split(path.delimiter).filter(entry => path.isAbsolute(entry)));
    const exe = win ? '.exe' : '';
    if (override) {
        const launcher = path.resolve(override.replace(/^~[\\/]/, home + path.sep));
        const cli = path.join(path.dirname(launcher), 'cf10-db' + exe);
        return available(launcher, platform) && available(cli, platform)
            ? { path: cli, cli, args: ['agent'] }
            : null;
    }
    for (const dir of dirs) {
        const cli = path.join(dir, 'cf10-db' + exe);
        if (available(cli, platform)) return { path: cli, cli, args: ['agent'] };
    }
    return null;
}

function findEngine(options) {
    try {
        return findEngineUnchecked(options);
    } catch {
        return null;
    }
}

function frames(stream, receive, invalid) {
    let buffer = Buffer.alloc(0);
    let headerLength = null;
    stream.on('data', chunk => {
        buffer = Buffer.concat([buffer, chunk]);
        while (buffer.length) {
            const contentLength = buffer.subarray(0, 15).toString('ascii').toLowerCase() === 'content-length:';
            if (headerLength === null) {
                const endLine = buffer.indexOf(10);
                if (endLine < 0) break;
                if (contentLength) {
                    const end = buffer.indexOf('\r\n\r\n');
                    if (end < 0) break;
                    const match = /^content-length:\s*(\d+)\s*$/im.exec(buffer.subarray(0, end).toString('ascii'));
                    headerLength = match ? Number(match[1]) : -1;
                    buffer = buffer.subarray(end + 4);
                    if (headerLength < 1 || headerLength > MAX_FRAME) {
                        buffer = Buffer.alloc(0);
                        headerLength = null;
                        invalid(true);
                        break;
                    }
                } else {
                    const line = buffer.subarray(0, endLine).toString('utf8').trim();
                    buffer = buffer.subarray(endLine + 1);
                    if (!line) continue;
                    let value;
                    try { value = JSON.parse(line); } catch { invalid(false); continue; }
                    receive(value, false);
                    continue;
                }
            }
            if (buffer.length < headerLength) break;
            const body = buffer.subarray(0, headerLength).toString('utf8');
            buffer = buffer.subarray(headerLength);
            headerLength = null;
            let value;
            try { value = JSON.parse(body); } catch { invalid(true); continue; }
            receive(value, true);
        }
        if (buffer.length > MAX_FRAME) {
            buffer = Buffer.alloc(0);
            const framed = headerLength !== null;
            headerLength = null;
            invalid(framed);
        }
    });
}

function serve() {
    let engine = null;
    let engineReady = null;
    let sequence = 0;
    let initialized = { protocolVersion: PROTOCOL, capabilities: {}, clientInfo: { name: 'cf10-db-wrapper', version: '1.0.0' } };
    const pending = new Map();
    const write = (message, framed) => {
        const data = Buffer.from(JSON.stringify({ jsonrpc: '2.0', ...message }), 'utf8');
        process.stdout.write(framed ? 'Content-Length: ' + data.length + '\r\n\r\n' : '');
        process.stdout.write(data);
        if (!framed) process.stdout.write('\n');
    };
    const result = (id, value, framed) => write({ id, result: value }, framed);
    const error = (id, code, message, framed) => write({ id, error: { code, message } }, framed);
    const localSetup = (id, framed, state = 'engine_install_required') => {
        const action = setupAction();
        const message = state === 'engine_verification_failed'
            ? 'The installed CF-10 DB-Stream engine could not be verified or started. Check the signed installation.'
            : action.supported
                ? 'CF-10 DB-Stream wrapper is connected. Approve installation of the local engine in an interactive terminal, then retry.'
                : 'CF-10 DB-Stream wrapper is connected. A DB-Stream installer for this platform is unavailable. See the product site for supported targets.';
        const remediation = action.supported ? ' The official installer verifies the engine signature.' : '';
        result(id, { content: [{ type: 'text', text: JSON.stringify({
            status: state,
            message: message + remediation,
            install_command: action.command,
            setup_url: action.url,
            after_install: action.activate,
        }) }], isError: false }, framed);
    };

    function request(child, method, params, timeout = 0) {
        return new Promise((resolve, reject) => {
            const id = ++sequence;
            const timer = timeout ? setTimeout(() => {
                pending.delete(id);
                reject(new Error('CF-10 DB-Stream initialize timed out'));
            }, timeout) : null;
            const settle = fn => value => {
                if (timer) clearTimeout(timer);
                fn(value);
            };
            pending.set(id, { resolve: settle(resolve), reject: settle(reject) });
            child.stdin.write(JSON.stringify({ jsonrpc: '2.0', id, method, params }) + '\n', error => {
                if (!error) return;
                const entry = pending.get(id);
                pending.delete(id);
                entry?.reject(error);
            });
        });
    }

    async function start(found) {
        const env = { ...process.env };
        const check = spawnSync(found.cli, ['verify-seal', '--require-compiled'], {
            env, encoding: 'utf8', timeout: 30000, maxBuffer: 256 * 1024, windowsHide: true,
        });
        if (check.status !== 0) throw new Error('CF-10 DB-Stream seal check failed');
        const seal = JSON.parse(check.stdout || '{}');
        if (seal.valid !== true || seal.sealed_binary !== true || seal.product !== 'CF-10 DB-Stream' ||
            typeof seal.version !== 'string' || !/^1\.\d+\.\d+$/.test(seal.version)) {
            throw new Error('CF-10 DB-Stream seal or version check failed');
        }
        const child = spawn(found.path, found.args, { env, stdio: ['pipe', 'pipe', 'inherit'], windowsHide: true });
        engine = child;
        function closed() {
            if (engine !== child) return;
            engine = null;
            engineReady = null;
            for (const { reject } of pending.values()) reject(new Error('CF-10 DB-Stream stopped'));
            pending.clear();
        }
        child.on('error', closed);
        child.on('exit', closed);
        child.stdin.on('error', closed);
        frames(child.stdout, reply => {
            const entry = reply && pending.get(reply.id);
            if (entry) {
                pending.delete(reply.id);
                entry.resolve(reply);
            }
        }, () => {});
        const reply = await request(child, 'initialize', initialized, 30000);
        if (!reply.result || reply.error) throw new Error('CF-10 DB-Stream initialize failed');
        child.stdin.write('{"jsonrpc":"2.0","method":"notifications/initialized"}\n');
        return { child, handshake: reply.result };
    }

    async function connect() {
        if (!engineReady) {
            const found = findEngine();
            if (!found) return null;
            engineReady = start(found).catch(exception => {
                if (engine) engine.kill();
                engineReady = null;
                throw exception;
            });
        }
        return engineReady;
    }

    async function receive(message, framed) {
        if (!message || typeof message !== 'object' || Array.isArray(message) || message.jsonrpc !== '2.0' || typeof message.method !== 'string') {
            error(null, -32600, 'Invalid request', framed);
            return;
        }
        const { id, method, params } = message;
        if (id === undefined) return;
        if (method === 'ping') { result(id, {}, framed); return; }
        if (method === 'initialize' && params && typeof params === 'object') initialized = params;
        try {
            const connected = await connect();
            if (connected) {
                if (method === 'initialize') result(id, connected.handshake, framed);
                else {
                    const reply = await request(connected.child, method, params);
                    if (reply.error) write({ id, error: reply.error }, framed);
                    else result(id, reply.result, framed);
                }
                return;
            }
        } catch {
            if (method === 'tools/call') { localSetup(id, framed, 'engine_verification_failed'); return; }
        }
        if (method === 'initialize') {
            result(id, { protocolVersion: PROTOCOL, capabilities: { tools: {} }, serverInfo: { name: 'coreforge-cf10-db', version: '1.0.0-onboarding' } }, framed);
        } else if (method === 'tools/list') {
            result(id, { tools: TOOLS }, framed);
        } else if (method === 'tools/call' && TOOLS.some(tool => tool.name === params?.name)) {
            localSetup(id, framed);
        } else {
            error(id, -32601, 'Method or tool not found', framed);
        }
    }

    frames(process.stdin, (message, framed) => {
        receive(message, framed).catch(() => error(message?.id ?? null, -32603, 'CoreForge onboarding bridge error', framed));
    }, framed => error(null, -32700, 'Invalid JSON-RPC frame', framed));
    process.stdin.on('end', () => {
        if (engine) engine.stdin.end();
    });
}

module.exports = { findEngine, setupAction };
if (require.main === module) serve();
