# Decision record

Record decisions that change the implementation direction, the adaptation, or the user's expectations. Do not log every variable name. Entries below describe the starter, not promises about unbuilt systems.

## D001 — A small TypeScript browser starter

**Status:** accepted for the starter.

Use TypeScript and Vite with a static build. Begin with ordinary browser UI and no frontend framework or game engine dependency. The requested deliverable is a placeholder, and the future game's rendering and simulation needs have not yet been proved by a playable slice.

**Consequence:** the first full-game milestone must choose its rendering approach using a real scene. A canvas/WebGL engine, DOM menus, or a combination may be added without user approval when the choice is documented and supports the goal.

## D002 — Finnish-first, desktop-browser delivery

**Status:** accepted product constraint.

The original Finnish novel is the source authority. Player-facing language is primarily Finnish. Build for single-player desktop-browser use with keyboard support, readable menus, local progress, and a static distributable. Wider device support and translation can be considered after the core experience works.

**Consequence:** the initial release needs neither a backend nor an account. Controls, save behavior, viewport support, and actual tested browsers must become explicit as gameplay develops.

## D003 — Coherent adventure with episode-specific interactions

**Status:** proposed; refine after source analysis and the first slice.

Use a shared world, cast, input vocabulary, and progression. Select different interactions for different literary situations while reusing foundations. Avoid committing to fourteen unrelated games or a single repeated task that merely changes its caption.

**Consequence:** the adaptation inventory drives content, and every new subsystem needs a clear contribution to a significant episode. Condensation and connective inventions require recorded reasons.

## D004 — Full-game goal is separate from the starter delivery

**Status:** accepted workflow constraint.

The initial work ends at a verified placeholder and repository handoff. `GOAL.md` becomes the implementation assignment when the user starts or resumes it in their Codex environment.

**Consequence:** neither the starter screen nor this repository claims a game has been completed. Progress documents must distinguish instructions, plans, implemented content, and verified results. Budget resets and goal documents do not by themselves guarantee a future execution schedule.

## New decision template

```text
D005 — Short decision title
Status: proposed | accepted | superseded by D...
Context and concrete problem:
Options considered:
Decision and reason:
Evidence or experiment:
Consequences and cost:
When to revisit:
```

## D005 — A turn-based illustrated campaign

The childhood search in chapter I provides a bounded first slice. The player searches for smoke, a voice and a camp inside a small landscape. A turn is a step or an inspection. Literary exchanges use persistent, keyboard-focusable DOM controls. Canvas 2D supplies an original landscape and figures without an engine dependency. This makes listening, tracing clues and helping a slower brother possible at the player's pace. A turn-based route has less physical immediacy than continuous movement, so pressure episodes must change the situation with each move. Reassess after the first slice.

Save versioned chapter and scene IDs at stable boundaries. Reopening an unfinished scene restarts its local challenge. Preserve completed encounters and settings separately. Keep the field, its rules, and the chapter scripts independent.

## D006 — A compact, authored route across fourteen chapters

The childhood slice supported a scene-based campaign. Use turn-based fields for tracking, loads, relays and danger. Use crew allocation, syllables, connected ditches, a balanced rescue, a timed disc stroke and short exchanges where their actions fit the episode. Authored outcomes preserve the novel. Story assistance removes exposure failures and gives direct clues and manual timing. The game has a finite series of short situations; the design document's multi-hour estimate was provisional. Reading the optional notebooks adds time without gating the journey.

## D007 — Stage and sound from local assets

Keep the original Canvas 2D paper-and-ink landscape, sprite silhouettes, animated details and Web Audio score in TypeScript. Repeated places acquire different actors, props and seasonal details. The second version of the bookmark adds solved encounters and reads version 1 saves. Browser storage failure leaves the campaign playable and displays a save warning. The release runs from a static subdirectory with no URL router.
