# chrisbastidas-portfolio

Next.js (App Router) portfolio, "Signal" theme (dark, violet/lime accents).
Positioned as: Full-Stack Developer, AI Automations Engineer & Marketing Product Specialist.

## Structure

- `app/layout.js` — root layout: fonts, global CSS, ContactProvider wrapping Nav + Footer
- `app/icon.svg` — favicon (Next.js App Router auto-serves this, no extra config needed)
- `app/page.js` — home: hero, skills strip, 3 flagship platforms, "Get in touch" opens the contact modal
- `app/about/page.js` — bio, skills grid, real experience timeline (nav label: "Job Experience")
- `app/work/page.js` — full project list, grouped into 4 categories (nav label: "Projects")
- `app/globals.css` — all styling, colors as CSS variables at the top, plus modal + hover animation styles
- `components/Nav.js` — client component (mobile menu + active link)
- `components/Footer.js` — social links (GitHub, LinkedIn, WhatsApp, Email)
- `components/ContactContext.js` — React context holding the contact modal's open/close state
- `components/ContactModal.js` — the popup itself: WhatsApp, LinkedIn, GitHub, Email options
- `components/ContactButton.js` — button that opens the modal (used by the home hero CTA)

## Favicon

`app/icon.svg` is a small geometric mark (three bars, lime/violet on a dark rounded square) matching the site's theme. Next.js picks this up automatically as the favicon — no `<link>` tag needed. Safari has weaker SVG-favicon support than Chrome/Firefox/Edge; if you want a bitmap fallback later, feed this SVG into a tool like realfavicongenerator.net to generate `favicon.ico` / PNG sizes and drop them in `app/` alongside it.

## Contact modal

Clicking "Get in touch" on the home page opens a popup with four ways to reach out:
WhatsApp (`wa.me/35679510389`), LinkedIn, GitHub, and Email. Closes on Escape, backdrop click, or the × button.

To add the same button elsewhere, import `ContactButton` from `components/ContactButton` and use it like:

```jsx
import ContactButton from '../components/ContactButton';
<ContactButton className="btn btn-primary">Get in touch</ContactButton>
```

## Run locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Editing content

- Projects: edit the `categories` array in `app/work/page.js` (and the three cards in `app/page.js`).
- Experience: edit the timeline items in `app/about/page.js`.
- Skills: edit the tag lists in `app/about/page.js`.
- Contact options: edit the `options` array in `components/ContactModal.js`.
- Colors/fonts: `app/globals.css`, `:root` block at the top (`--violet`, `--lime`, `--bg`).

## Deploying

Push to GitHub, then import the repo in Vercel — it auto-detects Next.js from `package.json`, no config needed.
