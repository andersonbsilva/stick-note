# Agent notes

Stick Note is a static, dependency-free browser app: `index.html`, `style.css`
and `app.js`. Notes are saved in localStorage. There is no package manager,
build step or test suite.

## Setup

No install step. Needs `node` (for `node --check`) and `bash`.

## Run

Open `index.html` in a browser, or serve the folder:

```bash
npm run dev   # same as: python3 -m http.server 5100
```

## Validation

Same as `factory/checks.sh`:

```bash
bash factory/checks.sh
```

## Software factory

`/factory run` builds every open GitHub issue labeled `factory` through
intake → spec → build → gate → review → approve, one PR per issue. State is in
`factory/jobs/` (gitignored); `factory/bin/job` is its only writer. Checks:
`factory/checks.sh`. Dashboard: `cd factory && python3 -m http.server`, then
open http://localhost:8000/dashboard.html.

Each job works in its own git worktree, a full checkout of the repo at
`.worktrees/<job-id>` (gitignored). A tool run from the repo root that doesn't
read `.gitignore` sees those copies too; exclude `.worktrees/` in its config.

Theme is stored in localStorage key `stick-note-theme` and set via `data-theme` on `<html>`.
