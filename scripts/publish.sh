#!/usr/bin/env bash
# Puts the site on https://waslarabia.com:
#   bash scripts/publish.sh
# It builds the pages, tests them and pushes them to the branch "live" of this repository. The server looks at that
# branch every five minutes (server/site.sh in projecthuda/wasl-crm) and takes them. To go back, push an older commit's
# pages the same way.
set -euo pipefail
cd "$(dirname "$0")/.."
remote=$(git remote get-url "${1:-origin}")
if [ -n "$(git status --porcelain)" ]; then
  echo "There are changes that are not committed yet. The live site should be a version that can be found again."
  exit 1
fi
from=$(git rev-parse --short HEAD)
npm test > /dev/null
rm -rf out
env -u BASE_PATH -u PREVIEW npx next build > /dev/null
url=$(sed -n 's/^  url: "\(.*\)",$/\1/p' content/site.ts)
grep -q "<loc>$url" out/sitemap.xml || { echo "The sitemap is not for $url."; exit 1; }
grep -q "^Allow: /" out/robots.txt || { echo "robots.txt does not let search engines in."; exit 1; }
if grep -lE 'name="robots" content="[^"]*noindex' $(find out -name '*.html' ! -name '404.html' ! -name '_not-found.html'); then
  echo "These pages are hidden from search engines."
  exit 1
fi
cd out
git init -q -b live
git add -A
git -c user.name="Claude" -c user.email="noreply@anthropic.com" commit -q -m "The site at $from"
git push -qf "$remote" live
rm -rf .git
echo "Published $from. It is on $url within about five minutes."
