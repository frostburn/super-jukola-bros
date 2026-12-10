# Super Jukola Bros.

A single-player Finnish browser game based on Aleksis Kivi's _Seitsemän veljestä_. Follow the family from the childhood search at Jukola through Impivaara, the return home and the final Christmas. All fourteen chapters have playable entry and exit conditions. Open **Luvun muistikirja** during a chapter for songs, dreams, tales and recollections told alongside the action.

![Four late-game scenes at the supported desktop viewport](docs/evidence/late-chapters-after.png)

## Run locally

Use Node 24 (see `.nvmrc`). From the repository directory run:

```sh
npm ci
npm run dev
```

Open the URL Vite prints. For production, run `npm run build` and `npm run preview`. Deploy the contents of `dist/` to any static HTTP directory. The relative asset base supports both a domain root and a subdirectory such as `/super-jukola-bros/`. The verified CI build is packaged as **super-jukola-bros-web** under the run's artifacts.

## Controls and progress

| Situation                         | Controls                                                                                                                                                                                                  |
| --------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Field                             | Arrow keys or WASD move one square. E examines the target or exchanges riders during the winter flight. The on-screen buttons do the same work. Push a load by walking into it.                           |
| Conversations, syllables and work | Select with pointer or Tab / Shift+Tab and Enter. In work scenes pick helpers, then **Tee yhdessä**. Resting helpers sit out the next shift.                                                              |
| Hiidenkivi, kurra and drainage    | Balance the two holds, strike the disc when the marker reaches the opening, or rotate ditch pieces until both branches drain. Each scene explains its own controls.                                       |
| Pause and assistance              | Escape opens or closes the dialog. Losing window focus pauses play. **Tarina-apu** exposes clues, relaxes field and ledge failures and allows manual disc aiming. Reduced motion also uses manual aiming. |
| Sound                             | The pause dialog has persistent master, music and effect levels, plus mute. Sound begins after interaction.                                                                                               |

The browser saves the start and the consequence of each encounter locally. Reload and select **Jatka tallennuksesta** on the title screen. An interrupted, unsolved challenge restarts at its entry. A solved challenge resumes at its consequence. A confirmed new game replaces that browser's bookmark. If storage is unavailable, the footer reports it.

## Verify

```sh
npm ci
npx playwright install chromium
npm run check
npm run test:e2e
```

On Linux the browser may require `npx playwright install --with-deps chromium`. To use an installed Chromium, set `PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH`. The browser suite builds from source and starts a strict-port production preview at 4173. Allow that port to be free. The journey test sends ordinary controls through every scene, including failed and recovered Hiidenkivi support, reloads and the ending.

Local release checks used Debian Chromium 156 at 1280 × 720 and 1440 × 900. Support is desktop Chromium. Source, screenshots, decisions and play records are committed; local dependencies, browser binaries, reports and intermediate builds are ignored.

- [Progress and release record](docs/PROGRESS.md)
- [Chapter inventory and final treatments](docs/ADAPTATION.md)
- [Source and asset credits](docs/SOURCE.md)
- [Experiments and whole-game passes](docs/QUALITY.md)
- [Architecture and production choices](docs/DECISIONS.md)
- [MIT software licence](LICENSE)
