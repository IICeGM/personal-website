---
name: daily-report
description: >-
  Generate a local-only personal learning report in agent_daily_report/ by
  inspecting Git status, unstaged/staged diffs, and branch commits relative to
  main. Use when the user invokes /daily-report, asks to create a daily or
  learning report from recent changes, or finishes a substantive task and wants
  a technical summary for review.
---

# Daily Learning Report

Create a concise, local-only engineering learning report in
`agent_daily_report/YYYY-MM-DD_<topic>.md` (gitignored) based on actual Git
changes.

## Steps

1. **Inspect all Git changes** (do not rely on `git diff` alone):
   ```bash
   git branch --show-current
   git status -s
   git diff
   git diff --cached
   ```
   If the current branch is not `main` (and `main` exists), also inspect
   committed changes on the branch:
   ```bash
   git log main..HEAD --stat
   git diff main...HEAD
   ```
2. **Check whether a report is warranted**:
   - Skip creating a file when there are no meaningful changes or only trivial
     edits (typos, formatting, whitespace), unless the user explicitly asks to
     write one anyway. Briefly explain why no report was written.
   - Ignore unrelated untracked files unless they are part of the task being
     summarized.
3. **Protect secrets**:
   - Never read, quote, or summarize `.env` contents, tokens, passwords, private
     keys, or personal credentials. If sensitive data appears in a diff, redact
     it and warn the user immediately.
4. **Confirm verification status**:
   - Report only checks actually run in this session (or clearly state what was
     not run). Follow `AGENTS.md` verification commands when running checks is
     appropriate and safe.
5. **Write the report**:
   - Get the current date with `date +%F` and choose a short, lowercase,
     hyphenated `<topic>` slug (e.g., `2026-12-21_docker-compose-setup.md`).
   - Do not overwrite an existing report for a different task; use a distinct
     topic slug or update the same file only if continuing the same task.
   - Match the language the user is using (Thai or English), keeping code,
     commands, and file paths exact.
   - Use this template:

   ```markdown
   # YYYY-MM-DD — <Short Title>

   ## Problem / Goal
   What problem was solved or what goal was achieved.

   ## Files Changed
   - `path/to/file` — concise summary of what changed and why.

   ## Techniques & Concepts Used
   - Key engineering concepts, patterns, or commands applied.
   - **Alternatives not chosen:** briefly note other viable options and why
     this approach fit better.

   ## Verification
   - `<command>` — exact result (or `Not run` with reason).

   ## What to Review Next
   - 2–3 concrete things the user should read or try to deepen understanding
     (e.g., specific code lines, Git/CI concepts, or whether a major decision
     warrants an ADR in `docs/adr/`).
   ```

6. **Validate output**:
   - Confirm the report path is ignored by Git:
     ```bash
     git check-ignore -v agent_daily_report/<filename>.md
     ```
   - Reply concisely with the saved file path and highlight 1–2 key takeaways.
     Do not commit the report or create ADRs/PRs unless asked.
