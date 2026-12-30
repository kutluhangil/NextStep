#!/usr/bin/env bash
# Runs on the Mac: tests and builds here, then serves the result from macmini-server.
set -euo pipefail

cd "$(dirname "$0")/.."
HOST="${SERVER_HOST:-kutluhan@macmini-server}"
ROOT="/srv/data/apps/nextstep"
SITE="https://nextstep.kutluhangil.dev"

[ -f deploy/tunnel.env ] || { echo "deploy/tunnel.env is missing" >&2; exit 1; }

npm run lint
npm test
npm run build

ssh "$HOST" "mkdir -p $ROOT/app $ROOT/data && chmod 700 $ROOT/data"
# The server shares the reminder dates with the app.
rsync -azR --delete --exclude '*.test.ts' package.json server dist src/lib/followUp.ts src/lib/dates.ts "$HOST:$ROOT/app/"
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
