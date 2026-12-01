---
name: Manas' Planefolio
description: A transit line map for a software engineer: every page is a line, every role, project and post a station on it.
colors:
  line-blue: "#0d75f8"
  blue-ink: "#0a58c2"
  line-red: "#e4002b"
  signal-amber: "#ffc72c"
  paper: "#ffffff"
  ink: "#111111"
  ink-2: "#474747"
  rule: "#d9d9d9"
  wash-blue: "#eef5ff"
  wash-grey: "#f0f0f0"
typography:
  display:
    fontFamily: "Overpass, Helvetica Neue, Arial, sans-serif"
    fontSize: "clamp(2.6rem, 6.2vw, 6rem)"
    fontWeight: 800
    lineHeight: 0.98
    letterSpacing: "-0.035em"
  headline:
    fontFamily: "Overpass, Helvetica Neue, Arial, sans-serif"
    fontSize: "clamp(2.2rem, 4.4vw, 3.6rem)"
    fontWeight: 800
    lineHeight: 1
    letterSpacing: "-0.03em"
  subheading:
    fontFamily: "Overpass, Helvetica Neue, Arial, sans-serif"
    fontSize: "1.8rem"
    fontWeight: 800
    letterSpacing: "-0.02em"
  title:
    fontFamily: "Overpass, Helvetica Neue, Arial, sans-serif"
    fontSize: "1.75rem"
    fontWeight: 800
    lineHeight: 1.1
    letterSpacing: "-0.02em"
  body:
    fontFamily: "Overpass, Helvetica Neue, Arial, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.6
  body-long:
    fontFamily: "Overpass, Helvetica Neue, Arial, sans-serif"
    fontSize: "1.1rem"
    fontWeight: 400
    lineHeight: 1.7
  label:
    fontFamily: "Overpass, Helvetica Neue, Arial, sans-serif"
    fontSize: "0.72rem"
    fontWeight: 800
    letterSpacing: "0.06em"
  mono:
    fontFamily: "Overpass Mono, ui-monospace, Menlo, monospace"
    fontSize: "0.85rem"
    fontWeight: 400
    lineHeight: 1.65
rounded:
  chip: "3px"
  signage: "4px"
  interchange: "15px"
  pill: "999px"
  roundel: "50%"
spacing:
  gutter: "64px"
  gutter-tablet: "40px"
  gutter-mobile: "20px"
  band: "64px"
  band-mobile: "56px"
  station: "64px"
  section: "96px"
  content-max: "1080px"
  reading-max: "760px"
components:
  departure-board:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.signal-amber}"
    rounded: "{rounded.signage}"
    padding: "14px 20px 14px 22px"
  departure-board-hover:
    backgroundColor: "{colors.blue-ink}"
    textColor: "{colors.paper}"
  signage-band:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    height: "{spacing.band}"
  line-tab:
    backgroundColor: "transparent"
    textColor: "{colors.paper}"
    rounded: "{rounded.pill}"
    padding: "6px 12px 6px 6px"
  line-tab-active:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
  ghost-button:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.signage}"
    padding: "12px 18px"
  ghost-button-hover:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
  type-chip:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    typography: "{typography.label}"
    rounded: "{rounded.chip}"
    padding: "4px 8px 2px"
  tag:
    textColor: "{colors.ink}"
    rounded: "{rounded.chip}"
    padding: "4px 8px 2px"
  station-dot:
    backgroundColor: "{colors.paper}"
    rounded: "{rounded.roundel}"
    size: "30px"
  line-bullet:
    rounded: "{rounded.roundel}"
    size: "24px"
  code-board:
    backgroundColor: "{colors.ink}"
    typography: "{typography.mono}"
    rounded: "{rounded.signage}"
---

# Design System: Manas' Planefolio

## Overview

**Creative North Star: "The Transit Line Map"**

The flight path is a route line. The HTML layer of the site (start screen, the Work / About / Projects / Blog pages, the in-flight HUD and the arrival card) is drawn as a metro map: a white field, ink type, thick single-colour lines, white station dots ringed in ink, and white signage bands ruled off in ink. Actions are drawn, not filled: white with an ink outline, amber on hover. Each page is one line with its own colour; every role, project and post is a station on that line, and the current role is an interchange.

Density is that of good wayfinding: heavy, tightly tracked Overpass headings, generous vertical spacing between stations (64px), and a clear left rail that the eye can ride down. Colour is categorical, not decorative: a line colour tells you which page you are on and nothing else. Everything is flat. There is no glass, no backdrop blur and no gradient on any HTML surface; depth comes from ink against paper.

The 3D flight follows the same map: a sky gradient (`toneMapped={false}`) that walks the page lines in order, saturated overhead and pale at the horizon so the route reads: `#5d9cf5` → `#d6e7fd` (Work blue), `#ffc72c` → `#fff0c2` (About amber), `#ef5a76` → `#fde0e6` (Projects red), `#7a7a7a` → `#e6e6e6` (Blog ink); the flight path drawn as a flat Line Blue route; in-world titles in ink Overpass ExtraBold and subtitles in Ink 2 Overpass Regular (TTF files in `public/fonts/`); white clouds; billboards framed in ink like station signs. In-world text and billboards fade out with the scene when the flight ends. The plane model keeps its own colours.

**Key Characteristics:**

- White paper field, ink (#111111) type, one colour per line.
- Thick rails (12px) with white, ink-ringed station dots (30px, 7px ring).
- White signage bands (64px) with a 2px ink rule carry navigation; actions are ink-outlined on paper.
- Square signage corners (4px); round forms only for roundels, dots, interchanges and line tabs.
- Overpass at 600 to 800 everywhere; Overpass Mono only for code.
- One load moment: an amber train runs the route line once, then parks.

## Colors

A wayfinding palette: neutral ink on paper, three saturated line colours, and amber reserved as the signal.

### Primary

- **Line Blue** (`line-blue`): the Work line, the start-screen route line, the 72px page roundels, focus outlines (3px, 3px offset) and the text caret. Fill only; never body text on paper.
- **Blue Ink** (`blue-ink`): the text-safe tone of Line Blue (white on it is 6.59:1). Rich-text links, the Work line's `--line-text`, the Work `--line-fill` behind small white letters (line bullets), the M brand mark, and the M brand mark.

### Secondary

- **Line Red** (`line-red`): the Projects line. Rail, bullet and heading underline on `#projects`; also the warning callout border.

### Tertiary

- **Signal Amber** (`signal-amber`): the About line, and the system's one signal colour: departure-board labels, code labels and strings on ink, hover fill for station dots and TOC stops, text selection, `<mark>`, the blockquote rule, the "available" dot and the load-moment train.

### Neutral

- **Paper** (`paper`): the field behind every page and the start screen; station dot fill; text on ink.
- **Ink** (`ink`): all type, station rings, signage bands, chips, code boards, table headers, the Blog line, and 2px to 4px structural rules.
- **Ink 2** (`ink-2`): secondary copy (taglines, descriptions, meta, bullet text, captions).
- **Rule** (`rule`): 1px hairlines between highlights and table rows.
- **Wash Blue** (`wash-blue`): the Work "Impact" panel and the default (note) callout.
- **Wash Grey** (`wash-grey`): image placeholders and inline code.

### Named Rules

**The One Line Per Page Rule.** A page's colour comes only from its line, set by `data-line` on the page shell: `--line` (rails and large fills), `--line-fill` (optional deeper fill behind small letters, falling back to `--line`), `--on-line` (text on the fill) and `--line-text` (text-safe tone on paper). Work is blue, About amber, Projects red, Blog ink. Components read these variables; they never hardcode a line colour.

**The Amber Never On Paper Rule.** Amber is a fill or text on ink, never text on paper. Where About's line needs text, `--line-text` falls back to ink.

## Typography

**Display Font:** Overpass, self-hosted variable 100 to 900 (with Helvetica Neue, Arial, sans-serif)
**Body Font:** Overpass
**Label/Mono Font:** Overpass Mono 400 (with ui-monospace, Menlo, monospace), code only

**Character:** One signage family, set heavy. Overpass carries the highway-sign lineage the map needs; weight does all the hierarchy work, with 800 for every heading and 600 to 700 for UI labels.

### Hierarchy

- **Display** (800, clamp(2.6rem, 6.2vw, 6rem), 0.98): the start-screen headline only.
- **Headline** (800, clamp(2.2rem, 4.4vw, 3.6rem), 1): the station sign at the top of each page, beside its 72px line roundel. Blog post titles use a smaller clamp(2rem, 4vw, 3rem).
- **Subheading** (800, 1.8rem, 1.5rem under 768px): page sections, always under a 4px ink rule.
- **Title** (800, 1.75rem, 1.1): a station's name (employer as h3, project, post). Work stint roles are h4 at 1.3rem; highlight titles are h5 at 1.25rem.
- **Body** (400, 1rem, 1.6, max 68ch): descriptions and points in Ink 2. Long-form posts use Body Long (1.1rem, 1.7, 68ch) in Ink.
- **Label** (800, 0.72rem, 0.06em, uppercase): type chips only (role kind, project type, "Current").
- **Mono** (400, 0.85rem, 1.65): code blocks, code labels and inline code (0.86em to 0.88em).

### Named Rules

**The Underline Emphasis Rule.** Emphasis in headings is `<em>` set upright with a heavy underline in the line colour (0.14em to 0.16em thick, ink skip off). Italic is never used for emphasis.

**The Tabular Numbers Rule.** Periods, dates, stats and table cells set `font-variant-numeric: tabular-nums`.

## Layout

Pages are a fixed full-screen shell: a 64px signage band (56px under 768px), then a scroll area with 64px top padding and a side gutter of 64px (40px under 1024px, 20px under 768px). Content is centred at 1080px max; reading columns (blog post, timeline body) cap at 760px.

Every list is a rail (Work, Projects, Blog, and About's two stations, bio then contact, on the amber line): items stack in a single column with 64px between stations (48px on mobile), offset 72px from the left (40px on mobile) to clear the rail. Work stations split into a 168px period column and the body; project and post stations split 5fr / 6fr image and body; both collapse to one column under 768px. Sections start 96px down (72px on mobile).

The start screen stacks the band, a left-aligned hero (max 1080px) and the route line across the lower third. Under 768px the route turns vertical and stations stack down the left with 44px minimum touch height. At 1240px and wider, a blog post gets a sticky 240px contents rail beside the 760px column.

## Elevation & Depth

The map is flat. Depth comes from ink against paper, the weight of rules (1px hairline, 2px structural, 4px section, 8px legend) and solid ink bands. Shadows appear only as rings: a zero-blur spread that outlines a mark against whatever sits behind it.

### Shadow Vocabulary

- **Paper halo** (`box-shadow: 0 0 0 2px #ffffff`): separates a line bullet from the ink band or tab behind it.
- **Ink ring** (`box-shadow: 0 0 0 2px #111111` / `3px`): outlines amber marks (the train, the "available" dot) so they read on any field.
- **Sky lift** (`border: 2px solid ink; box-shadow: 0 20px 48px rgba(17, 17, 17, 0.16)`): the arrival card only, the one HTML surface floating over the 3D sky.

### Named Rules

**The Flat Map Rule.** No backdrop-filter, no blur, no glass, no gradients on HTML surfaces. Soft shadow is allowed only where paper floats over the 3D canvas.

## Shapes

Rectangles are signage: 4px corners on buttons, boards, images, callouts and tables; 3px on chips, tags and inline code. Round forms belong to the map itself: 50% roundels (line bullets, page roundels, brand mark, station dots), interchange pills (a station dot stretched to 64px tall with a 15px radius, or 44px wide with a 14px radius on the route), and the 999px header line tabs that wrap a bullet.

Route geometry runs at 90° and 45° only: horizontal and vertical rails joined by a straight 45° jog with square caps.

### Named Rules

**The Station Grammar Rule.** A listed item is a station: a 30px paper dot with a 7px ink ring (24px and 6px on mobile) on a 12px rail in the page's line colour. The current or featured item is an interchange pill. Smaller lists (blog contents) scale the same grammar down: a 4px ink rail with 16px dots.

## Components

### Buttons

Solid, square-cornered, heavy-weighted; every button changes fill on hover in 0.2s on the ease-out curve.

- **Shape:** gently squared (4px).
- **Departure board (primary):** paper with a 2.5px ink outline, an ink 1.15rem / 800 label, an Ink 2 0.8rem note line beneath and an authored arrow at the right. Hover fills amber and nudges the arrow 3px. Project and post CTAs and the arrival card's "Let's talk" reuse it (outline, ink label, Ink 2 sub line, amber hover). Ghost buttons, the skip button, the scroll hint and the close square are 2px ink outlines on paper.
- **Ghost:** paper with a 2px ink border, 0.95rem / 700; hover inverts to ink.
- **Signage button:** ink, paper text (Skip to end in flight); hover goes amber with ink text. On the band itself it inverts: paper fill, hover amber.
- **Icon square:** 36px to 40px, 2px border in the band's text colour, inverts on hover (close, external link).
- **Focus:** a 3px Line Blue outline at 3px offset, everywhere.

### Chips

- **Type chip:** ink fill, paper uppercase label (0.72rem / 800 / 0.06em), 3px corners.
- **Tag:** transparent with a 1.5px ink border, 0.78rem / 600, 3px corners.

### Cards / Containers

There are no cards. Content sits as stations on a rail. Contained blocks are:

- **Impact panel:** Wash Blue, 4px corners, 12px 14px padding, a line-text uppercase label.
- **Stat strip:** values between 2px ink rules top and bottom, 1.6rem / 800 tabular.
- **Line legend:** grid columns (min 220px) each topped by an 8px bar in the line colour.
- **Station meta row:** on project stations the title and its type chip share one row (chip right-aligned, wrapping under the title on narrow screens); nothing sits above the title.
- **Image frame:** 4px corners on Wash Grey, 16:10 (projects) or 4:5 (portrait); hover scales the image 1.03 over 0.6s. A badge sits flush bottom-left in ink.

### Navigation

- **Signage band:** paper, 64px tall, gutter-padded, closed by a 2px ink rule. Brand roundel ("M" on Blue Ink, 32px) and name on the left; line tabs centre (the active tab gets a 2px ink pill outline); close square on the right. The arrival card's header uses the same paper band with an ink rule.
- **Line tabs:** 999px pills holding a 24px bullet (filled with `--line-fill` or the line colour, its initial in 0.78rem / 800, 2px paper halo) and the page name in 0.9rem / 600. Hover #2b2b2b; active inverts to paper with 800 weight. Under 768px inactive tabs collapse to their bullet alone (name kept for screen readers).
- **Start-screen links:** paper text on the band; hover underlines in amber at 2px.

### Route Line (signature)

The start screen's map: a 12px Line Blue rail from a "Takeoff" interchange terminus, a 45° jog, then five evenly spaced stops (Work, About, Projects, Blog, and a Contact interchange terminus). Each stop is a 28px paper dot with a 6px ink ring, a 1.35rem / 800 name and a 0.85rem Ink 2 sub line. Hover or focus fills the dot amber and scales it 1.15; the name underlines in blue. On load, a 40px amber train outlined in ink runs the line once (1.6s, 0.4s delay) and fades at the terminus.

### Code Board (signature)

Code blocks are ink departure boards: 4px corners, a top bar with the language in amber mono and a copy button (1.5px light border, inverts on hover), then the block in Overpass Mono. Syntax colours stay on-world: keywords blue, strings amber, numbers pink-red, titles white 700, comments grey italic.

### Callouts

Service notices: 2px border plus matching wash, 4px corners, an 18px authored icon column. Note uses Line Blue on Wash Blue; tip a deep amber on pale amber; warning Line Red on pale red.

### Icons

Authored inline SVG arrows with a 2px `currentColor` stroke in every call to action: up-right, right and left (14px, shared in one icon module), and a 16px down arrow on the departure board. No icon font and no unicode arrows.

### Separators

Inline separators are drawn 6px round dots in `currentColor` (10px side margin, vertically centred), never a typed middle dot.

## Do's and Don'ts

### Do:

- **Do** read line colour through `--line`, `--on-line` and `--line-text` from `data-line`; add a new page by adding a `[data-line]` block, never by hardcoding.
- **Do** draw every list as stations on a 12px rail with 30px ink-ringed dots, and mark the current item as an interchange pill.
- **Do** draw navigation and actions as ink outlines on paper; reserve solid ink for small type chips and code boards.
- **Do** set headings in Overpass 800 with negative tracking (-0.02em to -0.035em), and emphasise with an upright underline in the line colour.
- **Do** keep rectangles at 4px (3px for chips) and route geometry at 45° and 90°.
- **Do** animate hovers at 0.2s on `cubic-bezier(0.16, 1, 0.3, 1)` and keep the amber train as the single load moment; honour `prefers-reduced-motion`.

### Don't:

- **Don't** use glass, backdrop blur or gradients on any HTML surface.
- **Don't** set amber text on paper; amber text lives on ink.
- **Don't** use italic for emphasis.
- **Don't** add soft shadows to anything sitting on paper; the sky lift belongs to the arrival card over the canvas alone.
- **Don't** round rectangles beyond 4px or draw route lines at angles other than 45° and 90°.
- **Don't** use arrow glyphs or icon fonts; use the authored SVG arrows.
- **Don't** put small white letters on Line Blue; use Blue Ink (`--line-fill`) behind them.
