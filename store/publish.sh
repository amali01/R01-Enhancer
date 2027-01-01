#!/usr/bin/env bash
# Sends store/R01E_chrome_store.zip to the Chrome Web Store for review. Needs STORE_ITEM (publishers/<id>/items/<id>) and STORE_TOKEN.
set -euo pipefail
cd "$(dirname "$0")"
api=${STORE_API:-https://chromewebstore.googleapis.com}
call() { curl -sS --fail-with-body --max-time 120 -H "Authorization: Bearer $STORE_TOKEN" "$@"; }

reply=$(call -X POST -T R01E_chrome_store.zip "$api/upload/v2/$STORE_ITEM:upload") || { echo "$reply" >&2; exit 1; }
state=$(jq -r .uploadState <<<"$reply")
for _ in {1..30}; do
  [[ $state == *IN_PROGRESS ]] || break
  sleep "${STORE_WAIT:-5}"
  reply=$(call "$api/v2/$STORE_ITEM:fetchStatus") || { echo "$reply" >&2; exit 1; }
  state=$(jq -r .lastAsyncUploadState <<<"$reply")
done
if [[ $state != SUCCEEDED ]]; then
  echo "Upload failed: $reply" >&2
  exit 1
fi
call -X POST -H 'Content-Type: application/json' -d '{}' "$api/v2/$STORE_ITEM:publish"
