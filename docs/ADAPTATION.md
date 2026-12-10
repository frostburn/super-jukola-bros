# Adaptation inventory

## Current status

**This is a planning ledger, not completed content.** The app is a placeholder. Source reconnaissance established the chapter headings and the anchors listed below; a full reading and episode inventory are still required. `unread` means the complete chapter has not yet been reviewed for production, even when selected passages were inspected.

Authoritative source: [Kivi's Finnish text, Project Gutenberg 11940](https://www.gutenberg.org/cache/epub/11940/pg11940-images.html). See [SOURCE.md](SOURCE.md) for edition details, provenance, and ingestion requirements. The proposed gameplay column is design speculation, not a claim about a mechanic in the book.

## Fourteen-chapter starting ledger

| ID    | Source heading    | Reconnaissance anchor to verify in full                                                                                                                | Proposed playable treatment                                                                                                                    | Full source review | Implementation |
| ----- | ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------- | ------------------ | -------------- |
| ch-01 | ENSIMMÄINEN LUKU  | Jukola, the seven brothers, childhood context, the household's condition, and competing plans for its future.                                          | Learn household cooperation, introduce all seven as individuals, and establish what is at stake in leaving.                                    | unread             | not-started    |
| ch-02 | TOINEN LUKU       | The brothers prepare to leave for instruction at the sexton's house. The entire journey and its encounters still need an inventory.                    | A short outward journey with social encounters and a reading-related objective. Choose exact incidents after the source pass.                  | unread             | not-started    |
| ch-03 | KOLMAS LUKU       | Confinement and reading instruction; Eero's progress contrasts with the others'.                                                                       | A tense learning/escape sequence with an intelligible immediate goal; retain the social causes and consequences.                               | unread             | not-started    |
| ch-04 | NELJÄS LUKU       | The injured return from the school journey and the Toukolan ambush are recounted; by the end the brothers are preparing cabin materials.               | Recover, confront the consequences of the conflict, and commit to the wilderness plan. Place any brawl at its verified chronological position. | unread             | not-started    |
| ch-05 | VIIDES LUKU       | Spring migration from Jukola to Impivaara with animals and belongings; Aapo's embedded storytelling occurs on the route.                               | Escort belongings and companions through the forest, choose practical cooperation, and establish the campsite.                                 | unread             | not-started    |
| ch-06 | KUUDES LUKU       | The first cabin is complete; the chapter ends with shelter after a winter ordeal. Inventory the festivities, fire, and flight as a connected sequence. | Let the cabin feel like home, then stage the catastrophe and a readable winter escape with rescue and regrouping.                              | unread             | not-started    |
| ch-07 | SEITSEMÄS LUKU    | Spring rebuilding begins; the chapter ends with the brothers trapped and calling for help.                                                             | Rebuild with learned skills, follow the hunting excursion, and introduce the Hiidenkivi predicament.                                           | unread             | not-started    |
| ch-08 | KAHDEKSAS LUKU    | The fourth day on Hiidenkivi opens the chapter; cattle surround the brothers. The chapter concludes with slaughter and conflict with Viertola.         | An escalating siege followed by an authored resolution and visible debt; retain Lauri's role and the moral/practical aftermath.                | unread             | not-started    |
| ch-09 | YHDEKSÄS LUKU     | Aftermath and meat stores; the chapter ends with the clearing burned, sown, and fenced.                                                                | Turn the cattle consequence into work: plan the clearing, contain danger, cooperate, and establish repayment.                                  | unread             | not-started    |
| ch-10 | KYMMENES LUKU     | Harvest and repayment begin the chapter; later passages include Simeoni's visions and the Tammisto brawl after a mistaken church day.                  | Prosperity, relapse, a framed vision, and a consequential clash. Their contrast matters more than adding more combat waves.                    | unread             | not-started    |
| ch-11 | YHDESTOISTA LUKU  | The brothers fear punishment after Tammisto; the chapter ends with Eero teaching them.                                                                 | Resolve the legal/social misunderstanding through encounters, then change how the group approaches learning.                                   | unread             | not-started    |
| ch-12 | KAHDESTOISTA LUKU | Sustained cultivation and construction; daily work, learning, and a quieter rhythm need a complete inventory.                                          | Show competence through a compact sequence of meaningful work and literacy tasks. Preserve progress without repetitive farming grind.          | unread             | not-started    |
| ch-13 | KOLMASTOISTA LUKU | The return to Jukola after nine years away; the chapter closes with a reconciliation celebration.                                                      | Revisit familiar places, initiate difficult reconciliations, and prepare a homecoming whose results are visible.                               | unread             | not-started    |
| ch-14 | NELJÄSTOISTA LUKU | Division of the farms, the brothers' later lives, and the final communal Christmas.                                                                    | Several linked epilogue vignettes account for all seven lives and end at a shared gathering.                                                   | unread             | not-started    |

## Episode record template

Split chapters into as many substantial episodes as the source requires. Chapters are coverage units; they are not required to be levels. One episode can bridge chapters, and one scene can serve several source beats when that compression is recorded.

```yaml
id: ch-06-example
chapterIds: [ch-06]
source:
  snapshotSha256: pending
  locator: pending
  reviewed: false
facts: []
characters: []
location: pending
timeAndSeason: pending
dramaticFunction: pending
adaptation:
  treatment: pending # playable | dialogue | montage | optional | omitted
  sceneIds: []
  playerObjective: pending
  meaningfulPlayerActions: []
  prerequisiteFacts: []
  resultingFacts: []
  departuresFromSource: []
  treatmentRationale: pending
quality:
  status: not-started # not-started | prototype | playable | reviewed | accepted
  evidence: []
  knownWeaknesses: []
```

Do not turn every field into runtime machinery in advance. Markdown records are sufficient until a typed manifest makes production easier. A passing schema only establishes that records are well formed; it cannot establish that the novel was read, that a scene is faithful, or that it is enjoyable.

## Coverage rules

1. Account for all major causal events, the seven brothers' development, important relationships, changes of place and season, and the later-life outcomes. The full reading determines the final episode list.
2. Give major episodes meaningful player action where feasible. Walking to a marker and dismissing a synopsis is insufficient for a major action sequence. Dialogue can be meaningful play when the player must listen, interpret, decide, and see a consequence.
3. Explicitly record the treatment of embedded tales, songs, reminiscences, and visions. Use illustrated telling, a small playable interlude, optional dialogue, a new musical setting, or a documented omission according to its narrative purpose. Do not silently drop all of them to improve a completion percentage.
4. Condense repetitive labor and minor travel responsibly. “Entire novel” means complete narrative coverage and resolution, not one interaction per sentence or a literal transcription of every exchange.
5. Avoid rewarding a contradiction of a required story event. If the campaign has a fixed consequence, the player should understand which part of the situation they can influence. Record authored transitions and local flexibility in the scene design.
6. Only mark an episode `accepted` after checking its source references, playable behavior, continuity, accessibility, and actual rendered presentation. Link the evidence and identify the reviewer or review procedure.
7. Track **source reviewed**, **implemented**, **playable**, and **accepted** separately. A title screen with fourteen chapter labels completes none of the adaptation.

## Final source-to-game audit

Before completion, replace this starting ledger with the reviewed inventory and answer these questions with specific scene references:

- Can someone follow the departure, wilderness years, changing attitudes, return, and epilogue without already knowing the book?
- Can a reviewer distinguish the brothers by behavior and speech as well as appearance?
- Are the cattle episode, fire/flight, fights, literacy, labor, and reconciliation linked by consequences?
- Are the less spectacular later chapters afforded finished interactive treatment?
- Are major departures and omissions visible, justified, and consistent with the brief?
- Do a fresh-start playthrough and save/resume playthrough reach the final gathering without debug controls?

Keep the audit honest when something is incomplete. An accepted row needs evidence; a percentage and an enthusiastic self-review do not supply it.
