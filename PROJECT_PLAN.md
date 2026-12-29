# Project plan

## Project intent

Build a premium travel services experience with an editorial point of view and a personal service tone. The site covers destinations, Hajj and Umrah inquiries, Asian tours, visa assistance, flight requests and trip planning. The final name, domain, and logo remain configurable until supplied.

## Ten phases

| Phase | Responsibility | Depends on |
| --- | --- | --- |
| 01 — Foundation and creative direction | Establish Next.js, TypeScript, Tailwind, architecture, tokens, accessibility and media/motion conventions. This phase. | — |
| 02 — VIP navigation and cinematic header | Implement the transparent-to-scrolled global header, accessible responsive menu, distinct destination previews and safe route placeholders. **Implemented.** | Phase 01; final brand inputs remain configurable |
| 03 — Cinematic home introduction | Build the home hero and first reveal. The complete editorial home composition was added alongside Phase 05. **Home complete.** | Phases 01–02; local optimized hero asset |
| 04 — Destination discovery | Add editorial destination index, region filters, curated cards and original responsive image treatment. **Implemented.** | Phases 01–03; local destination assets |
| 05 — Destination storytelling | Create reusable destination routes with local editorial detail, highlights, and related places. **Implemented.** | Phase 04; destination content model and local assets |
| 06 — Journey and package detail | Build curated itinerary/package pages, inclusion summaries and inquiry entry points. Journeys page now provides inspiration routes; detailed package content remains. No booking/payment logic in this project phase. | Phases 02, 04–05; approved package content |
| 07 — Journal and editorial stories | Journal discovery page and destination-linked editorial notes are in place; full article routes, author/date metadata and social preview metadata remain. | Phases 01–02; editorial content and media |
| 08 — Motion and interaction polish | Shared reduced-motion-aware editorial reveals and route transitions are in place; a full motion and interaction review remains. | Phases 03–07; motion review |
| 09 — Responsive, accessibility and performance pass | Review mobile-specific compositions, keyboard behavior, contrast, metadata, image budgets and Core Web Vitals. | Phases 02–08; content complete |
| 10 — Release readiness | Run route/content audit, browser checks, final visual QA, production build and deployment handoff. | Phases 01–09; launch inputs |

## Phase 01 boundaries

Phase 01 established foundations. Phase 02 added global navigation. Phase 03 added the home opening and full editorial composition. Phase 04 added destination discovery. Phase 05 added destination details. The service-led site now includes Hajj and Umrah inquiries, Asian tours, UAE/Saudi Arabia/Qatar/China/Japan country service pages, visa and flight requests, and a central mail-app booking inquiry. Live inventory, payment, confirmed ticketing and server-side inquiry delivery remain outside the current implementation.

## Implementation dependencies

- App Router routes live under `src/app` and share the root layout and metadata defaults.
- Shared UI and media primitives live under `src/components`; route-specific sections belong under `src/features`.
- Site identity and design tokens are centralized under `src/config` and `src/app/globals.css`.
- GSAP/ScrollTrigger, Framer Motion and Lenis have separate responsibilities. Lenis is opt-in and is not mounted globally in Phase 01.
- Destination and package content must be approved before route work. Media files must have recorded source and license information before publication.
- Three.js and React Three Fiber are deferred until an approved experience has a clear need for 3D.
