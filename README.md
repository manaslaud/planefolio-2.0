# Planefolio

Manas Laud’s personal portfolio as a scroll-driven 3D flight. Start on the runway, scroll to fly a plane along a Catmull–Rom path, and land on an end card. Work, About, Projects, and Blog live in full-screen HTML pages on top of the canvas (`#work`, `#about`, `#projects`, `#blog`). Old `#docs` links open the blog.

The npm package name is still `r3f-loading-animations` from the original React Three Fiber starting point. The site title is **Manas' Planefolio**.

## Features

- Scroll-to-fly camera and airplane along a spline in [`src/components/Experience.jsx`](src/components/Experience.jsx)
- In-world titles, billboard images, clouds, and a GSAP sky color timeline
- Intro, in-flight HUD, and outro overlay in [`src/components/Overlay.jsx`](src/components/Overlay.jsx)
- Hash-routed pages for Work, About, Projects, and Blog
- Blog posts from a private Sanity dataset (project `aq1u7dti`, dataset `production`), served through Vercel functions in `api/`; the studio lives in `studio/`

## Prerequisites

- **Node.js 18+** recommended (Vite 4; there is no `engines` field)
- **npm** (preferred — `npm run dev` is the local workflow) or Yarn

Both `package-lock.json` and `yarn.lock` are in the repo. Pick one package manager and stick to it.

## Setup

```bash
npm install
npm run dev
```

Then open the URL Vite prints (usually `http://localhost:5173`).

```bash
npm run build          # production build to dist/
npm run preview        # serve the production build
npm run format         # write Prettier across the repo
npm run format:check   # check formatting without writing
```

Yarn equivalent: `yarn` then `yarn dev` / `yarn build` / `yarn preview`.

Prettier is the formatter (`.prettierrc`). After `npm install`, Husky installs a Git pre-commit hook that runs lint-staged and formats staged `js` / `jsx` / `json` / `css` / `md` / `html` / `yml` files. Use `npm run format` once if you want to normalize the whole tree.

The blog needs one env var, `SANITY_TOKEN`: a Sanity read token (Viewer role). Copy `.env.example` to `.env` for local dev, and set it in the Vercel project's environment variables for deploys. It is server-only: `npm run dev` runs the `api/` functions itself, and the token never reaches the browser. Everything else is code and files under `public/`.

## Static assets

Vite serves everything in `public/` at the site root. The scene expects:

| Path                                  | Used by                       |
| ------------------------------------- | ----------------------------- |
| `public/models/airplane/model.glb`    | Airplane                      |
| `public/models/cloud/model.gltf`      | Clouds                        |
| `public/fonts/Overpass-ExtraBold.ttf` | In-world titles               |
| `public/fonts/Overpass-Regular.ttf`   | In-world subtitles            |
| `public/fonts/overpass/*.woff2`       | Page type (Overpass)          |
| `public/fonts/Helvetica.ttf`          | CSS `fontOne`                 |
| `public/github.ico`                   | Favicon                       |
| `public/images/*.jpg` (and related)   | Pages and in-scene billboards |

Some images referenced in the 3D scene (for example `gravitas.jpg`, `lasertag.jpg`) may not all be present in `public/images/` yet. Missing files show as broken textures or 404s, not a failed build.

## Project map

```
src/
  main.jsx              # PlayProvider + CSS
  App.jsx               # Canvas + Overlay + Page
  constants.js          # GitHub / LinkedIn URLs
  contexts/Play.jsx     # play / end / hash pages
  components/
    Experience.jsx      # path, camera, plane, text, images
    Overlay.jsx         # intro, HUD, outro
    Page.jsx            # full-screen shell
    Work.jsx / About.jsx / Projects.jsx / Blog.jsx / RichText.jsx
  index.css             # page chrome
  screens.css           # intro / outro / flight HUD
public/                 # models, fonts, images
docs/                   # developer notes
```

## Docs

- [Architecture](docs/architecture.md) — boot flow, Play state, flight loop, content sources
- [Setup](docs/setup.md) — scripts, assets, lockfiles, known leftovers
- [Customization](docs/customization.md) — copy, hash pages, in-flight stops, curve points

In the running site, the blog post “How this portfolio works, and how to run your own” (`#blog`) is the reader-facing version of these notes.

## License

[MIT](LICENSE) © 2026 Manas Laud. If you host your own copy, replace the bio, work history, projects and photos with your own.
