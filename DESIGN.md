---
name: Manas' Planefolio
description: A scroll-driven flight through a daylight sky, with boarding-pass clarity on every page.
colors:
  sky-blue: "#0d75f8"
  mid-sky: "#5d93ec"
  dusk-lavender: "#abaadd"
  cloud-white: "#ffffff"
  deep-altitude: "rgba(13, 50, 140, 0.25)"
  slate-ink: "#5d6b8a"
  signal-green: "#22c55e"
  glass-fill: "rgba(255, 255, 255, 0.14)"
  glass-edge: "rgba(255, 255, 255, 0.35)"
typography:
  display:
    fontFamily: "DM Serif Display, serif"
    fontSize: "clamp(2.6rem, 6.4vw, 5.4rem)"
    fontWeight: 400
    lineHeight: 1.02
    letterSpacing: "-0.03em"
  headline:
    fontFamily: "DM Serif Display, serif"
    fontSize: "3rem"
    fontWeight: 400
    letterSpacing: "-0.02em"
  title:
    fontFamily: "DM Serif Display, serif"
    fontSize: "1.6rem"
    fontWeight: 400
  body:
    fontFamily: "Inter, sans-serif"
    fontSize: "0.95rem"
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: "Inter, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 600
    letterSpacing: "0.15rem"
  mono:
    fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace"
    fontSize: "0.88em"
    fontWeight: 400
rounded:
  chip: "6px"
  cta: "16px"
  card: "28px"
  pill: "999px"
spacing:
  xs: "8px"
  sm: "14px"
  md: "20px"
  lg: "28px"
  xl: "48px"
  xxl: "72px"
components:
  button-primary:
    backgroundColor: "{colors.cloud-white}"
    textColor: "{colors.sky-blue}"
    rounded: "{rounded.pill}"
    padding: "0.85rem 1.6rem"
  button-primary-hover:
    backgroundColor: "{colors.sky-blue}"
    textColor: "{colors.cloud-white}"
  button-ghost:
    backgroundColor: "{colors.glass-fill}"
    textColor: "{colors.cloud-white}"
    rounded: "{rounded.pill}"
    padding: "0.85rem 1.6rem"
  button-ghost-hover:
    backgroundColor: "{colors.cloud-white}"
    textColor: "{colors.sky-blue}"
  card-glass:
    backgroundColor: "{colors.glass-fill}"
    textColor: "{colors.cloud-white}"
    rounded: "{rounded.card}"
    padding: "28px 28px 32px"
  chip-tag:
    backgroundColor: "{colors.glass-fill}"
    textColor: "{colors.cloud-white}"
    rounded: "{rounded.pill}"
    padding: "0.3rem 0.8rem"
  cta-ticket:
    backgroundColor: "{colors.cloud-white}"
    textColor: "{colors.slate-ink}"
    rounded: "{rounded.cta}"
    padding: "14px 18px"
  cta-ticket-hover:
    backgroundColor: "{colors.sky-blue}"
    textColor: "{colors.cloud-white}"
---

# Design System: Manas' Planefolio

## Overview

**Creative North Star: "The Boarding Pass"**

Every page reads like a flight ticket held up against a daylight sky: crisp uppercase labels, rounded pill chips, and solid white "tickets" (buttons and CTAs) set on top of a blue-to-lavender gradient. The sky is the constant backdrop, shared by the 3D flight, the intro, and every hash page, so leaving the flight for a page never feels like leaving the world.

Content sits on frosted-glass cards that let the sky show through. Type is a two-voice pairing: an editorial serif for names and headlines, a quiet sans for everything you read or scan. White on blue does almost all of the work; color beyond the sky is rare and functional.

**Key Characteristics:**

- One sky gradient everywhere (`#0d75f8` → `#5d93ec` → `#abaadd`), aligned with the 3D scene's start colors.
- White is the ink: text, outlines, and solid "ticket" buttons are all cloud-white.
- Frosted-glass cards with large, soft corners.
- Pills for every small interactive or label element.
- Hover inverts: white becomes sky blue, sky becomes white.

## Colors

A monochrome sky palette: blue gradient for atmosphere, white for everything legible, one green for status.

### Primary

- **Sky Blue** (`sky-blue`): top of the gradient, and the hover/active fill for buttons and CTAs. Also the text color on white primary buttons.

### Secondary

- **Mid Sky** (`mid-sky`) and **Dusk Lavender** (`dusk-lavender`): the middle and bottom of the page and intro gradient. Atmosphere only, never used for text or controls.

### Tertiary

- **Signal Green** (`signal-green`): the pulsing "Available for projects" dot. Status only.

### Neutral

- **Cloud White** (`cloud-white`): all text on the sky, primary button fill, CTA ticket fill. Secondary text uses white at reduced opacity (0.75–0.88).
- **Glass Fill / Glass Edge** (`glass-fill`, `glass-edge`): card and chip backgrounds and 1px borders.
- **Deep Altitude** (`deep-altitude`): the navy tint used in every shadow and in image badges (at 0.45).
- **Slate Ink** (`slate-ink`): small secondary text inside white CTA tickets.

### Named Rules

**The Sky Match Rule.** Intro and page gradients must stay identical to the 3D scene's starting sky (`#0d75f8` → `#abaadd`). Change one, change all three.

**The White Ink Rule.** On the sky, text is white (full or reduced opacity). Colored text appears only on white surfaces.

## Typography

**Display Font:** DM Serif Display (with serif)
**Body Font:** Inter (with sans-serif)
**Label/Mono Font:** Inter uppercase for labels; the system monospace stack (`mono`) only for code in Docs and blog posts (inline code and code blocks).

**Character:** A warm editorial serif names things (people, projects, roles); a neutral grotesk explains them. The serif is always regular weight (400) with tight tracking.

### Hierarchy

- **Display** (400, `clamp(2.6rem, 6.4vw, 5.4rem)`, 1.02): intro hero headline only.
- **Headline** (400, 3rem, 2rem on mobile): page headings; section subheadings at 2rem / 1.5rem.
- **Title** (400, 1.6rem): project card, timeline and docs section titles (1.3rem on mobile).
- **Body** (400, 0.95rem, 1.5): card descriptions and paragraphs; lead paragraphs at 1.5rem; intro subtitle capped at 460px wide.
- **Label** (600, 0.75rem, 0.15rem tracking, uppercase): eyebrows and card meta labels, at 0.75 white opacity.

### Named Rules

**The Ticket Label Rule.** Every section and card opens with a small uppercase tracked label above the serif title, like a boarding-pass field name above its value.

## Layout

Pages are a fixed full-screen sheet below a 68px header, scrolling internally with 56px / 72px / 80px padding (top / sides / bottom). Content is centered and capped by purpose: intro text at 640px, docs and timeline at 760–960px, project and about grids at 1080px, the widest grid at 1280px. Grids use `auto-fit` with `minmax(220px, 1fr)` and 20–24px gaps. Every page ends with a centered CTA row (primary "Take the flight" plus a ghost button to the next page).

A single breakpoint at 768px collapses grids to one column, shrinks headings, and tightens card padding to 20–24px.

## Elevation & Depth

Layered and atmospheric. Depth comes from frosted glass (backdrop blur plus translucent white) and soft navy-tinted shadows that read as altitude, not as material weight. Shadows are always tinted `rgba(13, 50, 140, …)`, never black.

### Shadow Vocabulary

- **Glass lift** (`0 24px 48px rgba(13, 50, 140, 0.25)` + `inset 0 1px 0 rgba(255, 255, 255, 0.4)`): every glass card; the inset line is the frosted top edge.
- **Button rest** (`0 10px 24px rgba(13, 50, 140, 0.25)`): white primary button.
- **Button hover** (`0 16px 32px rgba(13, 117, 248, 0.4)`): primary button lifted 2px, glow in sky blue.

### Named Rules

**The Navy Shadow Rule.** No neutral-black shadows. Depth is always tinted toward deep altitude navy.

## Shapes

Soft and generous. Containers use large 28px corners; CTA tickets use 16px; every small element (buttons, chips, badges, nav toggles) is a full pill (999px). Status dots and avatars are circles. Borders are 1px translucent white, never solid color.

## Components

### Buttons

Solid white tickets over the sky; they invert on hover.

- **Shape:** full pill (999px).
- **Primary:** cloud white fill, sky blue Inter 600 at 0.9rem, padding 0.85rem × 1.6rem, navy rest shadow.
- **Hover:** fill flips to sky blue, text to white, lifts 2px with a blue glow; an inline arrow icon nudges 3px. Transitions are 0.25s ease.
- **Ghost:** translucent white fill (0.12), 1px white (0.6) border, 6px backdrop blur, white text; hover turns it solid white with sky-blue text.

### Chips

- **Style:** glass fill, 1px glass edge, white Inter 0.75rem, pill shape, padding 0.3rem × 0.8rem. Used for tech tags; non-interactive.
- **Badge variant:** deep-navy translucent (0.45) fill with blur, overlaid on images (URL, availability).

### Cards / Containers

- **Corner Style:** 28px.
- **Background:** glass fill with `blur(18px) saturate(140%)`.
- **Shadow Strategy:** Glass lift (see Elevation).
- **Border:** 1px glass edge.
- **Internal Padding:** 28–36px desktop, 20–24px mobile.

### Navigation

Intro nav: brand mark "M" plus "MANAS LAUD", then plain white text links at 0.82rem with an underline that grows from the right on hover (0.3s). On mobile it becomes a menu toggle opening a stacked list. Pages have a fixed 68px header with a close action; Escape also closes.

### CTA Ticket (signature)

A white 16px-rounded block with two lines: a bold main label with ↗ and a small slate subline (the destination, e.g. `github.com/manaslaud`). On hover the whole ticket turns sky blue with white text. Used for outbound links (LinkedIn, GitHub, project sites).

### Flight Progress (signature)

A 2px translucent white rail fixed to the right edge, filled to the plane's smoothed progress. It replaces the hidden native scrollbar during flight.

### Rich Text (blog posts)

The reading surface for Sanity posts: one glass card, body capped at 68ch, 1.05rem Inter at 1.7 line height.

- **Headings:** h2 and h3 in DM Serif (1.75rem, 1.32rem) with more space above than below; h4 is Inter 600.
- **Quote:** DM Serif at 1.32rem with a large translucent opening quote mark. No side bar.
- **Highlight:** solid white with sky-blue text, the same inversion as hover states. Text selection uses it too.
- **Links:** white with a translucent underline (3px offset) that turns solid on hover; external links carry a small arrow icon.
- **Code block:** a deep-altitude navy panel (16px corners) with a header bar holding the filename or language and a pill Copy button. Syntax colours are sky and lavender tints only, with comments at reduced opacity.
- **Callout:** full 1px border, translucent fill, and a leading line icon (note, tip, warning). Warning uses a stronger border and a navy fill. Never a one-sided bar.
- **Table:** rounded bordered frame, uppercase tracked header row, hairline row dividers, tabular numerals; scrolls sideways inside its frame on narrow screens.
- **Contents:** sticky left column beside the post at 1240px and wider; a bordered block above the post below that.

## Do's and Don'ts

### Do:

- **Do** keep every page on the shared sky gradient (`#0d75f8` → `#5d93ec` → `#abaadd`).
- **Do** open cards and sections with an uppercase tracked label (0.75rem, 600, 0.15rem) above a DM Serif title.
- **Do** use pills (999px) for every button, chip, and badge, and 28px for containers.
- **Do** tint shadows navy (`rgba(13, 50, 140, …)`).
- **Do** invert on hover: white to sky blue and sky to white, at 0.25s ease.

### Don't:

- **Don't** set colored text directly on the sky; text on the gradient is white.
- **Don't** use bold DM Serif; the serif stays at weight 400.
- **Don't** use black or gray shadows, or solid colored borders.
- **Don't** add new accent colors; green is reserved for the availability status.
- **Don't** ship interactive elements without a visible focus state. The current CSS defines no `:focus-visible` styles, which is a known gap and not a pattern to copy.
