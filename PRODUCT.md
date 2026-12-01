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

Manas Laud's portfolio as a scroll-driven 3D flight: start on a runway, scroll to fly a plane along a path past in-world project stops, and land on an end card. Work, About, Projects, and Blog are full-screen hash-routed pages over the canvas. Success: a recruiter can quickly understand who Manas is and what he has shipped, and a peer comes away impressed by the build.

## Positioning

Full-stack software engineer first: backend services, data pipelines (indexers, ClickHouse, PostgreSQL), infrastructure (Kubernetes, Docker), and the apps on top of them. The 3D flight is the vehicle for the portfolio, not the pitch; copy does not sell creative or 3D work. (Changed 2026-12-01 from an equal systems/3D split, at the user's request.)

## Operating Context

- Desktop scroll (wheel/trackpad) and mobile touch; the native scrollbar is hidden and a flight progress bar tracks progress.
- Visitors may skip the flight entirely via nav links or the skip button and land on the pages directly.
- Pages are shareable by hash (`#work`, `#about`, `#projects`, `#blog`).

## Capabilities and Constraints

- Vite + React + React Three Fiber, drei, GSAP. Blog posts come from a private Sanity dataset via Vercel functions (`SANITY_TOKEN`, server-only). No router library.
- Content lives in several components (Overlay, Experience, Work, About, Projects; blog posts in Sanity) and must be kept in sync by hand.
- **Must preserve:**
  - Scroll-to-fly is the core experience; pages stay overlays on the canvas.
  - A skip-to-content path: Work, About, and Projects are always reachable without flying.
  - Reduced-motion support: respect `prefers-reduced-motion`. **Open:** not implemented in CSS yet.
  - Factual copy is locked: role dates, metrics, and project claims are not changed without asking.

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
3. Lead with full-stack and systems experience. The flight frames it; it is not the subject.
4. Keep bio copy minimal: a name, a one-line role, two short paragraphs at most.
5. One source of truth per fact; when copy changes, update every place it appears.

## Accessibility & Inclusion

- Honor `prefers-reduced-motion` (required, not yet implemented).
- Skip path to content must stay available for keyboard and motion-sensitive users.
