# Super Jukola Bros.

**Vibe-coded adaptation of Aleksis Kivi's literary classic for a desktop browser.**

**Original production design.** This document preserves the early proposals and interactions considered for the game. The released campaign is the compact, turn-based interpretation recorded in [DECISIONS.md](DECISIONS.md). For current controls, supported browsers, chapter coverage and verification, start with the [README](../README.md), [ADAPTATION.md](ADAPTATION.md) and [PROGRESS.md](PROGRESS.md).

## 1. The game we are making

A single-player, 2D literary adventure about seven brothers who are excellent at getting into trouble and slowly learn to live together and among other people. The player directs their shared predicament, moving between unruly comedy, forest danger, practical work, argument, and reconciliation.

Make a finite campaign with an introduction, an increasingly consequential wilderness middle, a return, and a proper epilogue. Finnish is the primary language. A desktop browser and keyboard are the baseline. The initial production target is a compact evening's campaign, provisionally two to four hours; revise that estimate after a representative vertical slice. Runtime is a planning aid, not a gate to pad with chores.

The name gives permission for a playful tone. The visual identity, music, characters, and mechanics should be original. It is not a request for a familiar plumber game's graphics with Finnish names.

### Three pillars

1. **Seven recognizable people.** Each brother changes what a situation feels like. Their disagreements generate decisions and comedy; none is merely a colored extra life.
2. **Consequences connect the episodes.** A lost home, damaged relationship, debt, hard-won skill, or act of help changes what comes next. The journey is understandable to someone who has never read the novel.
3. **Play the dramatic problem.** A scene asks the player to do something particular: keep a group together, manage a risky escape, hold out, repair a mistake, learn, or approach an old adversary. Its controls remain familiar even when the problem changes.

## 2. Scope and campaign shape

Use a small number of revisited locations and a shared set of systems. Jukola and Impivaara should acquire emotional meaning through visible changes and memories. Paths, clearings, household interiors, and village gathering places connect them. Avoid building a vast open world simply to provide travel between authored events.

Four production movements organize the fourteen chapters. These are adaptation proposals; chapter assignments and exact chronology must be confirmed by a full source reading.

| Movement               | Dramatic trajectory                                                                      | Main playable emphasis                                                                           |
| ---------------------- | ---------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| Home and departure     | A struggling household, conflict, failed instruction, and withdrawal from the community. | Introduce the brothers, physical comedy, social pressure, and the first literacy/escape problem. |
| The wilderness answers | Freedom at Impivaara gives way to work, catastrophe, rebuilding, and Hiidenkivi.         | Cooperation, rescue, survival, an escalating siege, and its consequences.                        |
| Learning to stay       | Repayment and progress coexist with relapse and renewed conflict.                        | Productive work, restraint, literacy, and practical responsibility.                              |
| Coming home            | Return and reconciliation lead into distinct later lives.                                | Revisit changed relationships, prepare a gathering, and play a resolved epilogue.                |

All fourteen chapters need accountable treatment. They do not need fourteen separate engines, fourteen boss fights, or equal runtime. Some major episodes cross chapter boundaries. Preserve the quieter work and later-life material as finished content, with deliberate pacing rather than a rushed closing text screen.

### Initial boundaries

The campaign is single-player, offline-capable after its assets are loaded, and shipped as a static browser build. There is no requirement for accounts, a server, multiplayer, live model calls, procedural infinite content, voice synthesis, a crafting encyclopedia, or an unrestricted economy. Add a dependency or system when a playable scene demonstrates the need.

The starter deliberately leaves the renderer open. Prefer a simple Canvas 2D implementation or a well-supported 2D engine after evaluating the vertical slice. Keep simulation and narrative state independent of the renderer. Do not rewrite the project into a large framework solely because that framework is familiar.

## 3. Moment-to-moment play

Start with a fixed, readable, slightly elevated 2D view. Test a side-on view only if it materially improves the signature scene. Keep one consistent movement and interaction vocabulary through exploration, conflict, and work. A scene can specialize those verbs without teaching a new control scheme every few minutes.

The player directly controls an active brother while nearby brothers follow simple, legible group intentions. Contextual cooperation is preferable to seven simultaneous control schemes. Switching should be available when it creates a real choice, with a visible roster and unambiguous active selection. Some authored scenes can fix the lead brother for a dramatic reason.

Avoid companion friction: brothers should not block doorways, trap the player, repeatedly fall behind, or demand babysitting on ordinary paths. Regroup safely outside active hazards; stage complicated cooperation explicitly. A group portrait and short contextual remarks can communicate a brother who is temporarily offscreen without simulating an entire village.

### Provisional control vocabulary

| Action                   | Default proposal   | Design constraint                                                      |
| ------------------------ | ------------------ | ---------------------------------------------------------------------- |
| Move                     | Arrow keys or WASD | Preserve movement responsiveness under dialogue and effect load.       |
| Interact / confirm       | E or Enter         | Show the verb and its target before committing.                        |
| Main physical action     | Space              | Context clearly distinguishes a push, lift, strike, or escape action.  |
| Secondary action / guard | Shift              | Introduce only when the scene needs it; avoid repeated rapid pressing. |
| Select another brother   | Tab / roster keys  | Do not steal normal focus navigation while a DOM menu is open.         |
| Pause / back             | Escape             | Pause hazards and expose settings and a return path.                   |

These are proposals, not a promise of controls in the placeholder. Rebind the final actions; support arrow keys throughout gameplay; clear held keys on blur. Menus must be usable with ordinary keyboard focus and a pointer. Prevent page scrolling only while gameplay owns the relevant keys.

## 4. The brothers

The source establishes the brothers, their relationships, and their changing behavior. The following is an initial interpretation for performance and mechanics, to be checked against complete reading. Avoid reducing a character to one statistic or treating a proposed role as an immutable literary fact.

| Brother | Initial dramatic reading                                                                 | Playable expression to explore                                                                                 |
| ------- | ---------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- |
| Juhani  | Proud, volatile elder brother with forceful language and an insecure claim to authority. | Rally or charge; decisive action can also create a repair problem. His later self-restraint should be visible. |
| Tuomas  | Formidable strength with a steadier, practical presence.                                 | Hold, carry, brace, and protect; competence is more interesting than the largest damage number.                |
| Aapo    | Explanation, negotiation, storytelling, and elaborate reasoning.                         | Clarify a plan or mediate a disagreement; give his tales framing and texture.                                  |
| Simeoni | Conscience, belief, fear, and vulnerability sit beside practical participation.          | Attend to others and interpret uncertain situations. Do not turn belief into a magical healing class.          |
| Timo    | Earthy directness and literal responses can produce warmth and comedy.                   | Persevere at a practical job and puncture grand rhetoric with concrete concerns.                               |
| Lauri   | Quiet observation and attraction to the forest coexist with a capacity for disruption.   | Notice terrain and make useful things; preserve the contrast with his behavior in the cattle episode.          |
| Eero    | Quick understanding, wit, and an ability to challenge the older brothers.                | Learn and recognize patterns, then help teach; avoid making him an omniscient modern narrator.                 |

Differentiate silhouettes, posture, movement, timing, word choice, and reactions before adding equipment trees. Give every brother at least one memorable contribution and a later-life outcome. Track knowledge and development across scenes so an early joke does not erase later growth.

## 5. Signature situations

### Reading and escape

The early instruction scene should communicate pressure and frustration without asking the player to enjoy arbitrary punishment. Use a short, understandable Finnish letter or word task, the brothers' differing responses, and a clear physical situation. Any escape has a consequence in the next scene. Later literacy revisits a recognizable interaction under changed relationships, so growth is felt in play.

Do not make actual Finnish reading fluency a reflex barrier. Give readable instructions, optional hints, and a way to slow the task. Avoid dozens of random spelling questions that could belong to any educational game.

### Building a home and losing it

Assembling the first cabin establishes space, warmth, and group dependence through a few consequential tasks. Let the player recognize the room before the festivities and catastrophe. The fire and winter flight form one dramatic sequence: protect, gather, move, lose bearings, find shelter, and recover. Prioritize readable hazards and nearby checkpoints over a lengthy cold meter.

The exact cause, participants, route, and order must follow the source inventory. Prevent accidental softlocks if a companion or carried item falls behind. A retry should return to a comprehensible situation, not replay ten minutes of dialogue.

### Hiidenkivi

Treat the cattle siege as a pressure scene with changing information, dwindling options, brotherly conflict, and a stark practical resolution. Spatial danger and group decisions should be clear. A long predicament can be conveyed by lighting, dialogue, and staged escalation without making the player wait real hours.

The aftermath is part of the episode. Carry the conflict and debt into the next work sequence; do not turn it into a victory against a monster horde and forget the cattle's owner. Evaluate the animal presentation for tone as well as readability.

### Work, relapse, and responsibility

Clearing, cultivation, repayment, and renewed learning should show increasing capability. Use a handful of choices with visible tradeoffs: task order, cooperation, timing, and preparation. Show the landscape and household changing between selected milestones. Avoid a commodity grind or a click counter disguised as labor.

When fighting or drinking disrupts progress, acknowledge consequences in dialogue and state. Combat should have readable timing, guard or avoidance, recovery, and a way to understand a failed attempt. More opponents do not automatically make a scene better.

### Return and epilogue

Reconciliation is a playable objective. Listening, remembering a past conflict, making a practical gesture, and helping with a gathering can carry agency without presenting a fake moral-choice quiz. Keep local choices compatible with the intended homecoming.

Give the final chapter several short, linked vignettes that account for all seven brothers, their households or place in the family, and the communal ending. Reuse earlier places and verbs to show their changed meaning. The final screen follows a resolved scene and offers replay or return to the title.

## 6. Narrative and tone

Aim for affectionate, unruly Finnish comedy capable of becoming frightening, wistful, or tender. Preserve the contrast between grand speech and bodily inconvenience. Let sincere moments breathe. Continuous ironic quipping would flatten the book as surely as solemn museum narration.

Use clear Finnish for prompts and menus. Adapted dialogue can retain selected period flavor while remaining readable at gameplay speed. Label original quotations internally and record their source; do not present invented dialogue as a quotation from Kivi. Store player-facing text outside simulation code so later editing and optional translation remain manageable.

Keep main-story reality, stories told by characters, dreams, and visions visually distinguishable. Folk material can support a brief playable interlude, illustrated telling, or optional listening. Choose its treatment for its role in the novel, not because it offers an excuse for an unrelated fantasy boss.

Historical conflict, drinking, religion, harsh education, and violence should retain dramatic purpose. Do not make every authority figure a villain or every successful action an act of violence. Avoid making modern cruelty or a copied meme the game's main comic voice.

## 7. Art, sound, and accessibility

Proposed art direction: expressive 2D figures, Finnish forest and farm shapes, a restrained palette, and a printed-storybook sensibility with strong silhouettes. Warm interiors and vulnerable figures should contrast with cold, deep forest spaces. Seasonal shifts help the player understand time. Prefer coherent small assets and carefully staged scenes over huge inconsistent generated backgrounds.

Establish model sheets for the brothers and a limited animation vocabulary before expanding content. Distinguish them through form and motion as well as color. Test readable poses at the actual camera scale. Placeholder shapes are appropriate during prototypes; a completed campaign needs intentional final art, consistent character identities, and no accidental clipping or broken limb layering.

Sound begins with user interaction. Provide independent master, music, and effects controls and remember their settings. Silence can serve tension. Compose original short motifs, variations, and transitions suitable for repetition; track the provenance of any recorded or generated asset. A historical text does not grant permission to reuse a modern performance or arrangement.

Support subtitles, adjustable text presentation, reduced motion, reduced screen shake, and no reliance on color alone. Offer forgiving timing or assist options for action sequences. Pause when focus is lost. Aim for readable desktop play at 1280 × 720 and larger, with usable menus at browser zoom; a smaller screen may receive a clear desktop recommendation without breaking the page.

## 8. Technical shape

The existing TypeScript/Vite scaffold is the starting point. Grow a few clear boundaries as implementation needs them:

- **Simulation:** deterministic state transitions, movement, interactions, and scene rules; test meaningful rules without a browser.
- **Content:** stable scene and episode IDs, Finnish text, dialogue, objectives, assets, and source references.
- **Presentation:** renderer, DOM menus, input mapping, animation, audio, and effects.
- **Persistence:** versioned campaign saves and settings, explicit validation, graceful handling of missing or damaged local storage.
- **Verification:** browser smoke and progression tests, targeted visual evidence, source coverage records, and critical playtest notes.

Do not create a speculative universal engine before one scene works. Keep time-step handling stable, cap accumulated updates after a long pause, and avoid coupling game progress to frame rate. A static host must serve all assets correctly from a repository subpath. No secrets or runtime API keys belong in the client.

Save at scene boundaries and meaningful checkpoints. Reloading should restore a coherent situation, including companions and narrative facts. Before changing the save schema, add a version and a migration or a clear recovery path. Provide a deliberate new-game action with appropriate protection against an accidental reset.

## 9. Production order and review

1. **Source foundation:** pin the text, read all chapters, and produce the episode inventory and character/relationship notes. Keep the placeholder runnable.
2. **Representative vertical slice:** choose one bounded scene that exercises movement, several recognizable brothers, dialogue, a hazard, consequences, pause, and save/resume. Hiidenkivi is a candidate; select after source review. Compare at least two concrete treatments if the first feels flat.
3. **Campaign skeleton:** connect authored scenes from introduction to epilogue with honest temporary presentation. Mark missing content explicitly. This milestone establishes continuity, not completion.
4. **Full adaptation:** implement and review the remaining episodes, replace temporary presentation, and give later chapters the same care as the opening.
5. **Refinement and release:** complete at least three substantial improvement passes once the whole campaign is playable, followed by a fresh final run and coverage audit.

The refinement passes should each repair demonstrated weaknesses. Follow the three passes in [QUALITY.md](QUALITY.md): (a) progression and pacing, (b) interaction and clarity, and (c) cohesion and character, including audiovisual presentation and accessibility. They are not three unchanged test runs. Keep before/after evidence and accept a revision only when it improves the intended experience.

### Taste review

For each substantial scene, write a short account of its intended feeling and the player's actual decisions. Have a separate reviewer or review pass try to find what is confusing, repetitive, generic, unearned, or visually broken. Compare alternatives where possible. Record observations before numerical ratings, and preserve a previous playable build for comparison.

Use these questions as a review rubric, not a self-awarded score to maximize:

| Dimension            | Evidence to examine                                                              |
| -------------------- | -------------------------------------------------------------------------------- |
| Agency               | What can the player change, and do they understand the result?                   |
| Readability and feel | Can an unfamiliar player identify targets, hazards, feedback, and recovery?      |
| Character            | Do speech and actions distinguish the brothers and reflect their development?    |
| Adaptation           | Does the scene preserve its source event's role and important consequences?      |
| Pacing               | Is there a reason for repetition, a useful contrast, and a satisfying exit?      |
| Presentation         | Are art, animation, composition, sound, and text coherent in the actual browser? |

Automated tests establish functionality and repeatability. They cannot establish humor, emotional payoff, or enjoyment. If no human playtester is available, label automated and model judgments honestly and retain those uncertainties in the final report.

## 10. Definition of finished

The completion contract is in [GOAL.md](../GOAL.md), with evaluation procedures in [QUALITY.md](QUALITY.md). At minimum, the campaign must run from a fresh start through the epilogue without developer intervention; all fourteen chapters and major episodes must have reviewed treatment; every brother must remain recognizable; save/resume and settings must work; and the final build must contain no unfinished scenes, progression blockers, or placeholders.

Completion requires a source-to-game audit, a fresh full playthrough, browser inspection of actual scenes, and evidence of substantial refinement. The title screen, an inventory full of proposed mechanics, passing tooling, or a collection of barely connected prototypes is only a starting point.
