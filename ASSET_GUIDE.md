# Asset guide

## Principles

Use authentic, high-resolution, properly licensed photography and video. Prefer a small set of coherent, place-specific images over generic stock. Phase 02 adds three distinct local generated menu previews under `public/media/menu/`; Phase 03 adds an original generated home hero under `public/media/hero/`; Phase 04 adds six distinct destination images under `public/media/destinations/`; the service-led update adds pilgrimage, Asia, visa and flight imagery under `public/media/services/`. See each folder's `asset-notes.md` for provenance and prompts.

## Directory layout

```text
public/media/
  hero/
  destinations/
    italy/
    greece/
    maldives/
    japan/
    tanzania/
  services/
  hotels/
  experiences/
  editorial/
```

Keep source/licensing notes alongside the collection in `credits.md` or a structured asset manifest. Store originals outside the production bundle when large; publish optimized derivatives only.

## Selection and licensing

- Preferred sources: Unsplash, Pexels, properly licensed stock libraries, or commissioned/original work.
- Record creator, original URL, license/terms, download date and any attribution requirement for every selected asset.
- Confirm that the license covers commercial website use, editing/cropping, and the intended territory. Keep proof of purchase for paid media.
- Do not use watermarked files, scraped brand photography, low-resolution previews, or an asset when its rights are unclear.
- Do not repeat one destination image across unrelated places or imply that a photograph depicts a property when it does not.

## Image delivery

- Prefer local WebP or AVIF derivatives for photography; retain a high-quality source master outside the web bundle.
- Supply suitable dimensions for the largest rendered use and responsive `sizes` through Next Image. Avoid oversized originals in `public`.
- Use descriptive filenames such as `japan-kyoto-temple-dawn-01.webp`; avoid camera-roll names.
- Provide specific alt text for meaningful images. Use empty alt only for purely decorative imagery.
- Reserve aspect ratio before loading. Use a subtle forest fallback on failure; do not expose broken-image icons.
- Lazy-load below-the-fold images. Preload only the actual above-the-fold LCP image after it is selected.

## Video delivery

- Use a short, silent, loopable MP4 (H.264) with WebM where useful; provide a still poster image and a static fallback.
- Keep the hero source adaptive and lightweight. Do not add large video files during foundation work.
- Autoplay only muted, inline, and when appropriate. Provide controls for meaningful video and respect reduced-motion preferences; do not force autoplay on mobile.
- Include captions for speech and avoid encoding essential information only in video.

## Components

`ResponsiveImage` uses Next Image with responsive sizing and a designed error fallback. `ResponsiveVideo` provides a responsive frame and a clear failure state. Give frames an aspect-ratio class from the consuming layout and provide descriptive alt text or accessible video controls as appropriate.
