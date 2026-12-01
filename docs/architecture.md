# Architecture

Planefolio is a Vite + React app with a React Three Fiber canvas and HTML overlays. One Play context drives takeoff, landing, and which full-screen page is open.

## Layers

```mermaid
flowchart TD
  main[main.jsx] --> provider[PlayProvider]
  provider --> app[App.jsx]
  app --> canvas[R3F Canvas]
  app --> overlay[Overlay]
  app --> page[Page shell]
  canvas --> scroll[ScrollControls]
  scroll --> experience[Experience]
  overlay --> intro[Intro HUD outro]
  page --> pages[Work About Projects Blog]
```

1. [`src/main.jsx`](../src/main.jsx) mounts `PlayProvider` and imports `index.css` + `screens.css`.
2. [`src/App.jsx`](../src/App.jsx) renders the canvas, then `<Overlay />` and `<Page />` as HTML siblings.
3. `ScrollControls` only has length when `play` is true: `pages={play ? 38 : 0}`. Until takeoff, there is nothing to scroll.

## Play context

[`src/contexts/Play.jsx`](../src/contexts/Play.jsx) holds:

| State        | Role                                                                 |
| ------------ | -------------------------------------------------------------------- |
| `play`       | Takeoff. Enables scroll pages and the plane-in animation.            |
| `end`        | Journey over. Fades the scene, flies the plane out, shows the outro. |
| `hasScroll`  | First scroll; hides “Scroll to fly”.                                 |
| `activePage` | `"work"` \| `"about"` \| `"projects"` \| `"blog"` \| `null`          |

`PAGES` is the allow-list for hash routes. `setActivePage` writes `#work` (etc.) or clears the hash. `popstate` / `hashchange` stay in sync. Escape closes the open page.

## Overlay vs Page

- **Overlay** — loader (Drei `useProgress`), start screen, in-flight skip / hint / progress bar, end card. When `play` is true the overlay gets `overlay--disable` so clicks pass through to the canvas, except skip.
- **Page** — fixed full-screen shell. Header tabs come from `PAGES`. Content maps in [`src/components/Page.jsx`](../src/components/Page.jsx). The last page stays mounted while the shell fades out.

## Flight loop

[`src/components/Experience.jsx`](../src/components/Experience.jsx) owns the 3D world.

- **Path:** 12 control points spaced by `CURVE_DISTANCE` (250) on Z, with S-curves at indices 2–4. `THREE.CatmullRomCurve3` with `arcLengthDivisions = 2000`.
- **Scroll → plane:** the plane chases `scroll.offset` at a capped world speed (`AIRPLANE_MAX_SPEED`, `AIRPLANE_CATCHUP_GAIN`). It brakes near text sections and before tight bends. Reverse scroll zeros momentum.
- **Camera:** follows `curve.getPointAt(u)` and looks ahead. Portrait vs landscape FOV is swapped in `useFrame`.
- **End:** when plane progress `u >= END_PROGRESS` (0.995), `setEnd(true)`. The outro is tied to the plane, not raw scroll.
- **Sky:** a paused GSAP timeline on gradient colors, seeked by flight progress. Sky stays white; only the bottom tint walks pale blue → amber → red → grey (the page line colours). The sky sphere and route line render with `toneMapped={false}` so white matches the HTML pages.
- **Scene graph:** light → camera group (Background, camera rail, Float/Airplane) → TextSections → Images → extruded path → Clouds.

Supporting pieces: [`Airplane.jsx`](../src/components/Airplane.jsx), [`Cloud.jsx`](../src/components/Cloud.jsx), [`Background.jsx`](../src/components/Background.jsx), [`TextSection.jsx`](../src/components/TextSection.jsx), [`Image.jsx`](../src/components/Image.jsx), fade shaders in [`src/utils/fadeMaterial.js`](../src/utils/fadeMaterial.js).

`@react-three/postprocessing` is in `package.json` but unused. `OrbitControls` is commented out in Experience.

## Content sources

Content is **not** centralized. These can drift:

| Source                                           | What it holds                                           |
| ------------------------------------------------ | ------------------------------------------------------- |
| [`src/constants.js`](../src/constants.js)        | GitHub and LinkedIn URLs                                |
| Overlay                                          | Intro copy, stack chips, skip / outro CTAs              |
| Experience `textSections` + `<Image>`            | In-flight titles, subtitles, billboards, outbound links |
| [`Projects.jsx`](../src/components/Projects.jsx) | Project cards (more items than the 3D scene)            |
| [`Work.jsx`](../src/components/Work.jsx)         | Resume timeline                                         |
| [`About.jsx`](../src/components/About.jsx)       | Bio and skills                                          |
| [`Blog.jsx`](../src/components/Blog.jsx)         | Post list and post view, fetched from Sanity            |
| [`sanity.js`](../src/sanity.js)                  | Browser helpers that call `/api/posts` and `/api/post`  |

The 3D scene currently has five billboard stops; the Projects page lists more cards. Treat Experience as the flight narrative and Projects as the full list.

## Blog data flow

The `production` dataset is private. The browser never talks to Sanity:

```mermaid
flowchart LR
  blog[Blog.jsx] -->|fetch| api["/api/posts, /api/post (Vercel functions)"]
  api -->|SANITY_TOKEN, published perspective| sanity[(Sanity production)]
```

`api/_sanity.js` holds the client, token and GROQ queries. In `npm run dev`, a small plugin in `vite.config.js` runs the same handlers, so no Vercel CLI is needed. Responses are cached at Vercel's edge for 60 seconds. Asset files (images, videos) stay on public `cdn.sanity.io` URLs even though documents are private.
