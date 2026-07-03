# The Code Tickler Agent Notes

This repository contains The Code Tickler portfolio frontend. It is an Angular 21 static web app built with PrimeNG, PrimeUIX Aura theming, Tailwind CSS v4, and Cloudflare Pages deployment.

## Repo Scope

- Frontend application work lives under `frontend/`.
- Read `frontend/AGENTS.md` before changing Angular, CSS, frontend tests, assets, or frontend package/config files.
- Root-level work is limited to repository documentation, CI/CD, Codex configuration, and shared project notes unless the user says otherwise.
- Leave the ignored `sample_&_raw_assets/` directory as local reference/raw material unless
  the user explicitly asks for it. Only copy production-ready, app-used assets into
  `frontend/src/assets`.

## Current Redesign State

- The site is intentionally being rebuilt page by page after a reset.
- `frontend/src/app/app.html` renders the finished menubar plus routed page content.
- Do not restore old page sections, old hero layouts, or unrelated landing content unless the user explicitly asks.
- The menubar is established site chrome. The accepted page baseline is `/contact`, and the active page design target is `/writing`.

## Codex CLI Setup

- The Codex CLI MCP source of truth is `.codex/config.toml`.
- The configured CLI MCP server is `angular-cli`.
- Do not treat editor-specific MCP files as Codex CLI configuration.
- If MCP tools are unavailable, use installed package metadata and official Angular/PrimeNG documentation instead of guessing.

## Codex Planning And PR Workflow

- For non-trivial work, use a planning phase before implementation. The plan should be decision-complete enough to hand to the main thread or a subagent.
- Implementation work should happen on isolated git state: main-thread work uses a dedicated branch, while delegated subagent work uses its own worktree with a dedicated branch. If the current branch is `main` or `development`, create that branch or worktree before starting implementation.
- When delegating work, assign the subagent an explicit name using a famous computer scientist, computer engineer, or philosopher. Treat that assigned name as the subagent label for branch/worktree names when practical, PR titles, and PR bodies. Include the tool-returned agent id in the PR body for operational lookup, but do not treat tool-returned nicknames as the subagent label.
- After the first coherent implementation pass, commit the work, push the branch, and open a draft PR. Treat that draft PR as the active review and iteration surface.
- Keep PRs in draft by default unless the user explicitly asks for a ready PR or the work has already been accepted as complete. Treat user phrases such as "Ready for merge.", "Finalize PR.", or "Looks good." as acceptance signals: convert the active draft PR to ready for review.
- When the user requests corrections or tweaks after inspecting the result, make each update as a new commit on the existing PR branch instead of amending or holding changes locally.
- For UI-impacting work, keep or start a local preview environment when practical and report its URL/port alongside the draft PR.
- For visible frontend changes, capture before/after screenshots when practical and include them in the PR notes or follow-up comments. Do not commit screenshot files to normal source branches.
- Do not upload screenshots for private or sensitive work to external image hosts for inline markdown. Use manual GitHub attachments or GitHub Actions artifacts until GitHub-native attachment upload is available through trusted tooling. External hosted images are acceptable only for public or explicitly low-sensitivity work, with unlisted object paths and cleanup.

## Verification

- For UI-impacting frontend changes, run verification from `frontend/`:
  - `npm run format:check`
  - `npm run lint`
  - `npm run test:ci`
  - `npm run build:production`
- Instruction-only edits, including AGENTS.md changes, do not require frontend verification.
- Preserve Cloudflare Pages deployment assumptions unless the user requests deployment work:
  - Production browser output: `frontend/dist/the-code-tickler/browser`
  - SPA fallback file: `frontend/public/_redirects`
