# Architecture Decision Records (ADRs)

Record only major technical decisions here (for example: choosing a database schema strategy, API design, or deployment platform). Do **not** create an ADR for routine edits or small bug fixes—use commit messages and Pull Request descriptions for those.

Files should be numbered sequentially: `001-short-decision-title.md`, `002-another-decision.md`, and so on. Once accepted, avoid rewriting history; add a new ADR that supersedes the old one if a decision changes.

## Template

```markdown
# 001: Short decision title

- **Date:** YYYY-MM-DD
- **Status:** Proposed | Accepted | Superseded by ADR-XXX

## Context

What problem or constraint prompted this decision?

## Decision

What approach are we taking?

## Alternatives considered

- Option A — why not chosen
- Option B — why not chosen

## Consequences

What gets easier, harder, or needs follow-up because of this decision?
```
