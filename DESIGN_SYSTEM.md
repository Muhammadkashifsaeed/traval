# Design system

## Creative direction

Luxury editorial: cinematic imagery, calm composition, generous negative space, a confident serif display face and a quiet sans-serif information layer. The interface should feel considered and human, with movement used to reveal content rather than decorate it. Reference sites inform pacing and restraint; no layout or identity is copied.

## Color tokens

| Token | Value | Use |
| --- | --- | --- |
| Ink | `#111714` | Primary dark surface and text on light surfaces |
| Warm ivory | `#F5F1E8` | Main light surface and text on dark surfaces |
| Champagne | `#B69A68` | Small editorial accent, focus and selected details |
| Forest | `#34453B` | Secondary dark green, image fallback and quiet surfaces |
| White | `#FFFFFF` | Image/content surfaces when a pure white field is needed |

Use champagne sparingly. Do not use gold gradients, random accent colors or glass effects as a default. Check contrast for each text/background pairing before shipping.

## Typography

- Display: Cormorant Garamond, medium 500, with Georgia as a local fallback. Use for hero and editorial headings.
- Body/UI: Manrope variable, with Arial as a fallback. Use for navigation, body copy, labels and controls.
- Editorial headings use tight tracking and a compact line height; body copy stays comfortably readable around 1.55–1.75 line height.
- Eyebrows and metadata use small uppercase text with expanded tracking. Do not use this treatment for paragraphs.
- Font files are bundled locally through Fontsource, avoiding runtime third-party font requests.

## Layout and spacing

- Content widths: narrow `48rem`, standard `76rem`, wide `88rem`.
- Spacing scale: `0.5, 0.75, 1, 1.5, 2, 3, 4, 6, 8rem`; use the closest step and keep large section gaps intentional.
- Images should be given an explicit aspect ratio and object position. Avoid arbitrarily cropping faces, architecture or important landscape features.
- Borders are thin and low contrast. Corners are restrained; use generous square-edged editorial frames as the default.
- Tailwind defaults are used for responsive breakpoints: 640, 768, 1024 and 1280px. Treat them as layout change points, not device labels.

## Responsive behavior

- Desktop may use broad image and text compositions with breathing room.
- Tablet should reduce columns and preserve headline scale without squeezing copy.
- Mobile uses a deliberate single-column hierarchy, smaller header metadata, clear tap targets and shorter motion. Never depend on hover to reveal meaning.
- Respect safe viewport height (`svh`) and allow content to grow beyond the viewport.

## Controls and interaction

- Primary action: champagne fill with ink text. Quiet action: transparent with a fine ivory rule.
- Controls need visible keyboard focus, descriptive names and comfortable touch targets (minimum 44px high where practical).
- Hover changes are subtle color or opacity shifts. Avoid magnetic movement unless later approved and tested for touch/reduced-motion users.
- Use semantic links for navigation and buttons for actions.

## Motion

| Token | Duration | Use |
| --- | --- | --- |
| Quick | 200ms | Small control feedback |
| Standard | 450ms | UI transitions |
| Reveal | 800ms | Editorial entrance and image reveal |
| Cinematic | 1200ms | Rare, deliberate scene transition |

Use a restrained ease-out curve, short travel distances and opacity changes. Framer Motion handles route changes and viewport reveals; GSAP/ScrollTrigger owns coordinated scenes and the navigation menu. Lenis is opt-in and, when used with GSAP, shares the GSAP ticker and removes listeners on cleanup. Avoid animating the same property from multiple libraries. Under `prefers-reduced-motion`, remove nonessential movement, keep page changes near-instant and do not initialize Lenis.

## Navigation

The header begins transparent for future hero media and changes to an ivory surface with ink text after scrolling. The full-screen menu uses the ink surface and editorial serif link scale. Image preview selection is available by pointer, keyboard focus and explicit touch buttons; the menu never depends on hover alone. Keep this shell stable across routes and let destination-specific navigation grow only when its corresponding phase is approved.

## Home opening

Use one edge-to-edge, locally optimized image with deliberate dark overlays to keep the heading legible. Place large serif copy over calm negative space and limit the first view to one primary and one quiet route action. The initial reveal is a single GSAP timeline: slow image settle followed by short staggered copy movement. Skip the timeline for reduced-motion users; do not add carousel or scroll-linked effects in the home opening phase.

## Destination discovery

Set the destination introduction on ink/forest with ivory typography, then move into a warm ivory editorial index. Cards use place-specific photography with consistent crop ratios and region labels. Region filters stay visible and keyboard/touch operable; use subtle layout transitions and remove their movement under reduced-motion preferences. Destination cards open their corresponding destination story pages, which offer a route to the journey inquiry.

## Complete home composition

After the cinematic opening, use a clear rhythm: one editorial point of view, a short selection of places, a concise explanation of the planning approach, and one final conversation CTA. Keep claims grounded in the service offered; do not invent reviews, awards, client counts, or hotel partnerships. Use the destination image again only where it represents the same place, and let the detail route provide the deeper story.

## Editorial routes and footer

Experiences, Asian tours, pilgrimage, country-specific travel support for the UAE, Saudi Arabia, Qatar, China and Japan, visa assistance, flights, journey inspiration, the brand story, journal discovery and contact each use content specific to their purpose while keeping the shared ivory, forest and ink palette. The global footer appears on every route and repeats destination, pilgrimage, tour, visa, flight and inquiry links. Route changes use a short fade; editorial reveals use short opacity and vertical movement, run once, and honor reduced-motion preferences. Service cards stay useful without hover. Booking inquiries open in the visitor's email app; replace the configured placeholder address and add live travel providers before launch.
