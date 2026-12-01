# Agent notes — Planefolio

Scroll-driven 3D portfolio (Vite + React + React Three Fiber). Plane follows a Catmull–Rom path; Work / About / Projects / Blog are hash-routed HTML pages on top of the canvas.

Read [`docs/architecture.md`](docs/architecture.md) and [`docs/customization.md`](docs/customization.md) before changing flight, pages, or copy. [`CLAUDE.md`](CLAUDE.md) just points here.

## Commands

Prefer **npm** (`npm run dev` / `build` / `preview` / `format` / `format:check`). Node 18+. One env var: `SANITY_TOKEN` in `.env` (see `.env.example`), server-only. Prettier is in `.prettierrc`; Husky + lint-staged format staged files on commit.

Both `package-lock.json` and `yarn.lock` exist — do not mix managers in one session, and do not “fix” lockfiles unless the user asked.

## Layout

```
src/main.jsx                 PlayProvider, CSS
src/App.jsx                  Canvas + Overlay + Page
src/constants.js             GitHub / LinkedIn only
src/sanity.js                Browser fetch helpers for /api/posts and /api/post
api/                         Vercel functions; _sanity.js holds the token, client and GROQ (private dataset aq1u7dti / production)
src/contexts/Play.jsx        play / end / hasScroll / activePage + hash
src/components/Experience.jsx  path, camera, plane, text, billboards
src/components/Overlay.jsx   intro, HUD, outro
src/components/Page.jsx      full-screen shell
src/index.css                page chrome
src/screens.css              intro / outro / flight HUD
public/                      models, fonts, images
studio/                      Sanity Studio (separate npm project; post schema)
docs/                        human-facing architecture / setup / customization
```

`ScrollControls` length is `pages={play ? 38 : 0}`. Until takeoff there is nothing to scroll.

## Conventions

- JSX + CSS. Functional components, named exports for scene pieces, default export for `App`.
- Content is **not** centralized. Overlay, Experience `textSections`/`<Image>`, `Projects.jsx`, `Work.jsx`, and `About.jsx` can drift — update every source that should stay in sync.
- Experience is the short in-flight narrative (few stops). Projects is the full list.
- New hash page: add slug to `PAGES` in `Play.jsx`, map `LABELS`/`CONTENT` in `Page.jsx`, add Overlay buttons. Escape and `#slug` then work.
- New in-flight stop: `textSections` + matching `<Image>` + file in `public/images/`. Optionally add a Projects card.
- After moving `curvePoints`, retie text/images/clouds. If path length changes a lot, retune `ScrollControls` `pages` in `App.jsx`. Feel knobs live in Experience (`AIRPLANE_MAX_SPEED`, catch-up, friction, yaw, lookahead, `END_PROGRESS`).
- Intro, pages and outro use the Transit Line Map system in DESIGN.md (white field, ink, one colour per page line via `data-line`). The flight follows the same system: white sky with a pale line-colour tint, blue `#0d75f8` route, ink Overpass 3D text, pale clouds, ink-framed billboards.
- Native scrollbar is hidden on purpose; `.flight-progress` tracks smoothed plane progress (`--flight-progress`), not raw scroll.

## Do not

- Do not treat `sim_tmp.cjs` as app code (offline curve/speed experiment).
- Do not add `@react-three/postprocessing` usage without intent — it is already an unused dependency.
- Do not re-enable `OrbitControls` in Experience unless debugging.
- Sanity is the CMS for blog posts only. Do not move other content into it, or add a router library, unless asked.
- The `production` dataset is private. `SANITY_TOKEN` is read only in `api/`; never give it a `VITE_` prefix or import `api/_sanity.js` from `src/`, or it ships to the browser.
- Do not dump unrelated edits into one commit; use conventional messages (`feat`, `fix`, `chore`, `docs`, `refactor`).
