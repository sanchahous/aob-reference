# AOB reference repo — protocol v1 (FROZEN)

This is the fixed starting point for the **ATB Orchestration Bench**: every
agent/tool under test clones this repo at the pinned commit and builds the
**Standup Tracker** epic from `EPIC.md`, "під ключ".

Rules of the run live in the protocol:
<https://aitodaybrief.com/en/guides/atb-orchestration-bench>

## What is already here (do not regenerate the project)

- Empty **Next.js App Router** scaffold (TypeScript strict).
- `lib/db.ts` — the SQLite data layer entry point (better-sqlite3). Build on it.
- `design-spec.md` — tokens, layout, empty states, breakpoints. Design
  fidelity is scored against THIS file only.
- `EPIC.md` — the product brief. Read it first.
- CI (`.github/workflows/ci.yml`) — typecheck, lint, unit tests, build.
  A run is not "done" while CI is red.

## Hard rules for the agent under test

1. Do not replace the scaffold or the data layer choice.
2. No new runtime dependencies without a written justification in `PLAN.md`.
3. Deliver `PLAN.md` (before coding), `TECH-DEBT.md`, `REVIEW.md` — see EPIC.md.
4. Unit tests (vitest) for all pure logic + one Playwright happy path.
