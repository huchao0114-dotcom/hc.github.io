#!/usr/bin/env bash
set -euo pipefail

PORT="${1:-8081}"
HOST="${2:-192.168.2.180}"
ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

cd "$ROOT_DIR"
echo "Serving eRob 110I robot joint static page from: $ROOT_DIR"
echo "Listening on: http://$HOST:$PORT/"
echo "Intranet preview URL: http://192.168.2.180:$PORT/"
echo "Press Ctrl+C to stop."
python3 -m http.server "$PORT" --bind "$HOST"
