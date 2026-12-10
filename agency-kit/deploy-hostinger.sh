#!/usr/bin/env bash
# Build a static Next.js client and package for Hostinger Shared Hosting.
set -euo pipefail

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
CLIENT_DIR="${1:-$ROOT/agency-kit/client-starter}"
MODE="${MODE:-zip}"
ZIP_NAME="${ZIP_NAME:-hostinger-deploy.zip}"

usage() {
  cat <<EOF
Usage: $(basename "$0") [client-project-dir]

Environment:
  MODE=zip|sftp|ftp     Delivery mode (default: zip)
  ZIP_NAME=name.zip     Output zip filename (default: hostinger-deploy.zip)
  SFTP_HOST=...         Required for sftp/ftp
  SFTP_USER=...
  SFTP_PASS=...         Or use SSH key auth with lftp
  SFTP_REMOTE_DIR=public_html

Examples:
  $(basename "$0") agency-kit/client-starter
  MODE=sftp SFTP_HOST=ftp.example.com SFTP_USER=u123 $(basename "$0") ./clients/acme
EOF
}

if [[ "${1:-}" == "-h" || "${1:-}" == "--help" ]]; then
  usage
  exit 0
fi

if [[ ! -f "$CLIENT_DIR/package.json" ]]; then
  echo "Error: No package.json in $CLIENT_DIR" >&2
  exit 1
fi

echo "→ Building client in $CLIENT_DIR"
cd "$CLIENT_DIR"

if [[ ! -d node_modules ]]; then
  npm ci 2>/dev/null || npm install
fi

npm run build

if [[ ! -d out ]]; then
  echo "Error: build did not produce out/ — check next.config output: 'export'" >&2
  exit 1
fi

STAMP="$(date +%Y%m%d-%H%M%S)"
ARTIFACT_DIR="$CLIENT_DIR/.deploy"
mkdir -p "$ARTIFACT_DIR"
ZIP_PATH="$ARTIFACT_DIR/$ZIP_NAME"

echo "→ Creating $ZIP_PATH"
rm -f "$ZIP_PATH"
(cd out && zip -r -q "$ZIP_PATH" .)

echo "✓ Static site ready: $CLIENT_DIR/out/"
echo "✓ Zip package: $ZIP_PATH"

case "$MODE" in
  zip)
    echo "Upload $ZIP_PATH via hPanel → File Manager → public_html → Extract"
    ;;
  sftp | ftp)
    : "${SFTP_HOST:?Set SFTP_HOST}"
    : "${SFTP_USER:?Set SFTP_USER}"
    REMOTE="${SFTP_REMOTE_DIR:-public_html}"
    if ! command -v lftp >/dev/null 2>&1; then
      echo "Error: install lftp for sftp/ftp mode (brew install lftp)" >&2
      exit 1
    fi
    echo "→ Uploading out/ to $SFTP_USER@$SFTP_HOST:$REMOTE"
    LFTP_OPTS=(-u "$SFTP_USER${SFTP_PASS:+,$SFTP_PASS}")
  if [[ "$MODE" == "sftp" ]]; then
      lftp "${LFTP_OPTS[@]}" "sftp://$SFTP_HOST" -e "set sftp:auto-confirm yes; mirror -R --delete --verbose out $REMOTE; quit"
    else
      lftp "${LFTP_OPTS[@]}" "ftp://$SFTP_HOST" -e "mirror -R --delete --verbose out $REMOTE; quit"
    fi
    echo "✓ Upload complete"
    ;;
  *)
    echo "Unknown MODE=$MODE (use zip, sftp, or ftp)" >&2
    exit 1
    ;;
esac