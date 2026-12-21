# Instructions for coding agents

This file contains project-specific guidance for agents working on this repository. Read it before changing code, and use it alongside `README.md` for detailed setup and run instructions.

## Project overview

- This is a Portfolio website for practicing Software Engineering and DevOps.
- `frontend/` uses React, TypeScript, and Vite. The Home and Projects pages read their data from `frontend/src/content.ts`.
- `backend/` uses Express, TypeScript, and PostgreSQL. It currently has only `GET /health` and a SQL migration runner; there is no API for Portfolio data yet.
- Use the Node.js version specified in `.nvmrc` and npm. The frontend and backend each have their own `package.json` and `package-lock.json`.

## Working guidelines

- Read the relevant files and inspect existing changes before editing. Preserve any work the user has in progress.
- Make only the changes needed for the request, and follow the style of the surrounding code.
- Edit personal details and real projects in `frontend/src/content.ts`. Do not invent names, biographies, projects, or contact details that the user has not provided.
- When editing projects, keep published `id` values unchanged and unique because project links depend on them.
- Do not commit passwords or secrets to the repository. Keep `backend/.env` untracked, and do not put real secrets in example files or website content.
- When changing dependencies, update both `package.json` and `package-lock.json` in the affected directory.
- For database schema changes, add a new migration following `backend/migrations/README.md`. Do not edit migrations that have already been applied.
- Update documentation when project behavior or setup instructions change.

## Verification

- After changing the frontend or Portfolio data, run these commands from `frontend/`: `npm run lint`, `npm test`, and `npm run build`.
- After changing the backend, run these commands from `backend/`: `npm run typecheck` and `npm run build`.
- For documentation-only changes, review the edited content and links; a full project build is unnecessary.
- Summarize the changes and verification results for the user, including anything that could not be checked.

## Learning reports and engineering records

- Write personal learning reports to `agent_daily_report/YYYY-MM-DD_<topic>.md` (gitignored) only when finishing a substantive task or when the user asks—do not create one for tiny edits. Never include secrets, credentials, or `.env` values. Use the workspace skill at `.agents/skills/daily-report/SKILL.md` when triggered manually.
- Each report should briefly cover: problem/goal, files changed, techniques/concepts used (and alternatives not chosen), verification results, and what the user should review next.
- Keep committed history clean and professional: use clear Conventional Commits (`feat:`, `fix:`, `docs:`, `chore:`), describe changes and verification in Pull Requests using `.github/pull_request_template.md`, and record major architectural decisions in `docs/adr/` following `docs/adr/README.md`.
