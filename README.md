# chrisbastidas-portfolio

Next.js (App Router) portfolio, "Signal" theme (dark, violet/lime accents).
Positioned as: Full-Stack Developer, AI Automations Engineer & Marketing Product Specialist.

## Structure

- `app/layout.js` — root layout: fonts, global CSS, explicit `viewport` export (device-width + safe-area cover), ContactProvider wrapping Nav + Footer
- `app/icon.svg` — favicon
- `app/page.js` — home: hero, skills strip, 3 flagship platforms, "Get in touch" opens the contact modal
- `app/about/page.js` — bio, skills grid, real experience timeline (nav label: "Job Experience")
- `app/work/page.js` — full project list, grouped into 4 categories (nav label: "Projects")
- `app/globals.css` — all styling, colors as CSS variables at the top
- `components/Nav.js`, `components/Footer.js`, `components/ContactContext.js`, `components/ContactModal.js`, `components/ContactButton.js`

## Mobile / iPhone fixes (this update)

Content was touching the edges on iPhone 15 because the site had no explicit viewport config and no `safe-area-inset` handling, so the sticky nav and footer could sit flush against the Dynamic Island / home-indicator areas instead of respecting them. Fixed by:

- Added `export const viewport = { width: 'device-width', initialScale: 1, viewportFit: 'cover' }` in `app/layout.js`.
- `.wrap` now pads with `calc(24px + env(safe-area-inset-left/right))` (32px on screens ≥640px).
- Nav top padding, footer bottom padding, and the contact modal's padding all add `env(safe-area-inset-*)` so they clear the notch/Dynamic Island and home-indicator bar.
- Background glow blobs switched from `position: fixed` to `position: absolute` — `fixed` elements positioned outside the viewport bounds are a known source of extra, invisible horizontal scroll/overflow quirks in mobile Safari.
- Grid `minmax()` values on project/skills cards reduced slightly (300px→260px / 240px→220px) with `min-width:0` added, so cards can't force a wider-than-viewport track on narrow phones.

## Run locally

```bash
npm install
npm run dev
```

Test on an actual phone (or Safari's device simulator / Chrome DevTools device toolbar) to confirm the edges look right — I can't render on a real device from here, so please double check.

## Deploying

Push to GitHub, then import the repo in Vercel — it auto-detects Next.js from `package.json`, no config needed.
