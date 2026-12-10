# Codex goal: finish Super Jukola Bros.

**Project:** Super Jukola Bros.  
**Pitch:** Vibe-coded adaptation of Aleksis Kivi's literary classic for a desktop browser.

This document is the future implementation goal. The initial repository delivery is deliberately only a placeholder. Pursue the full goal when the user asks you to start or resume it; opening this file during an unrelated maintenance task does not expand that task's scope.

## The assignment

Turn this repository into a finished, enjoyable, single-player browser game adapting the entire original Finnish _Seitsemän veljestä_. Cover all fourteen chapters and their major narrative developments, including the ending and the brothers' subsequent lives. Use Finnish for the primary player experience. Keep the desktop browser as the delivery target.

Read `AGENTS.md`, `docs/PROGRESS.md`, `docs/DECISIONS.md`, `docs/DESIGN.md`, `docs/SOURCE.md`, `docs/ADAPTATION.md`, and `docs/QUALITY.md` before planning the next work package. Inspect the implementation and run its baseline checks. Preserve useful work and revise weak design choices with a recorded reason.

The Finnish source edition identified in `docs/SOURCE.md` is authoritative. Read all fourteen chapters in full before declaring source analysis complete. Track what has actually been read. Verify every important character, event, setting, and ending against the text; summaries and memory are discovery aids. Record chapter and passage anchors in the adaptation inventory. Include nested stories, songs, and anecdotes in that inventory and give each an explicit treatment, even when it becomes a short performance or optional encounter rather than a separate level.

## Creative direction

Build one coherent literary adventure with a consistent world, controls, visual language, and progression. Let particular episodes support different mechanics when the story benefits: physical comedy, brawling, literacy, escape, survival, construction, herding or siege, farming, negotiation, and reconciliation. The design document proposes possibilities; it does not require a separate subsystem for every scene.

Make the seven brothers recognizable through behavior, dialogue, relationships, and useful gameplay differences. Preserve the movement from unruly independence toward responsibility and participation in community. Preserve Kivi's humor and the human stakes. Adaptation can condense events and invent connective interactions, but document those choices and avoid silently replacing the novel's events or personalities.

Give every major episode meaningful player participation wherever feasible. Reading a paragraph and pressing “next” is not a substitute for an episode whose action or choice can be played. Conversely, do not stretch a reflective passage into busywork just to claim interaction. Record a justified treatment for every source entry.

Aim for a distinctive, cohesive audiovisual identity. Temporary art is useful during development, but the final game must have intentional assets, animation, sound, and presentation, with recorded provenance. Choose scope and artistic constraints that a browser game can execute consistently. The title is a joke, not a requirement to reproduce another game's characters, assets, interface, or mechanics.

## Technical direction

Keep TypeScript, a reproducible installation, and a static browser build. The starter uses Vite and deliberately has no game engine commitment. Choose a renderer or engine when the first playable slice makes the tradeoffs concrete, and record the decision before it spreads through the project.

Establish only the infrastructure required by real gameplay: scene transitions, input, dialogue, audio, progression, settings, and versioned saves. Grow shared systems from working episodes. Avoid turning the goal into an engine project. Gameplay must run locally in the browser without an account, secret, paid API, or live model call.

Maintain a playable build at each completed milestone. Provide clear keyboard controls, visible focus in menus, pause and mute, readable Finnish text, adjustable audio, and reduced-motion behavior where appropriate. Ensure failures can be retried without corrupting progression. Offer sufficient assistance or difficulty options for a player who mainly wants to experience the book.

## Work sequence

1. **Establish the source and production plan.** Audit the starter, read and inventory the book, identify major episodes and character arcs, and turn the proposed design into a realistic sequence of playable milestones. Update the source ledger and chapter inventory with evidence. Choose a concrete first slice with a beginning, playable conflict, consequence, and exit.
2. **Prove one representative slice.** Implement and play it in a real browser. Test the central interaction, feedback, retry loop, dialogue, and progression. Compare at least two substantive solutions to its weakest creative element. Carry the more convincing result into the shared systems.
3. **Complete the narrative.** Build successive chapters and connecting material. Each milestone must have playable entry and exit conditions, source coverage, and a checked path forward. Reuse foundations while varying situations and consequences. Finish the full narrative before endlessly polishing one attractive episode.
4. **Refine the complete game.** Conduct at least three substantial whole-game passes after introduction-to-epilogue play is possible: first progression and pacing; then responsiveness, clarity, and challenge; then audiovisual cohesion, character fidelity, and final presentation. Each pass must identify concrete weaknesses, change the game, and record observed results. Repeated self-awarded scores or cosmetic churn do not count as a pass.
5. **Verify and hand off.** Perform a complete playthrough, source coverage audit, save/reload checks, and final quality review on the release candidate. Resolve blockers and material defects. Document minor accepted limitations precisely. Package a reproducible source project and static production build, with setup, controls, credits, and verification instructions.

## Quality and evidence

Follow `docs/QUALITY.md`. Use automated checks for objective behavior and browser playtesting for actual experience. Inspect rendered screenshots, exercise input, and listen to audio when an available tool can do so. Say when a sensory or device check has not been performed. A successful build, a screenshot, or a programmatic level skip cannot prove that a chapter is enjoyable or ordinarily completable.

Use independent review when another agent or suitable reviewer is available. Separate source fidelity, mechanical quality, clarity, and aesthetic judgment. Compare alternatives with a shared scenario, retain evidence, and watch for metrics that reward repetitive or empty content. Treat numerical scores as diagnostics with stated uncertainty, not as permission to finish.

Write useful regression tests for progression, state transitions, saves, and previously observed failures. Add representative browser scenarios as interactions become real. Keep checks proportional to risk; do not generate a huge suite of tests that only repeat constants or implementation details.

## Completion contract

Mark the goal complete only when all of the following hold:

- All fourteen chapters have reviewed source entries and finished adaptations; every major episode has a traceable playable treatment or a specific, justified alternative recorded in the coverage audit.
- An ordinary player can proceed from the opening through the final chapter and epilogue using the documented controls, without developer intervention or debug shortcuts.
- The brothers remain distinguishable, the principal narrative and character developments are preserved, and creative departures are documented.
- There are no placeholder scenes or assets, unfinished required mechanics, known progression blockers, or unresolved defects that materially break the intended experience.
- Saves, reloads, retries, chapter transitions, settings, and the ending have been checked. The production build loads and works at the supported deployment path.
- The three substantial refinement passes and final playthrough have recorded findings, changes, and evidence. Automated checks pass, and the declared desktop browser support has been exercised or narrowed to what was actually tested.
- Setup, controls, credits, asset provenance, adaptation decisions, and remaining minor limitations are documented. The repository state and completion report agree.

Do not silently remove requirements or weaken checks to meet this contract. A documented material shortcoming means the goal remains incomplete. The goal is finite: after the contract is met, deliver the result instead of inventing new expansion work.

## Autonomy, checkpoints, and stopping

Make routine creative and technical decisions autonomously. Use a short experiment or the existing design to resolve reversible ambiguity; do not ask the user to supervise ordinary implementation choices. Repository work, local builds, tests, and review are within scope. External publishing, paid services, contacting other people, and destructive changes outside this project require the user's applicable authorization.

Work in bounded packages with a concrete result and verification. At each meaningful checkpoint, update `docs/PROGRESS.md` with completed work, exact verification, open defects, changed assumptions, and the next executable steps. Record architectural decisions in `docs/DECISIONS.md` and maintain the source coverage inventory as implementation changes. Commit coherent checkpoints when the configured environment supports commits and the user's workflow permits them.

Continue while the environment permits execution and useful authorized work remains. Token resets do not themselves schedule or restart an agent. If execution, access, or budget ends, persist an honest incomplete state and a precise resume instruction. Use available time for another independent work package when a blocker is local; stop only when the goal is complete or no useful authorized work can proceed. Report the concrete blocker and what would unblock it, without presenting partial progress as a finished game.
