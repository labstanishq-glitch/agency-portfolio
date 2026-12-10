#!/usr/bin/env bash
# Build a static Next.js client and package for Hostinger Shared Hosting.
set -euo pipefail

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
CLIENT_DIR="${1:-$ROOT/agency-kit/client-starter}"
MODE="${MODE:-zip}"
ZIP_NAME="${ZIP_NAME:-hostinger-deploy.zip}"
ENV_DEPLOY="${ENV_DEPLOY:-$CLIENT_DIR/.env.deploy}"

usage() {
  cat <<EOF
Usage: $(basename "$0") [client-project-dir]

Environment (shell or .env.deploy in the client folder):
  MODE=zip|sftp|ftp       Delivery mode (default: zip)
  ZIP_NAME=name.zip       Output zip filename (default: hostinger-deploy.zip)
  SFTP_HOST=...           Required for sftp/ftp (e.g. ftp.yourdomain.com)
  SFTP_USER=...           Hostinger FTP/SFTP username (often u123456789)
  SFTP_PASS=...           FTP password (omit if using SSH key with lftp)
  SFTP_REMOTE_DIR=...     Remote folder (default: public_html)

New client workflow:
  1. cp -R agency-kit/client-starter clients/your-client
  2. Edit clients/your-client/src/lib/{brand,site,services}.ts
  3. Optional: clients/your-client/.env.local with NEXT_PUBLIC_CONTACT_WEBHOOK_URL
  4. $(basename "$0") clients/your-client

Zip upload (hPanel):
  Build creates .deploy/hostinger-deploy.zip — upload to public_html and Extract.

Automated SFTP/FTP (lftp):
  cp agency-kit/client-starter/.env.deploy.example clients/your-client/.env.deploy
  # fill SFTP_* values, then:
  $(basename "$0") clients/your-client

Examples:
  $(basename "$0") agency-kit/client-starter
  MODE=sftp $(basename "$0") ./clients/acme-co
EOF
}

if [[ "${1:-}" == "-h" || "${1:-}" == "--help" ]]; then
  usage
  exit 0
fi

if [[ -f "$ENV_DEPLOY" ]]; then
  echo "→ Loading deploy env from $ENV_DEPLOY"
  set -a
  # shellcheck disable=SC1090
  source "$ENV_DEPLOY"
  set +a
fi

if [[ ! -f "$CLIENT_DIR/package.json" ]]; then
  echo "Error: No package.json in $CLIENT_DIR" >&2
  exit 1
fi

echo "→ Building client in $CLIENT_DIR"
cd "$CLIENT_DIR"
CLIENT_DIR="$(pwd)"

if [[ ! -d node_modules ]]; then
  npm ci 2>/dev/null || npm install
fi

npm run build

if [[ ! -d out ]]; then
  echo "Error: build did not produce out/ — check next.config output: 'export'" >&2
  exit 1
fi

ARTIFACT_DIR="$CLIENT_DIR/.deploy"
mkdir -p "$ARTIFACT_DIR"
ZIP_PATH="$ARTIFACT_DIR/$ZIP_NAME"

echo "→ Creating $ZIP_PATH"
rm -f "$ZIP_PATH"
# Zip runs with cwd=out/; ZIP_PATH must be absolute or zip writes under out/
(cd out && zip -r -q "$ZIP_PATH" .)

echo "✓ Static site ready: $CLIENT_DIR/out/"
echo "✓ Zip package: $ZIP_PATH"

case "$MODE" in
  zip)
    cat <<INSTRUCTIONS

Hostinger zip deploy:
  1. hPanel → Websites → Manage → File Manager → public_html
  2. Upload: $ZIP_PATH
  3. Right-click the zip → Extract (contents must sit directly in public_html)

INSTRUCTIONS
    ;;
  sftp | ftp)
    : "${SFTP_HOST:?Set SFTP_HOST in shell or $ENV_DEPLOY}"
    : "${SFTP_USER:?Set SFTP_USER in shell or $ENV_DEPLOY}"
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