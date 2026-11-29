#!/usr/bin/env bash
# Deploy the static export (out/) to SiteGround: sacoriverlodgeandsuites.com
# SSH key "kai-deploy" (~/.ssh/id_ed25519) is registered in Site Tools > Devs > SSH Keys Manager.
set -euo pipefail
cd "$(dirname "$0")/.."

HOST="${SACO_SSH_HOST:-c109888.sgvps.net}"
PORT="${SACO_SSH_PORT:-18765}"
USER_="${SACO_SSH_USER:-u26-7yvj8vyzf9a9}"
KEY="${SACO_SSH_KEY:-$HOME/.ssh/id_ed25519}"
DOCROOT="www/sacoriverlodgeandsuites.com/public_html/"
SSH="ssh -i $KEY -o IdentitiesOnly=yes -p $PORT"

[ -f out/index.html ] || { echo "out/ missing: run npm run build first" >&2; exit 1; }
[ -f out/.htaccess ] || { echo "out/.htaccess missing" >&2; exit 1; }

# Snapshot the live docroot before overwriting it
$SSH "$USER_@$HOST" "tar czf ~/tmp/public_html-\$(date +%Y%m%d-%H%M%S).tgz -C www/sacoriverlodgeandsuites.com public_html"

rsync -az --delete --exclude='.well-known' -e "$SSH" out/ "$USER_@$HOST:$DOCROOT"

echo "Uploaded. Now flush the Dynamic Cache (no CLI for it on SiteGround):"
echo "  Site Tools > Speed > Caching > Dynamic Cache > Flush Cache"
echo "  https://tools.siteground.com/cacher?siteId=TFFEeVpYd0VJdz09"
echo "Then check: curl -s https://www.sacoriverlodgeandsuites.com/ | grep canonical"
