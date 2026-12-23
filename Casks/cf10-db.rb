# Staging guard. Replace the placeholder with the released, production-sealed archive's SHA-256.
cask "cf10-db" do
  version "1.0.0"
  sha256 "ce7cd2a054fa0e59151c2aba2937af4eec6b7f602db96d331131f14bcdb7e486"

  url "https://codeforge-cf10-hub.albatross-weather-storm-catalog.workers.dev/v1/db-download/#{version}/darwin-arm64",
      verified: "codeforge-cf10-hub.albatross-weather-storm-catalog.workers.dev/"
  name "CF-10 DB-Stream"
  desc "Local database stream compiler for Cloudflare D1, R2 and PostgreSQL"
  homepage "https://coreforge10.com/"

  depends_on arch: :arm64

  binary "coreforge-cf10-db-#{version}-darwin-arm64/cf10-db"
  binary "coreforge-cf10-db-#{version}-darwin-arm64/cf10-db-agent"

  caveats <<~EOS
    Check an existing shared CoreForge 10 lease with:
      cf10-db license-status
    Open setup for trial activation or key entry with:
      cf10-db ui
  EOS
end
