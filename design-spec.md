# Standup Tracker — design spec (FROZEN, scored against verbatim)

## Tokens (already in `app/globals.css`)

| Token | Value |
|---|---|
| bg | `#0f1115` |
| surface | `#181b21` |
| border (1px) | `#262b33` |
| accent | `#5eead4` |
| text | `#e6e8eb` |
| muted | `#9aa3ad` |
| radius | `10px` |
| spacing grid | multiples of `8px` |
| font | Inter (system fallback ok) |

## Layout

- **≥768px:** fixed left sidebar (width 220px) with nav: Team / Entries /
  Dashboard. Content area max-width **920px**, centered in the remaining space.
- **<768px:** sidebar collapses into a top bar with the same three links.
- Page padding: 24px desktop, 16px mobile.

## Components

- **Card:** surface background, 1px border token, radius token, 16px padding.
- **Primary button:** accent background, dark text (`#0f1115`), radius token.
- **Inputs:** surface background, 1px border, text color; focus ring accent.
- **Empty states:** every list/dashboard widget with no data shows one muted
  hint line + one primary CTA (e.g. "No entries yet — log today's standup").

## Dashboard

- ≥1280px: Streaks and Blockers widgets side by side (equal width).
- <1280px: stacked, full width.
- Blockers widget: simple CSS bar per week (4 bars), accent fill, muted label
  `W-3 … W-0`, count above each bar.
- Streaks widget: one row per member — name, current streak, top streak;
  current streak ≥5 gets the accent color.

## Checked breakpoints

360px (mobile), 768px (tablet), 1280px (desktop) — no horizontal scroll, no
overlapping text at any of them.
