#!/usr/bin/env bash
# Builds store/R01E_chrome_store.zip for the Chrome Web Store. It differs from the normal package in two ways:
# Chrome updates store add-ons itself, so there is no update notice, and the star links only open our GitHub page.
set -euo pipefail
cd "$(dirname "$0")/.."
out=$(mktemp -d)
trap 'rm -rf "$out"' EXIT

mkdir "$out/icons"
cp -r manifest.json features popup support "$out/"
cp icons/enhancer-*.png "$out/icons/"
rm "$out/support/star.js" "$out/support/update.js"
cp store/click.js "$out/support/click.js"
jq 'del(.browser_specific_settings)
  | .content_scripts |= (map(select(.js != ["support/star.js"])) | map(.js -= ["support/update.js"]))' manifest.json > "$out/manifest.json"
sed -i '/<div class="update" hidden>/,/<\/div>/d; /support\/update\.js/d' "$out/popup/popup.html"
sed -i 's/stars our GitHub project from your account/opens our GitHub project/; s/Stars our GitHub project from your account/Opens our GitHub project/' \
  "$out/popup/popup.html" "$out/features/ui.js" "$out/support/starButton.js"

if grep -rnE 'star\.js|update\.js|from your account|releases/|githubusercontent' "$out"; then
  echo "The lines above belong to the normal package only" >&2
  exit 1
fi
rm -f store/R01E_chrome_store.zip
(cd "$out" && zip -qr "$OLDPWD/store/R01E_chrome_store.zip" .)
