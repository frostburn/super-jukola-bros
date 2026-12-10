# Super Jukola Bros.

**Vibe-coded adaptation of Aleksis Kivi's literary classic for a desktop browser.**

A future Finnish-language adaptation of _Seitsemän veljestä_. This repository currently contains a **placeholder title page and the production brief**, not a playable game. There are no implemented chapters, game mechanics, save system, or game assets yet.

## Run locally

Use **Node.js 24** and npm. The Node version is recorded in `.nvmrc`; use `nvm use` if you have nvm installed.

```sh
npm ci
npm run dev
```

Open the local address printed by Vite. Players use a browser; Node is only required for development and building. No account, API key, database, or external service is needed to run the placeholder.

## Give the repository to Codex

Create your repository, copy **all** the extracted project files into its root (including the hidden configuration files), and commit them. The ZIP already contains a `super-jukola-bros/` parent directory; that directory's **contents** belong at your repository root.

Then point Codex at that repository and use this instruction:

> Read AGENTS.md and execute the full project goal in GOAL.md. Start from the current state in docs/PROGRESS.md. Work autonomously through the milestones, keep the browser build working, and update the progress and adaptation ledgers with evidence. Continue until the goal's completion conditions are met or a concrete blocker requires a checkpoint.

If the interface has a Goal field, use the contents of `GOAL.md` there. The repository documents preserve the plan and handoff state; they do not themselves schedule runs, replenish usage, or guarantee that a hosting tool will resume automatically. After an interrupted run, the same instruction resumes from the progress file.

**The full-game goal begins when you invoke it.** This starter intentionally stops at the placeholder; it does not start agents, call a model, or run background work when opened.

## Project documents

| File                                     | Purpose                                                                                        |
| ---------------------------------------- | ---------------------------------------------------------------------------------------------- |
| [AGENTS.md](AGENTS.md)                   | Repository instructions, read order, working rules, and handoff discipline.                    |
| [GOAL.md](GOAL.md)                       | The complete autonomous production goal and completion conditions.                             |
| [docs/DESIGN.md](docs/DESIGN.md)         | Game identity, adaptation approach, play systems, audiovisual direction, and production plan.  |
| [docs/SOURCE.md](docs/SOURCE.md)         | Authoritative text, provenance, source-reading procedure, and attribution.                     |
| [docs/ADAPTATION.md](docs/ADAPTATION.md) | Fourteen-chapter coverage ledger and the template for tracing individual episodes to gameplay. |
| [docs/QUALITY.md](docs/QUALITY.md)       | Playtesting, aesthetic evaluation, regression checks, and refinement evidence.                 |
| [docs/PROGRESS.md](docs/PROGRESS.md)     | Current state, next useful work, blockers, and run handoff.                                    |
| [docs/DECISIONS.md](docs/DECISIONS.md)   | Decisions and the reasons behind them.                                                         |

## Toolchain

- **TypeScript + Vite**, with strict type checking, native ES modules, and a static production build.
- **ESLint + typescript-eslint** for code checks, **Prettier** for consistent formatting, and EditorConfig / optional VS Code settings.
- **Vitest** configured for future unit tests of gameplay rules. There are deliberately no unit tests yet: a title page has no simulation logic to test. The unit command currently permits an empty suite.
- **Playwright** with two Chromium smoke tests against the production build: the page boots without browser errors and its description is keyboard accessible.
- **GitHub Actions CI** runs the checks and browser tests on pushes and pull requests. It does not publish the site.
- Exact direct dependency versions and an npm lockfile are included. Use `npm ci` to install the recorded dependency tree.

The placeholder has **zero runtime package dependencies**. Menus are semantic HTML and CSS. Codex should choose the rendering approach for actual gameplay during the first playable slice and record that decision. Canvas 2D is a sensible starting candidate; a game framework is an option if a measured need justifies it. This scaffold does not make that decision in advance.

The first slice should establish input, a scene boundary, a small saveable state, and one complete gameplay loop. Build further infrastructure when the adaptation actually needs it; do not begin with a universal game engine.

## Commands

| Command                | Purpose                                                                  |
| ---------------------- | ------------------------------------------------------------------------ |
| `npm run dev`          | Start the development server with live updates.                          |
| `npm run build`        | Type-check and create the static site in `dist/`.                        |
| `npm run preview`      | Serve the built `dist/` locally.                                         |
| `npm run typecheck`    | Check application, test, and tool configuration types.                   |
| `npm run lint`         | Run ESLint.                                                              |
| `npm run lint:fix`     | Apply automatic lint fixes.                                              |
| `npm run format`       | Format project files.                                                    |
| `npm run format:check` | Check formatting without changing files.                                 |
| `npm test`             | Run the unit suite once; currently reports no unit tests.                |
| `npm run test:watch`   | Watch for future unit-test changes.                                      |
| `npm run test:e2e`     | Build and run the Chromium browser smoke tests.                          |
| `npm run check`        | Run type checking, lint, formatting, unit tests, and a production build. |

Install the test browser once before running the browser suite:

```sh
npx playwright install chromium
npm run check
npm run test:e2e
```

On Linux, Playwright may need system packages; `npx playwright install --with-deps chromium` installs those as well. If the environment supplies a compatible Chromium instead, `PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH` can point at its executable. Standard installs and CI use Playwright's matching browser.

The browser suite uses port **4173** and starts its own production preview. Stop any existing preview on that port before testing. After the first gameplay unit test exists, remove the empty-suite allowance so accidentally losing the unit suite fails the check.

## Starter verification

Checked on **10 December 2026**, using Node 24.22.3 and npm 11.21.3:

- Type checking, type-aware lint, formatting, and the production build passed.
- Vitest was executed and correctly reported its intentionally empty unit suite; this is not gameplay-test coverage.
- Both production-browser smoke tests passed in Chromium 158.0.8127.0 using the documented executable-path override.
- The title page and expanded description were inspected at 1440 × 900. A missing decorative arrow glyph found during that review was replaced with an inline SVG.
- An independent repository review checked document links, command/config consistency, scope, source-status claims, and the CI workflow.

The CI workflow is configured but has not yet run on the repository you will create. No gameplay, whole-book source audit, Firefox/Safari support, or human playthrough is claimed by this starter verification.

## Layout

| Directory or file    | Current contents                                                     |
| -------------------- | -------------------------------------------------------------------- |
| `src/main.ts`        | TypeScript entry point.                                              |
| `src/placeholder.ts` | Replaceable placeholder title page.                                  |
| `src/styles.css`     | Local typography, colors, layout, and keyboard focus styling.        |
| `public/`            | Small original SVG favicon; no downloaded art, fonts, or sounds.     |
| `tests/e2e/`         | Browser smoke tests.                                                 |
| `docs/`              | Design, source map, quality procedure, and persistent project state. |
| `.github/workflows/` | CI checks.                                                           |

No `node_modules`, generated build output, browser binaries, test reports, or Git history belong in the repository or starter ZIP.

## Build and hosting

```sh
npm run build
npm run preview
```

The deployable site is `dist/`. Vite is configured with a relative asset base so the placeholder can live under a repository subdirectory as well as a domain root. Serve it over HTTP(S); opening the source `index.html` directly from disk does not compile TypeScript. `vite preview` is a local verification server, not a production hosting service.

For GitHub Pages or another static host, publish the contents of `dist/` using that host's build/deployment setup. No hosting provider or repository URL is hard-coded into this starter. If gameplay later adds URL routing, revisit base paths and direct navigation tests.

## Sources and credits

The adaptation's source of truth is Aleksis Kivi's original Finnish [Seitsemän veljestä, Project Gutenberg ebook 11940](https://www.gutenberg.org/ebooks/11940). The book is linked, not bundled. The design documents distinguish source reconnaissance from the still-outstanding full reading and episode audit. The title-page code, styles, and favicon were created for this starter. No repository license has been selected; `package.json` is marked `UNLICENSED` and private to prevent accidental npm publication.

Tooling references: [Vite](https://vite.dev/guide/), [static builds](https://vite.dev/guide/static-deploy.html), [TypeScript](https://www.typescriptlang.org/tsconfig/), [typescript-eslint](https://typescript-eslint.io/getting-started/), [Vitest](https://vitest.dev/guide/), and [Playwright's web server configuration](https://playwright.dev/docs/test-webserver).
