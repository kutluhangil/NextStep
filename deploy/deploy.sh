#!/usr/bin/env bash
# Runs on the Mac: tests and builds here, then serves the result from macmini-server.
set -euo pipefail

cd "$(dirname "$0")/.."
HOST="${SERVER_HOST:-kutluhan@macmini-server}"
APP="/srv/data/apps/nextstep/app"
SITE="https://nextstep.kutluhangil.dev"

for file in deploy/.env deploy/tunnel.env; do
  [ -f "$file" ] || { echo "$file is missing" >&2; exit 1; }
done

npm run lint
npm test
npm run build

ssh "$HOST" "mkdir -p $APP"
rsync -az --delete --exclude '*.test.ts' package.json api server dist "$HOST:$APP/"
docker --context macmini compose -f deploy/compose.yaml up -d --force-recreate --wait web
docker --context macmini compose -f deploy/compose.yaml up -d

for _ in $(seq 1 20); do
  if curl -fsS --max-time 5 "$SITE/" | cmp -s - dist/index.html; then
    echo "live: $SITE"
    exit 0
  fi
  sleep 3
done
echo "$SITE does not serve the new build" >&2
exit 1
