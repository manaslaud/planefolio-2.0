# Customization

Where to change copy, pages, in-flight stops, and the plane path. Blog posts come from Sanity (edit them in the studio under `studio/`, `npm run dev` there). Everything else has no CMS — edit the source files below.

## URLs and intro

- GitHub / LinkedIn: [`src/constants.js`](../src/constants.js)
- Intro headline, subtitle, stack chips, skip: [`src/components/Overlay.jsx`](../src/components/Overlay.jsx) (`STACK` near the top)
- About bio and skill groups: [`src/components/About.jsx`](../src/components/About.jsx)
- Work timeline: `roles` (and `services`) in [`src/components/Work.jsx`](../src/components/Work.jsx)
- Project cards: `projects` array in [`src/components/Projects.jsx`](../src/components/Projects.jsx)

Work copy supports `**bold**` and `` `code` `` via `renderCopy`. Project cards use `index`, `type`, `title`, `description`, `subtitle`, `image`, `badge`, `tags`, `link`. Put new images in `public/images/`.

## Add a hash page

1. Add the slug to `PAGES` in [`src/contexts/Play.jsx`](../src/contexts/Play.jsx).
2. Map `LABELS` and `CONTENT` in [`src/components/Page.jsx`](../src/components/Page.jsx).
3. Add Overlay intro / mobile menu / outro buttons that call `setActivePage("...")`.
4. Reuse `page__intro`, the rail lists (`timeline`, `projects__grid`, `blog__list`), and existing page CSS; set the page line colour with a `[data-line="<slug>"]` block and the `page__intro::before` letter. Add a block in [`src/index.css`](../src/index.css) only if the layout is new.

Escape, back/forward, and `#your-slug` work automatically once the slug is in `PAGES`.

## Add an in-flight stop

Keep Experience and Projects in mind separately. The flight is a short narrative; Projects can list more.

1. Add a `textSections` entry in [`Experience.jsx`](../src/components/Experience.jsx) with `cameraRailDist`, `position` near `curvePoints[n]`, `title`, and `subtitle`.
2. Add a matching `<Image imagePath="..." position={[curvePoints[n].x - 3, ...]} link="..." />`.
3. Drop the file in `public/images/`.
4. Optionally add the same project to `projects` in `Projects.jsx`.

Near a text section the plane slows (`MIN_TEXT_FRICTION`) and the camera rail slides by `cameraRailDist`.

## Change the plane path

Edit `curvePoints` in Experience (spacing is `CURVE_DISTANCE` = 250 on Z). After adding or moving points:

- Keep `textSections` and `<Image>` positions tied to `curvePoints[n]`.
- Re-cluster `clouds` around the new bends.
- If the path is much longer or shorter, retune `ScrollControls` in [`App.jsx`](../src/App.jsx): `pages={play ? 38 : 0}`. That number is scroll _input_ length; the plane still follows smoothed progress on the curve.
- Feel knobs in Experience: `AIRPLANE_MAX_SPEED`, `AIRPLANE_CATCHUP_GAIN`, `FRICTION_DISTANCE`, `AIRPLANE_MAX_YAW_RATE`, `CURVE_LOOKAHEAD_DISTANCE`, `END_PROGRESS`.

Sky colors: GSAP `backgroundColors` timeline in Experience. Keep the top colour `#ffffff` so the flight matches the white pages (DESIGN.md); tint only the bottom colour, using pale versions of the line colours.

## Swap models and type

- Airplane GLB: [`src/components/Airplane.jsx`](../src/components/Airplane.jsx) (`./models/airplane/model.glb`)
- Cloud GLTF: [`src/components/Cloud.jsx`](../src/components/Cloud.jsx)
- 3D title / subtitle fonts: [`src/components/TextSection.jsx`](../src/components/TextSection.jsx) (`./fonts/Overpass-ExtraBold.ttf` titles, `./fonts/Overpass-Regular.ttf` subtitles, both ink; the HTML pages use the self-hosted Overpass woff2)
