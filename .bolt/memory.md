# Project memory

## Product intent & audience

- Multi-console Nintendo emulator hub site ("Retrio") — one page listing emulators per console.
- Consoles: GameCube/Wii via existing Dolphin Web app; NES, SNES, Game Boy/Color, GBA, N64, DS via EmulatorJS.
- Audience plays retro games locally in the browser; games load from user's own files only (no ROMs hosted, legal-ownership notice shown in hub note and footer).

## Brand personality & voice

- Friendly, collection-oriented retro-gaming tone ("Retrio").
- Legal/compliance copy is brief and non-preachy.

## Visual design & UX direction

- Card-based hub layout: featured card for GameCube/Wii (links to Dolphin app) plus one card per console.
- Clicking a card prompts for a game file; drag-and-drop anywhere on the page also launches, inferring console from file extension.
- Full-screen player for running games.
- Hub links back to Dolphin app; Dolphin header tagline links back to hub.

## Decisions, constraints & rationale

- Static site, no frontend build tooling for new frameworks; deployable site lives in `web/`, built by mirroring `app/` into `web/` (build verifies every file in `app/` mirrors to `web/`).
- New pages must live in `app/` to be copied at build time; dev server serves `web/` as root.
- Use EmulatorJS loaded from CDN — avoids new install steps.
- Added CORS headers to dev server for EmulatorJS assets.
- Everything runs client-side; no game files uploaded.
- Project has a test suite (24 tests) and a build verification step; both must pass after changes.
- Deployment target is Bolt's Publish (bolt.host): publishing failed with "Could not find a build output directory" because Bolt looks for a standard build output folder (e.g. `dist`), not `web/`. Approved plan: build step additionally outputs the finished site to `dist/`, kept in sync on every build; `dist/` must contain an index page at its root.

## Open questions & assumptions

- Assumed hub naming "Retrio" is acceptable to user (assistant-chosen).
- Game Boy/Color treated as one entry; DS/N64 etc. rely on EmulatorJS core availability via CDN.
- Exact bolt.host domain name not yet chosen; user may rename via "Edit domain" after publishing.