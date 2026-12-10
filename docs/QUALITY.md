# Quality process and taste harness

The review procedure below was used during production. The experiment records and three whole-game passes follow it.

## Keep four questions separate

| Question                                | Appropriate evidence                                                               | What it cannot establish                      |
| --------------------------------------- | ---------------------------------------------------------------------------------- | --------------------------------------------- |
| Does the software work?                 | Type checks, focused unit tests, browser scenarios, errors, save round-trips       | Whether the episode is engaging               |
| Does the adaptation fit the text?       | Source passages, chapter inventory, character and event review                     | Whether a faithful scene plays well           |
| Can a player understand and control it? | Actual input, visible feedback, retry and progression checks                       | Whether a clean interaction has depth         |
| Is it worth playing?                    | Compared alternatives, representative play sessions, pacing and audiovisual review | Universal taste or guaranteed human enjoyment |

Build objective checks around genuine failure modes. Keep judgments about taste attached to an observable scene or comparison rather than a floating number.

## The refinement loop

For each substantial episode or weak subsystem:

1. **Name the intended experience.** Describe the action, decision, emotion, or comic reversal the player should encounter. Include the relevant source anchor and a short success scenario.
2. **Play the current version.** Exercise the ordinary controls and observe timing, feedback, failures, recovery, and progression. Record a reproducible setup and the most consequential weakness.
3. **Try a meaningful alternative.** Change the interaction, pacing, information, staging, or feedback. Cosmetic tweaks count only when they address a demonstrated presentation problem.
4. **Compare under the same conditions.** Preserve a prior build, clip, screenshot sequence, or suitable trace. Use the same episode, input scenario, difficulty, and viewport. Label review as independent only if it actually is.
5. **Choose and explain.** Keep the version that better supports the stated experience, or retain an unresolved question when evidence is weak. Check adjacent scenes and source fidelity for regressions.
6. **Record the result and continue.** Update a concise experiment entry and the progress file. Avoid repeating a settled comparison without a new reason.

Use at least two substantive candidates when improving the first representative slice and when a major interaction remains unsatisfying. Do not multiply variants merely to consume tokens.

## Useful review prompts

- What does the player actually do during this episode, and what can they learn or improve at?
- Can an unfamiliar player infer the immediate objective and see why an action succeeded or failed?
- Does the episode change the situation or the brothers' relationships, or merely fill time?
- Are the brothers distinguishable when their labels are hidden? If not, which behavior, voice, or reaction is missing?
- Is the source's humor present in timing, consequences, and character, as well as in dialogue?
- Where do movement, dialogue, camera, animation, sound, or menu handling fight the player's intention?
- Does challenge come from a readable situation and useful choices? Is repetition serving mastery or compensating for missing content?
- Does this scene still belong to the same game as the preceding and following scenes?
- What evidence would convince a skeptical reviewer that this particular change helped?

## Measurements and their limits

Metrics can flag issues such as lost inputs, long waits, excessive retries, missing source entries, repeated dialogue, load times, and save failures. Set any thresholds after measuring the actual interaction and target machine. Record the scenario and measurement method.

Avoid optimizing chapter count, dialogue volume, feature count, screenshot beauty, or a model's aggregate “fun score” as the primary objective. A map with fourteen unlocked buttons does not establish narrative coverage. A test that teleports to the ending does not establish ordinary completion. A high diversity score can reward incoherence.

Use a small vector of written findings—source fidelity, interaction, clarity, pacing, audiovisual cohesion—instead of averaging away a critical failure. Numerical ratings are optional aids; preserve the explanation, disagreement, and uncertainty. A second agent's opinion is useful, but it does not replace human player evidence when that is unavailable.

## Whole-game gates

### Before expanding beyond the first slice

The slice has a playable beginning and end, a comprehensible central interaction, failure/retry behavior where relevant, and consequences that support the novel. It runs in a real browser. Its weakest major element has been compared with an alternative. Shared systems have a demonstrated purpose.

### Before the final refinement passes

The complete narrative is traversable using ordinary inputs. Every major source entry has an implemented or explicitly justified treatment. Remaining rough edges are listed. Do not begin an endless beauty pass on one chapter while later chapters are absent.

### Three passes after full narrative completion

| Pass                       | Primary questions                                                                           | Required record                                                |
| -------------------------- | ------------------------------------------------------------------------------------------- | -------------------------------------------------------------- |
| 1. Progression and pacing  | Can the whole story be completed? Where does it stall, repeat, rush, or obscure motivation? | Playthrough route, defects, changes, retest                    |
| 2. Interaction and clarity | Do controls, challenge, feedback, saves, retries, and assistance work together?             | Representative scenarios, before/after findings, regressions   |
| 3. Cohesion and character  | Do art, sound, staging, humor, and brother personalities support one adaptation?            | Scene comparisons, source review, final asset/provenance check |

Each pass must include changes justified by its findings. If a candidate fix does not help, record the rejection and choose a different concrete weakness. Fix material defects instead of arguing them into “accepted limitations.” Stop when the finite completion contract is satisfied.

### Final release evidence

Retain the production build or commit identity; supported browser and viewport; complete playthrough route; source coverage audit; save/reload and ending checks; automated check results; refinement findings; credits and asset provenance; and a precise list of minor limitations. Do not claim audio listening, cross-browser testing, accessibility validation, or human playtesting that did not occur.

## Experiment record template

Keep entries in this document until their volume justifies a dedicated directory.

```text
Experiment ID / episode / build:
Source anchor and intended player experience:
Observed weakness and reproduction steps:
Candidate A / candidate B:
Shared scenario and evaluation method:
Reviewer(s), and whether independent:
Observations, including disagreement or uncertainty:
Decision and reason:
Regression/source-fidelity check:
Follow-up, if any:
```

## Chapter I comparison · Finding the six children

**10 December 2026.** An independent agent reviewed both production builds in desktop Chromium 156.0.8078.79 at 1280 × 720, with a fresh browser context and story assistance off each time. Candidate A was commit `14476e0`. Candidate B was its revised production bundle `index-BT92Kx0p.js` (SHA-256 `f63ac2071e1c5798312ffbe9d800f8730554a880ee5a83596af528f32b9c9070`). The search adapts I.5–43, especially the blue smoke, the mother's recognition of Juhani's singing and the sound from Tuomas’s stones in I.6–9.

From “Aloita kertomus”, move down, attempt a blocked left move and examine the wrong square. Pause there. Return up, then right twice, down and right to examine the smoke. Walk right, up and right three times to examine the song. Walk down four times to find the camp. In the council try Lauri before Aapo and the eldest before Venla. Both builds showed the mother's tear at the meal, allowed both mistaken council responses to be reconsidered and reached “Luku on luettu” through the visible chapter exit. Neither run logged browser warnings or errors.

| Observation      | A · Compass search                                                                                                                                              | B · Traces in the landscape                                                                                                                                                                                                                              |
| ---------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| First wrong turn | The grid showed the mother and trees. “Savu · kauempana etelässä ja idässä” supplied the axes to follow. Looking on an empty square returned another direction. | A curling mark appeared above the forest tile and “Savu kaartuu kuusten välissä” connected the caption to what the player could see. The route around the trees was still the player's choice.                                                           |
| Song and stone   | The target name and compass changed. Arrival at the invisible square triggered each discovery in the same manner.                                               | Examining the smoke revealed a note and “Kaukana joku hyräilee”. At the note the mother recognised Juhani; three curved strokes and “Kivi kumahtaa kuusikon takana” then marked Tuomas’s sound. The captions distinguished sight, hearing and vibration. |
| Cast and council | Seven figures appeared during the search for six children. Aapo proposed renting land out.                                                                      | Six figures accompanied the flashback. The revised council text gave Aapo responsibility for the division of work and keeping the tenants. Lauri and Tuomas intervened to spare Eero. These agree with I.5, 73, 104 and 201–210.                         |
| Pause            | After Escape, Down moved the mother from (1,2) to (1,3). The on-screen pause button did preserve her position.                                                  | Escape displayed “Tauko”. Down left the mother at (1,2); a second Escape dismissed the dialog and movement resumed.                                                                                                                                      |

**Decision.** Keep B. Recognising a sign and interpreting each new caption suits the mother’s search and gives the three discoveries distinct identities. The symbols still designate individual squares, and the distant musical note is small at this viewport. A first-time human reader could find it harder to spot than the reviewer, who already knew the route. This comparison included visual inspection and ordinary keyboard and button input; audio listening and a human enjoyment assessment remain unverified.

Local review evidence was captured outside version control under `/workspace/scratch/work/`: `ch1-review.txt`, `ch1b-review.txt` and paired `ch1-*` / `ch1b-*` screenshots of the opening, detour, discoveries, consequences and exit. `ch1-pause.png` and `ch1b-pause-esc.png` capture the Escape regression and retest. The build references and route above allow the comparison to be repeated without those files.

## Whole-game pass 1 · Progression and pacing

Baseline `151340e` entered every chapter from a fresh title screen and reached the family Christmas. The route exposed two abrupt cuts. VI advanced directly from a falling splint to everyone already outside. IX moved from a meat watch to a scheme for earning money, with the game and song linking them confined to a notebook entry. Neither cut gave the player the causal action linking these episodes.

The revised route runs through the burning cabin with Lauri and brings Valko to the door before the winter relay. In IX the player strikes the kurra through a gap, recovers it after Eero's song and earns the fixed team's victory before the meat wager and pitch-selling idea come due. The timing task has a manual setting. Required dialogue now supplies several links previously buried in optional text, including Lauri's original lease proposal, the road humiliation and the provost's hope. The left page gives the chapter title and scene position. The independent dossiers record the other factual corrections against the Finnish paragraphs.

On the revised production build `index-f_dYsV5z.js`, all current unit checks, type checking, lint, formatting and two Chromium scenarios passed. The ordinary-input fresh campaign, with a scene reload, cleared the additional rescue and both timed shots, reached the final gathering and reloaded the completed ending. The 10.3 seconds of scripted input measure automation speed, not reading time.

## Whole-game pass 2 · Interaction, retry and saves

The pass-1 ordinary route showed that both interventions on Hiidenkivi immediately succeeded. Neither choice allowed the group to lose its grip or recover. Reloading after winning any encounter also returned the player to the unsolved challenge, even while the screen was already telling its consequence.

The new ledge scene sets five helpers between Lauri and Tuomas. Supporting one side twice without a counterweight loses the hold. The ordinary route intentionally does this, observes the failed hold, restarts in place and alternates supports until everyone is safe. Story assistance relaxes the balance constraint. The following conversation keeps the plea for help and the loss of the 33 oxen. The new save format records the completed encounter and its feedback, while reading version 1 scene bookmarks. The test reloads the ledge consequence and advances directly to the next scene. The remaining chapters and the reload of the final Christmas still pass.

Production bundle `index-BqLsx3df.js`, Debian Chromium 156 at 1440 × 900. Five unit checks and both browser scenarios passed. The new checks also exercise corrupt bookmarks, cold before/after rider rotation and blocked cargo. Escape pauses the timed kurra and story assistance offers manual aim.

## Whole-game pass 3 · Cohesion, character and presentation

Independent side-by-side inspection at 1280 × 720 on `4b866ab` found that September reconciliation and the family Christmas used the same snowy cabin landscape. Anna and the child were entirely absent when the narration described them. Seven figures in a row could identify the roster but could not carry these scenes. Earlier in the campaign, a pack at the window, a foundation stone and the migration cart all used one generic cargo block. Each new chapter had the same confirmation notes.

The revised production build uses scene-specific compositions. The opening searches for smoke and reveals the six children around their fire. The school table carries primers, Impivaara burns behind Valko, cattle surround the brothers on the rock, and the migration and winter fields show the horse. Aapo carries a book, Tuomas has broader shoulders, Lauri a staff and Eero a shorter silhouette. In the late chapters there is a fiddler at the September gathering, Eero beside Anna and her infant, then three generations around the straw-covered Christmas table. Snow, sparks, candlelight and sung phrases animate in their own scenes. Original short musical phrases vary by setting, with a second voice for gatherings and a separate phrase for Anna. Music, effects, master level and mute persist locally.

An independent agent repeated the matched four-scene comparison on the static release under `/super-jukola-bros/`. All three interiors changed visibly over 600 ms with ordinary motion and held still under reduced motion. The road scene stayed still, and all controls fit 1280 × 720. Small figures still depend on the Finnish text for individual identification. The screenshots are sampled visual evidence from bookmarks; the fresh campaign route is separately tested. [Before](evidence/late-chapters-before.png) · [After](evidence/late-chapters-after.png)

Captured the opening motif and action cue from Chromium's Web Audio output. This verifies audio generation; acoustic playback on speakers and subjective listening remain unverified. A model reviewed the images and controls. Human playtesting is outstanding as a limitation on aesthetic judgment.

## Release-candidate playthrough

An independent agent started without a bookmark on the static `/super-jukola-bros/` build, at 1280 × 720 in Chromium 156.0.8078.79. Reduced motion was on and story assistance was off. The reviewer chose routes from the visible boards and text, using arrows, E, Tab, Enter and the buttons. The run covered all 37 encounters, including all six in XIV. At the end it selected the final Christmas exit, reloaded the page, chose **Palaa päätökseen** and saw **Jälleen yhdessä** again.

Along the way the reviewer tried a blocked step and examined an empty square in I, retraced steps until a runner froze in VI, retried and exchanged riders, proposed tar before grain in IX and started a word with the wrong syllable in XI. The reviewer solved the two grips, aimed the kurra manually, turned the ditch branches and reached the gathering without editing saves or skipping scenes. No browser console warnings/errors, page errors or failed requests occurred. The reviewer found some later navigation targets plain and some dialogue answers easy to infer. Those short encounters let the late campaign move between households. Scripted regression separately exercised the moving kurra target with ordinary motion. The 71 diagnostic screenshots stayed outside the repository; the before/after comparison sheets are the retained visual record.
