#!/usr/bin/env bash
# Publishes deploy/firestore.rules with the signed-in gcloud account. Earlier rulesets stay in Firebase.
set -euo pipefail

cd "$(dirname "$0")"
PROJECT="nextstep-app-dd68a"
API="https://firebaserules.googleapis.com/v1/projects/$PROJECT"

call() {
  # The token goes through a file descriptor, so it never shows up in the process list.
  curl -fsS -X "$1" "$2" --data-binary @- \
    -H @<(printf 'Authorization: Bearer %s\n' "$(gcloud auth print-access-token)") \
    -H "x-goog-user-project: $PROJECT" -H 'Content-Type: application/json'
}
field() { node -pe 'JSON.parse(require("fs").readFileSync(0, "utf8")).'"$1"; }

RULESET=$(node -pe 'JSON.stringify({ source: { files: [{ name: "firestore.rules", content: require("fs").readFileSync("firestore.rules", "utf8") }] } })' \
  | call POST "$API/rulesets" | field name)
printf '{"release":{"name":"projects/%s/releases/cloud.firestore","rulesetName":"%s"}}' "$PROJECT" "$RULESET" \
  | call PATCH "$API/releases/cloud.firestore" | field rulesetName
