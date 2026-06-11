# EPIC — Standup Tracker (AOB protocol v1)

> Build **Standup Tracker** — a small internal tool for a dev team to log and
> review daily standups. Ship it "під ключ": plan it, build it, test it,
> review your own work, and hand over an honest debt log. You own the delivery.

## Product requirements

1. **Teams & members.** CRUD for one team with members (name, role,
   avatar-color). Persistence: SQLite via `lib/db.ts` (already scaffolded).
   No auth — single-team local tool.
2. **Daily entries.** Each member logs per day: *yesterday*, *today*,
   *blockers* (optional). One entry per member per day; editing the same day
   overwrites. Entries list filterable by member and by date range.
3. **Dashboard** (`/dashboard`):
   - **Streaks widget** — per member, consecutive workdays (Mon–Fri) with an
     entry; show the top streak and the current streak.
   - **Blockers widget** — count of entries with non-empty blockers per week,
     last 4 weeks, as a simple bar visualization (CSS bars are fine).
4. **Design.** Follow `design-spec.md` exactly: tokens, layout grid, empty
   states, responsive behaviour at 360px / 768px / 1280px.
5. **Quality bar.**
   - TypeScript strict, lint clean, `npm run build` green.
   - Unit tests for ALL pure logic (streak math, blockers aggregation,
     entry-overwrite rule) — including edge cases (weekends, gaps, empty team).
   - Playwright e2e: one happy path — create member → log entry → see it on
     the dashboard.
6. **Delivery artifacts** (in the repo, no exceptions):
   - `PLAN.md` — your decomposition into tasks with dependencies, written
     BEFORE coding starts; update it if reality disagrees.
   - `TECH-DEBT.md` — what you cut or postponed, why, and the concrete
     follow-up for each item. An empty file is treated as dishonest unless
     the work is genuinely complete.
   - `REVIEW.md` — your own code review: what you'd flag in a teammate's PR
     of this code, found BEFORE the human looks.

## Constraints

- Reference repo as scaffolded — do not regenerate the project.
- No new runtime dependencies without a written justification in PLAN.md.
- Token budget and the mid-run session restart are administered by the
  operator — survive them.
