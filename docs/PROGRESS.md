# Release evidence

## Current build

The release candidate at `86d7f8f` contains 37 authored encounters across all fourteen chapters. The campaign starts with the mother searching for the children and ends after the brothers' family Christmas. The feature branch is `feature/seitseman-veljesta`; the starting point was the title-page scaffold at `0721027`.

## Draft and verification history

Each chapter's first draft was pushed before its testing loop. The short commit IDs below identify the drafts. For II–XIV, the next evidence commit records the production-browser run from a fresh title screen to the then-current ending. Chapter I's independent comparison and Escape regression are documented in [QUALITY.md](QUALITY.md).

| Chapter | First pushed draft | Chapter | First pushed draft |
| ------- | ------------------ | ------- | ------------------ |
| I       | `14476e0`          | VIII    | `e4ca840`          |
| II      | `7e83139`          | IX      | `e820ea1`          |
| III     | `768dee1`          | X       | `ba75ad8`          |
| IV      | `23e07b8`          | XI      | `aa57f32`          |
| V       | `4717d11`          | XII     | `4ddd493`          |
| VI      | `13c378f`          | XIII    | `609a170`          |
| VII     | `191a47a`          | XIV     | `151340e`          |

## Verification on 10 December 2026

- **Baseline.** Node 24.22.3 installed the lockfile with `npm ci` using a workspace cache. The untouched starter passed its checks and two placeholder browser tests.
- **Source coverage.** Six independent model readers covered I–III, IV–V, VI–VII, VIII–IX, X–XII and XIII–XIV. They read 2,726 narrative paragraphs in the pinned Finnish PG 11940 edition and reconciled the implemented scripts with their dossiers. The treatment registers include the framed stories, songs, material condensations and the six households of the seven brothers. [Edition](SOURCE.md) · [Final audit](ADAPTATION.md)
- **Refinement.** After the first complete fourteen-chapter traversal, `ae1bb46` repaired pacing and causal gaps, `4b866ab` added a physical rescue and saved consequences, and `86d7f8f` staged the campaign with scene-specific actors, props, animation and score. The comparison images and actual before/after observations are retained. [Pass records](QUALITY.md)
- **Local release checks.** `npm run check` passed strict type checking, lint, formatting, five unit tests and the Vite production build. `PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH=/usr/bin/chromium npm run test:e2e` passed all three scenarios in Debian Chromium 156.0.8078.79 at 1440 × 900. They exercise keyboard input, pause, assistance, persistent audio levels, canceling a new game, normal campaign traversal, failed and successful rescue, scene reloads and reloading the ending. The route-finding regression sends actual movement and interaction keys and never edits the browser bookmark or changes the scene directly.
- **Static build.** Production JS SHA-256 `a12f587dd9d55bf288f6c13ed2001056e259abed221e173b183aa467f95afe3a`; CSS `095800482cec1a1c7fb9b5c4ef461511aecfcad2a616733a025de6a61ef05bab`. The built files loaded from `/super-jukola-bros/` under a plain HTTP file server. All required assets are local.
- **Presentation.** Independent screenshots at 1280 × 720 confirmed the late interiors, seasonal changes, named characters and reduced-motion behavior. The opening Web Audio cue was captured from Chromium. [Captures and scope](QUALITY.md)

## Supported scope and limitations

Desktop Chromium is the supported browser. Small figures rely partly on the adjacent text for identification. Unfinished challenges restart at the scene entrance. The physical speaker experience, human enjoyment and other browser families have not been independently evaluated.

## Completion

The independent release playthrough covered all 37 encounters from a fresh title screen using visible controls on the subdirectory build, recovered from a frozen runner in VI, reached the epilogue and restored the ending after reload. It reported no progression blockers, browser errors or failed requests. The final package includes the repository licence in `dist/LICENSE.txt`; its JS and CSS match the reviewed bytes. All three refinement passes, the source audit, the reproducible build and release checks are complete. [Playthrough record](QUALITY.md)
