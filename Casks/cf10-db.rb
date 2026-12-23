cask "cf10-db" do
  version "1.0.0"

  on_macos do
    on_arm do
      sha256 "c2d63825fa20879dea75aaa17254b5066051a757f046238a789f0a96dfd7f286"
      url "https://codeforge-cf10-hub.albatross-weather-storm-catalog.workers.dev/v1/db-download/#{version}/darwin-arm64",
          verified: "codeforge-cf10-hub.albatross-weather-storm-catalog.workers.dev/"
      binary "coreforge-cf10-db-#{version}-darwin-arm64/cf10-db"
      binary "coreforge-cf10-db-#{version}-darwin-arm64/cf10-db-agent"
    end
  end

  on_linux do
    on_intel do
      sha256 "d6b3364bfec4283c35c0b7f7b84607e7a4b71c43d6921d4aedc6b0cd6d359c15"
      url "https://codeforge-cf10-hub.albatross-weather-storm-catalog.workers.dev/v1/db-download/#{version}/linux-x86_64",
          verified: "codeforge-cf10-hub.albatross-weather-storm-catalog.workers.dev/"
      binary "coreforge-cf10-db-#{version}-linux-x86_64/cf10-db"
      binary "coreforge-cf10-db-#{version}-linux-x86_64/cf10-db-agent"
    end
  end

  name "CF-10 DB-Stream"
  desc "Local database stream compiler for Cloudflare D1, R2 and PostgreSQL"
  homepage "https://coreforge10.com/"

  caveats <<~EOS
    CF-10 DB-Stream (v#{version}) is proprietary compiled software governed by
    CF10-TERMS-EULA-1.2 at https://coreforge10.com/terms/ (human interactive consent required).

    1. Check automatic zero-second-key CoreForge 10 bundle recognition:
         cf10-db license-status
    2. Or start/activate a standalone 14-day (336-hour) free trial:
         cf10-db ui
       (or in an interactive terminal: cf10-db trial)
    3. Export the companion Cloudflare Worker / Node runtime reader + license:
         cf10-db export-reader --out ./reader.mjs
  EOS
end
