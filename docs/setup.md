# Setup

## Install and run

Node 18+ recommended. Prefer npm (both lockfiles exist).

```bash
npm install
npm run dev
```

```bash
npm run build
npm run preview
```

Yarn: `yarn`, `yarn dev`, `yarn build`, `yarn preview`.

No `.env` files. No `VITE_` usage. No `engines` field in `package.json`.

## Scripts

From [`package.json`](../package.json):

| Script         | Command                                          |
| -------------- | ------------------------------------------------ |
| `dev`          | `vite`                                           |
| `build`        | `vite build`                                     |
| `preview`      | `vite preview`                                   |
| `format`       | `prettier --write .`                             |
| `format:check` | `prettier --check .`                             |
| `prepare`      | `husky` (installs Git hooks after `npm install`) |

[`vite.config.js`](../vite.config.js) is the default React plugin only.

## Formatting

[`.prettierrc`](../.prettierrc) is the source of truth (semicolons, double quotes, 80-column wrap, 2-space indent, LF). [`.prettierignore`](../.prettierignore) skips `node_modules`, `dist`, `public`, lockfiles, and `.husky`.

Husky lives in [`.husky/pre-commit`](../.husky/pre-commit) and runs `npx lint-staged`. lint-staged is configured in [`package.json`](../package.json) and formats staged `*.{js,jsx,json,css,md,html,yml,yaml}` with Prettier. Clone + `npm install` is enough to enable the hook (`prepare` sets `core.hooksPath` to `.husky`).

## Dual lockfiles

`package-lock.json` and `yarn.lock` are both present. Use one manager consistently so the two files do not diverge. npm is the documented default.

## Asset checklist

Place these under `public/` (served from `/`):

- `models/airplane/model.glb` — [`Airplane.jsx`](../src/components/Airplane.jsx)
- `models/cloud/model.gltf` — [`Cloud.jsx`](../src/components/Cloud.jsx)
- `fonts/DMSerifDisplay-Regular.ttf` — [`TextSection.jsx`](../src/components/TextSection.jsx) titles
- `fonts/Inter-Regular.ttf` — [`TextSection.jsx`](../src/components/TextSection.jsx) subtitles
- `fonts/Helvetica.ttf` — [`src/index.css`](../src/index.css)
- `github.ico` — [`index.html`](../index.html) favicon
- Images used by pages and the scene, including:
  - `/images/about.jpg`
  - `/images/messit.jpg`, `/images/messit-intro.jpg`
  - `/images/sharedspace.jpg`
  - `/images/ts-blockchain.jpg`
  - `/images/ipfs-rust.jpg`
  - Scene-only (may be missing locally): `/images/gravitas.jpg`, `/images/lasertag.jpg`, `/images/boltshift.png`, `/images/gdrive.jpg`, `/images/ffcs.jpg`

A missing model or font will fail at runtime when that mesh/text loads. A missing image 404s but the app still boots.

## Known leftovers

These are not required for a clean run, but they exist in the tree:

- `sim_tmp.cjs` — offline curve/speed experiment, not imported by the app
- `@react-three/postprocessing` — listed in dependencies, unused
- `console.log(materials)` in [`Airplane.jsx`](../src/components/Airplane.jsx)
- Commented `OrbitControls` and an unused `images` memo in Experience
- Extra files under `public/images/messit/` and `public/images/shared space/` that the code does not reference
- Package name `r3f-loading-animations` vs site title Planefolio

`.gitignore` covers `node_modules`, `dist`, `*.local`, and editor junk. Models and fonts are not ignored; if they are absent from git, copy them into `public/` before developing.
