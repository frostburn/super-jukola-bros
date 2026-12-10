# Literary source and provenance

## Authoritative text

The adaptation's authority is **Aleksis Kivi's original Finnish _Seitsemän veljestä_**, not an English translation, an adaptation, an AI summary, or this design document.

| Field                                | Verified value                                                     |
| ------------------------------------ | ------------------------------------------------------------------ |
| Author                               | Aleksis Kivi                                                       |
| Work                                 | _Seitsemän veljestä: kertomus_                                     |
| Language                             | Finnish                                                            |
| First publication                    | 1870, according to the digitized text's publication note           |
| Edition marker in the digitized text | 1890                                                               |
| Digital edition                      | Project Gutenberg eBook 11940                                      |
| Digital credits                      | Riikka Talonpoika, Tapio Riikonen, and PG Distributed Proofreaders |
| Digital release / last update        | 1 April 2004 / 28 October 2024, as listed when inspected           |
| Repository reconnaissance            | 10 December 2026                                                   |

Sources:

- [Catalog and downloadable formats](https://www.gutenberg.org/ebooks/11940)
- [Finnish HTML text](https://www.gutenberg.org/cache/epub/11940/pg11940-images.html)
- [Finnish UTF-8 plain text](https://www.gutenberg.org/cache/epub/11940/pg11940.txt)

The catalog has an automatically generated synopsis. Use the actual book for narrative facts. The digital edition contains fourteen numbered chapters. Its spelling and punctuation need not match a modern edition, so a failed literal search does not establish that an event is absent.

## What this starter has and has not established

The catalog, publication note, chapter headings, chapter openings, and selected relevant passages were inspected to inform the initial design. **No complete chapter-by-chapter close reading has been completed for this starter.** The reconnaissance notes in [ADAPTATION.md](ADAPTATION.md) are an index for further reading. They are not a finished narrative inventory or a source audit. All fourteen chapters begin with `unread` as their full-review status and `not-started` as their implementation status.

The ZIP intentionally contains no copy of the novel, modern translation, published illustrations, recording, or third-party game assets. The links above are enough to begin source ingestion after the repository is created.

## First production task: pin a source snapshot

1. Retrieve the complete Finnish text from the verified source above. Check that the response is the book, not an error page or an access-denied message.
2. Record the original URL, resolved URL, retrieval date, edition details, SHA-256 digest, encoding, and any transformations in a source manifest. Keep an unmodified source copy if redistribution terms permit it; otherwise document a reproducible retrieval process.
3. Keep the Project Gutenberg header, footer, credits, and terms with any redistributed copy as required by that edition's terms. The catalog describes its status as public domain in the USA; that label alone is not a worldwide rights assessment. Do not silently borrow a modern translation, illustration, or musical setting.
4. Separate the novel body from electronic-edition metadata in the parser without changing the source copy. Confirm that there are exactly fourteen chapter headings and that the epilogue and embedded tales and songs remain present.
5. Read every chapter in full. Add source locators for the events, relationships, time shifts, tales, songs, and later-life outcomes that matter to an adaptation. Record review status only after completing that work.
6. If the source cannot be retrieved, leave the affected inventory unverified. Continue useful engine, tooling, or placeholder work and report the exact missing source dependency. Do not fill the gap with confident invented chapter summaries.

## Locators that survive later editing

Assign stable IDs to chapters, episodes, characters, and scenes. Suggested forms are `ch-01`, `ch-06-cabin-fire`, and `scene-winter-flight`. A source locator should contain the chapter, a paragraph index relative to the pinned snapshot, and a short identifying phrase. A bare web line number is too fragile.

Keep three different statements distinct:

- **Source fact:** what happens, who is present, and what the text establishes.
- **Interpretation:** what dramatic or thematic function the team reads in it.
- **Game invention:** the mechanic, compressed transition, dialogue, or visual staging created for this adaptation.

Record changes of chronology, amalgamated characters, omitted material, and modernized wording explicitly. Fictional folk tales and visions told inside the novel should remain framed as such; they do not automatically establish supernatural facts about the main story world.

## Text and asset attribution

The finished game should credit Kivi, name the source edition, and identify this as an independent adaptation. Track every asset's creator, origin, permitted use, and edits. The project title is wordplay; it supplies no permission to reuse another game's logo, characters, music, sounds, interface, or imagery. Make an original identity.

If the team writes a fresh Finnish paraphrase or a new musical setting of a text, identify it as adaptation work. Do not attribute newly invented lines, melodies, or mechanics to Kivi. Keep the game's chosen software license separate from the novel's source status and from asset licenses.
