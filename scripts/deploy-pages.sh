#!/usr/bin/env bash
# Publish a preview of the site to GitHub Pages (the gh-pages branch of this repo's remote).
# The preview lives at https://<user>.github.io/<repo>/ and is set to noindex, so it never
# competes with darelwasl.com in search results.
# Usage: scripts/deploy-pages.sh <repo-name> [remote]
set -euo pipefail
REPO="${1:?repo name, e.g. darelwasl-site}"
REMOTE_URL="$(git remote get-url "${2:-origin}")"
cd "$(dirname "$0")/.."
rm -rf out
BASE_PATH="/$REPO" PREVIEW=1 npx next build
touch out/.nojekyll        # GitHub Pages would otherwise hide the _next folder
rm -f out/_redirects out/_headers  # Netlify / Cloudflare Pages only
cd out
git init -q -b gh-pages
git add -A
git commit -q -m "Preview build $(date -u +%Y-%m-%dT%H:%MZ)"
git push -f "$REMOTE_URL" gh-pages
rm -rf .git
echo "Pushed. Pages: Settings > Pages > Source: Deploy from a branch > gh-pages / (root)."
