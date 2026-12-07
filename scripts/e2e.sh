#!/bin/sh
# Runs the extension in an isolated Extension Development Host (own user-data-dir),
# applies + re-applies + undoes the layout and checks settings.json is back to the original.
set -eu

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
TMP="$(mktemp -d)"
USER_DIR="$TMP/user-data"
SETTINGS="$USER_DIR/User/settings.json"
ORIGINAL="$TMP/original-settings.json"
export MIDNIGHT_E2E_OUT="$TMP/result.txt"

mkdir -p "$USER_DIR/User"
# Mix of: keys the layout touches with custom values, a key it touches that is absent, an unrelated key.
cat > "$ORIGINAL" <<'JSON'
{
  "workbench.colorTheme": "Dark Modern",
  "editor.fontSize": 15,
  "editor.minimap.enabled": true,
  "files.autoSave": "afterDelay",
  "workbench.startupEditor": "none",
  "security.workspace.trust.enabled": false
}
JSON
cp "$ORIGINAL" "$SETTINGS"

code --new-window --wait \
  --user-data-dir "$USER_DIR" \
  --extensions-dir "$TMP/extensions" \
  --disable-extensions \
  --extensionDevelopmentPath="$ROOT" \
  --extensionTestsPath="$ROOT/out/test/e2e.js" || true

echo "Extension test result: $(cat "$MIDNIGHT_E2E_OUT" 2>/dev/null || echo 'NO RESULT')"

node -e '
const fs = require("fs");
const [a, b] = process.argv.slice(1).map(f => JSON.parse(fs.readFileSync(f, "utf8")));
const sort = o => JSON.stringify(Object.keys(o).sort().reduce((r, k) => (r[k] = o[k], r), {}));
if (sort(a) !== sort(b)) { console.error("settings.json DIFFERS\n--- original\n" + sort(a) + "\n--- final\n" + sort(b)); process.exit(1); }
console.log("settings.json restored to original state: OK");
' "$ORIGINAL" "$SETTINGS"

grep -q '^PASS$' "$MIDNIGHT_E2E_OUT"
rm -rf "$TMP"
