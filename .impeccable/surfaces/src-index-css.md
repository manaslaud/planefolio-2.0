---
version: 1
slug: "src-index-css"
primary_target: "src/index.css"
related_targets:
  ["src/screens.css", "src/components/Overlay.jsx", "src/components/Page.jsx"]
---

# Planefolio: site chrome (intro, pages, outro)

Scope: every HTML surface over the canvas (start screen, flight HUD, outro, Work / About / Projects / Blog pages). Mode: Experience on the start screen and outro; Read on Work, Projects, About and Blog posts.

Audience and job: recruiters scan roles, impact and contact within a minute; peers ride the flight and read the build. Constraints: scroll-to-fly stays the core; skip path to every page; reduced motion honoured; factual copy locked.

## Direction contract

THESIS: The flight path is a route line. Every page is a line you can ride and every role, project and post is a station on it. Refuses the glass-card-on-sky portfolio and the generic minimal dev list.

OWN-WORLD: White field, ink #111 type, thick coloured route lines (Work blue #0d75f8, Projects red #e4002b, About amber #ffc72c, Blog ink), round white station dots with ink rings, pill-shaped interchange markers, black signage bands with white Overpass, 45° and 90° angles only, square signage corners (radius ≤4px), no blur and no glass.

STORY: The visitor reads the whole site as one map on arrival, knows the stops (Work, About, Projects, Blog), and either departs on the flight or rides one line straight to a page, then contacts on LinkedIn.

FIRST VIEWPORT: Black signage band on top (M roundel, name, Contact, Skip to end). Left: the headline in heavy Overpass at up to 6rem, the one-line role under it, the departure board (black, amber "Start the journey") as the primary action. Across the lower third: one bold blue route line with a 45° jog from the departure terminus to stations Work, About, Projects, Blog, each a clickable stop. The line draws in once on load.

FORM: Transit line map, Impeccable's pick (position 2 on the ordered list, after the assigned Riso zine). seed:093c2b4a1ca6fd52

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
