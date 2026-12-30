#!/usr/bin/env bash
set -euo pipefail
project_root=$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)
cd "$project_root"
rm -rf dist
mkdir -p dist/server dist/.openai
node scripts/compile.mjs
cp .openai/hosting.json dist/.openai/hosting.json
cp -r drizzle dist/drizzle
echo "Built $project_root/dist"
