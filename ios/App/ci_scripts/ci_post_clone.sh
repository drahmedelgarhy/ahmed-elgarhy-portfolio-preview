#!/bin/bash
set -euo pipefail

# Xcode Cloud post-clone hook for Ahmed Elgarhy Capacitor 8 iOS App
cd "$CI_PRIMARY_REPOSITORY_PATH"

export HOMEBREW_NO_AUTO_UPDATE=1
export PATH="/opt/homebrew/opt/node@22/bin:/usr/local/opt/node@22/bin:/opt/homebrew/bin:$PATH"

if ! command -v node >/dev/null 2>&1; then
  brew install node@22
fi

echo "Node version: $(node -v)"
npm ci --no-audit --no-fund
NEXT_PUBLIC_SITE_URL="${NEXT_PUBLIC_SITE_URL:-https://ahmedelgarhy.com}" npm run build:mobile
npx cap sync ios
echo "Xcode Cloud post-clone complete."
