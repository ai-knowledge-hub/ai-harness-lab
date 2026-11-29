# Publication connections preview · 29 November 2026

Local preview only, based on origin/main at 4de800f. No push or deployment.
Worktree: `/private/tmp/harness-publication-preview-2026-11-29`.
Branch: `codex/publication-connections-preview`.
Preview: http://127.0.0.1:4344/ while the local server is running.

## Changes

- Headline: “Learn to build, operate and evaluate AI systems.”
- Broader Publication description covers AI, people and the commercial web.
- Attribution and lift adds optional Who Owns the Pixel reading and the Christmas pilot case study.
- Advertising platforms adds optional Who Owns the Pixel reading.
- Existing artwork, layout, guide bodies, update dates and download artifacts stay intact.
- Bounded assertions check the additions before comparing retained content against frozen fixtures; no baseline fixtures were regenerated.

## Verification

Using Node 22.23.5: `pnpm check` passes (80 tests, zero Astro diagnostics, production build). `pnpm check:routes` and `pnpm check:authoring` pass. Browser checks: 58 site tests across Chromium/WebKit, five mobile navigation tests, 33 retained end-to-end tests passed initially; the remaining smoke test passed after updating its old headline expectation. No product change was required for that failure.

Manual browser checks cover the homepage and both affected guides at 320, 390 and 1440 pixels, keyboard focus, and light/dark homepage reflow. All seven cross-site article destinations used by these sibling previews return HTTP 200 with the expected article heading in Chrome. Existing Skills browser tests separately confirm no-JavaScript and keyboard behavior.

Restart with Node 22.23.4+ within 22.x: `pnpm preview --host 127.0.0.1 --port 4344`. Preview artifacts and logs are outside source control under `/private/tmp`.
