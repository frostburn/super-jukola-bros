const brothers = ['Juhani', 'Tuomas', 'Aapo', 'Simeoni', 'Timo', 'Lauri', 'Eero'] as const;

/** A title page only. Replace this module when the first playable scene is ready. */
export function mountPlaceholder(root: HTMLElement): void {
  root.innerHTML = `
    <main class="title-page">
      <header class="masthead">
        <p>Aleksis Kiven <cite>Seitsemän veljestä</cite></p>
        <span class="edition">Selaimeen sovitettuna</span>
      </header>

      <section class="introduction" aria-labelledby="game-title">
        <div class="title-block">
          <h1 id="game-title"><span>Super</span> Jukola Bros.</h1>
          <p class="tagline" lang="en">
            Vibe-coded adaptation of Aleksis Kivi's literary classic for a desktop browser.
          </p>
        </div>

        <div class="project-note">
          <div class="chapter-mark" aria-hidden="true">VII</div>
          <h2>Seitsemän veljestä.<br />Peli vasta tulossa.</h2>
          <p class="status" role="status">Tämä on alkusivu. Pelattavaa sisältöä ei vielä ole.</p>
          <details class="about">
            <summary>Tietoa sovituksesta <span aria-hidden="true">+</span></summary>
            <div class="about-content">
              <p>
                Jukolasta Impivaaraan ja takaisin. Tavoitteena on koko romaanin
                kattava suomenkielinen seikkailu työpöytäselaimeen.
              </p>
              <p>
                Seitsemän erilaista veljestä, yhteiset kommellukset ja pitkä tie
                takaisin ihmisten ilmoille.
              </p>
            </div>
          </details>
          <a
            class="source-link"
            href="https://www.gutenberg.org/ebooks/11940"
            target="_blank"
            rel="noopener noreferrer"
          >Lue alkuperäisteos <svg aria-hidden="true" focusable="false" width="14" height="14" viewBox="0 0 16 16" fill="none"><path d="M3 13 13 3M4 3h9v9" stroke="currentColor" stroke-width="1.5" /></svg><span class="sr-only"> (avautuu uuteen välilehteen)</span></a>
        </div>
      </section>

      <footer class="brothers">
        <p class="brothers-caption" id="brothers-label">Jukolan veljekset</p>
        <ol aria-labelledby="brothers-label">
          ${brothers.map((name, index) => `<li><span class="brother-number" aria-hidden="true">0${String(index + 1)}</span><span>${name}</span></li>`).join('')}
        </ol>
      </footer>
    </main>
  `;
}
