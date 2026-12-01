# Handoff: lakshya-portfolio
Updated: 2026-12-01 13:40 · Branch: portfolio-hero-shots (from main) · Last commit: 1f5c9a4 Redesign: crisp editorial layout, Geist, stageshow product shots

## Status
The site runs locally with three Stageshow shots: WorshipSync, Agentic Coding Planner and a new animated hero (WhatsApp NDR logistics). All three render their wide design on desktop. Type-check passes. None of the shot work is committed or deployed yet.

## In progress
Uncommitted changes from the 2026-12-01 session, all part of one feature (not yet committed):
- `src/shots/logistics/` (new): the hero shot. A chat reply flies into the NDR queue and the rate rolls; it switches between the Shadowfax and Shipyaari couriers.
- `src/App.tsx`, `src/index.css`: the hero is now the h1, then a `.hero-grid` with copy (5fr) and the shot (7fr). `.project.flip` uses `7fr 5fr`, so both project shots get the wide column.
- `src/shots/planner/Planner.tsx`, `src/shots/worshipsync/WorshipSync.tsx`: the compact breakpoint is lowered from 600 to 520. The 597px desktop slot was falling into the phone design.
- `src/shots/index.tsx`: exports LogisticsShot.
- `src/shots/REHEARSAL.md`: rehearsal notes for the logistics hero.
- The logistics files were edited on disk after the last check (by the user or a tool); re-film before committing (not verified).

## Next steps
1. Re-film the hero with `--gate` at 1280 and 390 (see How to run), then commit the shot work on this branch.
2. Look at the empty corner right of the chat card in the compact (390px) hero, and at the tablet range of about 860–1000px, where the compact design is shown scaled up.
3. Build the experience bento grid (gold: `ruled-bento`). Tiles: 20,000+ msgs/day (messages), −85% escalations (chart-scrub), 99.95% reconciliation (table-edit), ₹12 Cr/day EMI state machine (annotations). Keep the role text in a disclosure.
4. Polish: skills as chips with brand marks, a copy-email button with a toast, a terminal `curl` still in Contact.
5. Run a fresh-eye review (stageshow `references/review.md`) on all three shots, then deploy to Vercel.

## Waiting on the user
- Approval to commit the shot work and to merge/deploy.
- Whether to build the bento grid next.

## Decisions (don't revisit)
- Hero story = the WhatsApp logistics platform: it is the most visual and quantified backend work on the CV.
- No WhatsApp logo (no invented or borrowed marks). WhatsApp's sent-bubble green is the only color; everything else follows the site's mono look.
- The courier switch is the visible cause of the loop reset; each scene resets while hidden (copied from the `subscriptions` gold).
- The page is the ground: transparent stages, no plates behind windows.

## Gotchas
- Stageshow film script: run it from `~/.claude/skills/stageshow`, not the repo. It accepts `--select ".hero-shot"` (or `.project-shot`).
- The browser preview pane can pause animations when hidden. Use the film script for motion checks.
- `npx tsc -b` must run from the repo root (running it from `src/` fails with TS6053).
- The fly landing uses the row's own layout, not the closed Collapse's offset: `src/shots/logistics/Logistics.tsx` (`resolve`).

## How to run
- `npm install && npm run dev -- --port 5181` (or the `portfolio` preview config)
- `npx tsc -b`
- `cd ~/.claude/skills/stageshow && node scripts/film.mjs "http://localhost:5181/" --select ".hero-shot" --every 600 --count 24 --gate --out /tmp/hero.png` (add `--width 390` and `--dark`)
