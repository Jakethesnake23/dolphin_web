# Project memory

## Product intent & audience

- Multi-console Nintendo emulator hub site ("Retrio") — one page listing emulators per console.
- Consoles: GameCube/Wii via existing Dolphin Web app; NES, SNES, Game Boy/Color, GBA, N64, DS via EmulatorJS.
- Audience plays retro games locally in the browser; games load from user's own files only (no ROMs hosted, legal-ownership notice shown in hub note and footer).
- Persistent local game library on hub: users can save games in-browser to play later.

## Brand personality & voice

- Friendly, collection-oriented retro-gaming tone ("Retrio").
- Legal/compliance copy is brief and non-preachy.

## Visual design & UX direction

- Card-based hub layout: featured card for GameCube/Wii (links to Dolphin app) plus one card per console.
- "Your games" library section on hub: "+ Add games" upload button; each game row shows console and file size with Play and Remove actions.
- Drag-and-drop anywhere on the page now saves files to the library (previously launched directly); multiple files supported.
- Games for unrecognized consoles are skipped with a hint about supported file types; unknown-console rows show Remove but no Play button.
- Full-screen player for running games.
- Hub links back to Dolphin app; Dolphin header tagline links back to hub.

## Decisions, constraints & rationale

- Static site, no frontend build tooling for new frameworks; deployable site lives in `web/`, built by mirroring `app/` into `web/` (build verifies every file in `app/` mirrors to `web/`).
- New pages must live in `app/` to be copied at build time; dev server serves `web/` as root.
- Use EmulatorJS loaded from CDN — avoids new install steps; requires internet for emulator files (game files stay local).
- Fixed broken EmulatorJS consoles: Dolphin app's isolation service worker was applying strict cross-origin headers site-wide, blocking CDN-hosted EmulatorJS assets. Fix: service worker now scopes isolation headers to Dolphin pages only.
- Game library stores files in browser OPFS (Origin Private File System) — local-only, persists between visits, nothing uploaded.
- CORS headers on dev server for EmulatorJS assets.
- Project has a test suite (24 tests) and a build verification step; both must pass after changes.
- Deployment target is Bolt's Publish (bolt.host): build step outputs finished site to `dist/` kept in sync on every build; `dist/` must contain an index page at root.

## Open questions & assumptions

- Assumed hub naming "Retrio" is acceptable to user (assistant-chosen).
- Emulator fix (service worker scoping) not yet user-verified; asked user to report any console still failing with symptom details.
- Game Boy/Color treated as one entry; DS/N64 etc. rely on EmulatorJS core availability via CDN.
- Exact bolt.host domain name not yet chosen; user may rename via "Edit domain" after publishing.