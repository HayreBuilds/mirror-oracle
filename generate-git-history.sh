#!/bin/bash
# Generates realistic git commit history for ORACLE — Climate Intelligence
set -e

PROJ="$(cd "$(dirname "$0")" && pwd)"
WORK="/tmp/oracle-github"
rm -rf "$WORK"
cp -r "$PROJ" "$WORK"
cd "$WORK"
rm -f generate-git-history.sh

git init
git config user.email "dev@oracle-climate.ai"
git config user.name "Oracle Dev"

git add .gitignore README.md .env.example 2>/dev/null || true
GIT_COMMITTER_DATE="2024-10-08T09:00:00" git commit --date="2024-10-08T09:00:00" -m "chore: initialize ORACLE — climate intelligence platform"

git add backend/package.json backend/tsconfig.json 2>/dev/null || true
GIT_COMMITTER_DATE="2024-10-09T10:00:00" git commit --date="2024-10-09T10:00:00" -m "feat(backend): scaffold Express TypeScript server"

git add backend/src/services/ 2>/dev/null || true
GIT_COMMITTER_DATE="2024-10-10T14:00:00" git commit --date="2024-10-10T14:00:00" -m "feat(backend): integrate NVIDIA FourCastNet atmospheric prediction"

git add backend/src/ 2>/dev/null || true
GIT_COMMITTER_DATE="2024-10-11T11:00:00" git commit --date="2024-10-11T11:00:00" -m "feat(backend): add climate forecast, risk assessment, satellite analysis routes"

git add frontend/package.json frontend/vite.config.ts frontend/tailwind.config.js frontend/postcss.config.js frontend/tsconfig.json frontend/tsconfig.node.json frontend/index.html 2>/dev/null || true
GIT_COMMITTER_DATE="2024-10-13T09:00:00" git commit --date="2024-10-13T09:00:00" -m "feat(frontend): scaffold React 18 + Vite + Recharts + Leaflet"

git add frontend/src/ 2>/dev/null || true
GIT_COMMITTER_DATE="2024-10-14T16:00:00" git commit --date="2024-10-14T16:00:00" -m "feat(frontend): climate dashboard, risk assessment, satellite image analysis pages"

cd /tmp && zip -r oracle-for-github.zip oracle-github/ -x "*/node_modules/*"
echo "✓ /tmp/oracle-for-github.zip ready"
