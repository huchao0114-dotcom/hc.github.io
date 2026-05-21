#!/usr/bin/env bash
set -euo pipefail

REMOTE_URL="${1:-}"
COMMIT_MESSAGE="${2:-Deploy eRob110 I V6 static page}"
ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

if [[ -z "$REMOTE_URL" ]]; then
  echo "Usage: ./deploy-github-pages.sh <git-remote-url> [commit-message]"
  echo "Example: ./deploy-github-pages.sh git@github.com:your-org/erob110-i-v6-page.git"
  exit 1
fi

cd "$ROOT_DIR"

if [[ ! -d .git ]]; then
  git init -b main
fi

if ! git config user.name >/dev/null; then
  git config user.name "ZeroErr Web Deploy"
fi

if ! git config user.email >/dev/null; then
  git config user.email "web-deploy@zeroerr.local"
fi

git add .

if git diff --cached --quiet; then
  echo "No staged changes to commit."
else
  git commit -m "$COMMIT_MESSAGE"
fi

if git remote get-url origin >/dev/null 2>&1; then
  git remote set-url origin "$REMOTE_URL"
else
  git remote add origin "$REMOTE_URL"
fi

git branch -M main
git push -u origin main

echo "Pushed to GitHub. In the repository, set Settings -> Pages -> Source to GitHub Actions."
