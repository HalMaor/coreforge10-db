cask "cf10-db" do
  version "1.0.1"

  on_macos do
    on_arm do
      sha256 "ce7cd2a054fa0e59151c2aba2937af4eec6b7f602db96d331131f14bcdb7e486"
      url "https://codeforge-cf10-hub.albatross-weather-storm-catalog.workers.dev/v1/db-download/#{version}/darwin-arm64",
          verified: "codeforge-cf10-hub.albatross-weather-storm-catalog.workers.dev/"
      binary "coreforge-cf10-db-#{version}-darwin-arm64/cf10-db"
      binary "coreforge-cf10-db-#{version}-darwin-arm64/cf10-db-agent"
    end
  end

  on_linux do
    on_intel do
      sha256 "d24fd96dbd8f5e3db560cf8623ac9189cccea3491a7f05f48492b23437b091bf"
      url "https://codeforge-cf10-hub.albatross-weather-storm-catalog.workers.dev/v1/db-download/#{version}/linux-x86_64",
          verified: "codeforge-cf10-hub.albatross-weather-storm-catalog.workers.dev/"
      binary "coreforge-cf10-db-#{version}-linux-x86_64/cf10-db"
      binary "coreforge-cf10-db-#{version}-linux-x86_64/cf10-db-agent"
    end
  end

  name "CF-10 DB-Stream"
  desc "Local database stream compiler for Cloudflare D1, R2 and PostgreSQL"
  homepage "https://coreforge10.com/db-stream/"

  caveats <<~EOS
    CF-10 DB-Stream (v#{version}) is proprietary compiled software governed by
    CF10-TERMS-EULA-1.2 at https://coreforge10.com/terms/ (human interactive consent required).

    1. Open the branded 6-card local control console (trial, email login, 1-click AI agent setup):
         cf10-db ui
       (or in an interactive terminal / SSH session: cf10-db trial)
    2. Machines with an active CoreForge 10 desktop license unlock DB-Stream automatically:
         cf10-db license-status
    3. Export the companion Cloudflare Worker / Node runtime reader + license:
         cf10-db export-reader --out ./reader.mjs
  EOS
end
