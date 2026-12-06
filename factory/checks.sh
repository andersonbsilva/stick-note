#!/usr/bin/env bash
# The repo's checks. Exit 0 only when the branch is fit to review.
#
# The gate runs this script from the main checkout with the job's worktree as
# the working directory. Keep it fast, deterministic and non-interactive: no
# watch modes, no prompts, nothing that rewrites files.
set -euo pipefail

echo "==> syntax: app.js"
node --check app.js

echo "==> html: index.html references existing assets"
for asset in $(grep -oE '(href|src)="[^"]+"' index.html | sed -E 's/^(href|src)="//; s/"$//' | grep -vE '^(https?:|//|#)'); do
  test -f "$asset" || { echo "missing asset: $asset" >&2; exit 1; }
done

echo "checks passed"
