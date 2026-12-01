# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Multipurpose personal portfolio. Primary audiences:

- **Recruiters and hiring managers** checking experience, impact, and fit, then reaching out (LinkedIn is the main contact path).
- **Engineers and peers** exploring the flight as a piece of craft and reading the source on GitHub.

Freelance/project clients are a secondary audience ("Available for projects" badge).

## Product Purpose

Manas Laud's portfolio as a scroll-driven 3D flight: start on a runway, scroll to fly a plane along a path past in-world project stops, and land on an end card. Work, About, Projects, and Docs are full-screen hash-routed pages over the canvas. Success: a recruiter can quickly understand who Manas is and what he has shipped, and a peer comes away impressed by the build.

## Positioning

Full-stack, both sides with equal weight: systems depth (blockchain infrastructure, indexers, data pipelines, ClickHouse, Kubernetes) and front-end / 3D craft. The flight itself is the proof of the craft half; Work and Projects carry the systems half.

## Operating Context

- Desktop scroll (wheel/trackpad) and mobile touch; the native scrollbar is hidden and a flight progress bar tracks progress.
- Visitors may skip the flight entirely via nav links or the skip button and land on the pages directly.
- Pages are shareable by hash (`#work`, `#about`, `#projects`, `#docs`).

## Capabilities and Constraints

- Vite + React + React Three Fiber, drei, GSAP. No CMS, router library, or env config.
- Content lives in several components (Overlay, Experience, Work, About, Projects, Docs) and must be kept in sync by hand.
- **Must preserve:**
  - Scroll-to-fly is the core experience; pages stay overlays on the canvas.
  - A skip-to-content path: Work, About, and Projects are always reachable without flying.
  - Reduced-motion support: respect `prefers-reduced-motion`. **Open:** not implemented in CSS yet.
  - Factual copy is locked: role dates, metrics, and project claims are not changed without asking.
- **Open:** the hero headline ("Building immersive experiences for the web") leans creative-front-end only and does not yet reflect the full-stack positioning above.

## Brand Commitments

- Site title: **Manas' Planefolio**. Brand mark "M" / "MANAS LAUD".
- Voice: first person, plain, technical, concrete numbers over adjectives.

## Evidence on Hand

- Work history and metrics in `src/components/Work.jsx` (Luganodes: Ethereum indexer, company website, internal dashboard, staking reliability).
- Project list in `src/components/Projects.jsx`; images in `public/images/`.
- Portrait `public/images/about.jpg`; skills in `src/components/About.jsx`.
- No testimonials, client logos, or press. Do not fabricate them.
- Some in-scene images (e.g. `gravitas.jpg`, `lasertag.jpg`) may be missing.

## Product Principles

1. The flight is the signature. Never let it block access to the content.
2. Show, don't claim: real metrics and shipped work over adjectives.
3. Equal weight to systems and craft. Neither half is decoration for the other.
4. One source of truth per fact; when copy changes, update every place it appears.

## Accessibility & Inclusion

- Honor `prefers-reduced-motion` (required, not yet implemented).
- Skip path to content must stay available for keyboard and motion-sensitive users.
