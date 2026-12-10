# Literary source and provenance

The campaign uses Aleksis Kivi's Finnish _Seitsemän veljestä: kertomus_, Project Gutenberg ebook 11940. The prefatory note names the 1870 issue in four parts and the 1873 bound edition. The digital text carries an 1890 edition marker and credits Riikka Talonpoika, Tapio Riikonen and PG Distributed Proofreaders. [Current catalogue](https://www.gutenberg.org/ebooks/11940)

## Reproducible production snapshot

On 10 December 2026 the current UTF-8 download returned HTTP 403 from this environment. The production reading uses an archived transcription of the same ebook, whose header gives 7 April 2004. Download the raw bytes at this pinned revision. The source copy stays outside the game distribution. [Pinned text](https://raw.githubusercontent.com/GITenberg/Seitsem-n-veljest-Kertomus_11940/7e905f2a4022891ed61c01b3e29724f7d9b411e4/11940-8.txt)

- Retrieved with Git over HTTPS from https://github.com/GITenberg/Seitsem-n-veljest-Kertomus_11940.git at commit `7e905f2a4022891ed61c01b3e29724f7d9b411e4`.
- SHA-256 of unmodified `11940-8.txt` is `87d1d4ec929ae05e26a98690fc664697faad1ac9c0d9cd829f08d74d108352de`.
- Decode ISO-8859-1, normalize CRLF to LF and locate the fourteen lines matching `^[A-ZÄÖ]+ LUKU$`. Paragraph references start at 1 after each heading. Split on blank lines, retaining verse stanzas. Chapter XIV's last narrative paragraph is 96. The electronic closing notice after it is outside the novel.
- Comparing the current catalogue with the archive establishes ebook identity. Passage references throughout the project use the archived bytes.
