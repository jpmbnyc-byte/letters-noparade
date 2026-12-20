#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
work="$(mktemp -d)"
trap 'rm -rf "$work"' EXIT
# uv downloads a relocatable CPython build instead of the build image's interpreter.
# Use a private installation; the runtime archive never contains environment secrets.
uv_cmd=(uv)
if ! command -v uv >/dev/null; then
  python3 -m pip install --disable-pip-version-check --target "$work/tools" uv==0.13.15
  export PYTHONPATH="$work/tools"
  uv_cmd=(python3 -m uv)
fi
export UV_PYTHON_INSTALL_DIR="$work/managed"
export UV_PYTHON_INSTALL_BIN=false
"${uv_cmd[@]}" python install 3.12
py="$("${uv_cmd[@]}" python find --managed-python 3.12)"
mkdir -p "$work/runtime" netlify/generated
cp -a "$(dirname "$(dirname "$(realpath "$py")")")" "$work/runtime/python"
mkdir -p "$work/runtime/deps"
"${uv_cmd[@]}" pip install --python "$py" --target "$work/runtime/deps" --only-binary :all: -r requirements.txt
cp -a print "$work/runtime/print"
rm -rf "$work/runtime/print/out"
find "$work/runtime" -type d -name __pycache__ -prune -exec rm -rf {} +
cp scripts/render-print.py "$work/runtime/render-print.py"
# Real renderer smoke test, including all three manuscripts and both print files.
PYTHONPATH="$work/runtime/deps" "$work/runtime/python/bin/python3.12" scripts/check-manuscripts.py
for volume in god future body; do
  for kind in interior cover; do
    printf '{"k":"%s","v":"%s","m":"12","mo":"daily","n":"QA Proof","s":"2027-01-07","tz":"America/New_York"}' "$kind" "$volume" |
      PYTHONPATH="$work/runtime/deps" "$work/runtime/python/bin/python3.12" "$work/runtime/render-print.py" >"$work/proof.pdf"
    test "$(head -c 5 "$work/proof.pdf")" = "%PDF-"
    test "$(wc -c < "$work/proof.pdf")" -lt 4400000
  done
done
find "$work/runtime" -type d -name __pycache__ -prune -exec rm -rf {} +
tar -C "$work/runtime" -czf netlify/generated/letters-print.tar.gz python deps print render-print.py
test "$(wc -c < netlify/generated/letters-print.tar.gz)" -lt 50000000
echo "Print runtime built and six PDF smoke checks passed."
node scripts/test-netlify-print.mjs
