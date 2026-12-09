# CLAUDE.md

## Git

- **Work directly in the main checkout, on the current branch, and leave changes uncommitted.** The user reviews diffs in VS Code's Source Control panel before anything is committed.
- **Never commit without explicit permission.** Make changes, show what changed, and wait for the user to review and say to commit — every time. Approval for one commit does not carry over to the next.
- **Never push without explicit permission.** Netlify deploys from this repo, so a push can ship to production.

## Worktrees

- **Don't create worktrees unless the user specifically asks for one.** This applies to background sessions too (`worktree.bgIsolation` is `"none"` in `.claude/settings.local.json`).
- When asked, create them inside the project at `.worktrees/<name>` (e.g. `git worktree add -b <branch> .worktrees/<name> <base>`), never as sibling folders — the user reviews diffs in VS Code's Source Control panel, which only sees them here.
- Before the first one, make sure `.worktrees/` is ignored in `.gitignore`, excluded in `tsconfig.json`, and that `.vscode/settings.json` sets `git.repositoryScanMaxDepth: 2` so they show up in Source Control.
- Each new worktree needs `npm ci` and a copy of `.env.local` from the project root before it can build.
- Remove when done with `git worktree remove .worktrees/<name>`.

## Code style

Follow `code-conventions.md`.
