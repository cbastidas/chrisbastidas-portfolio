# chrisbastidas-portfolio

Next.js (App Router) portfolio, "Signal" theme (dark, violet/lime accents).
Positioned as: Full-Stack Developer, AI Automations Engineer & Marketing Product Specialist.

## Structure

- `app/layout.js` — root layout: fonts, global CSS, Nav + Footer wrapper
- `app/page.js` — home: hero, skills strip, 3 flagship platforms
- `app/about/page.js` — bio, skills grid, experience (placeholder pending real timeline)
- `app/work/page.js` — full project list, grouped into 4 categories: Platforms & products, Marketing websites, Automations, Integrations
- `app/globals.css` — all styling, colors as CSS variables at the top
- `components/Nav.js` — client component (mobile menu + active link)
- `components/Footer.js` — social links

## Still pending

The "Experience" section on the About page currently links out to LinkedIn instead of showing a timeline — swap in the real timeline in `app/about/page.js` (replace the `.note-card` block with `.timeline` items, same pattern as before) once the work history is finalized.

## Run locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Editing content

- Projects: edit the `categories` array in `app/work/page.js` (and the three cards in `app/page.js`).
- Skills: edit the tag lists in `app/about/page.js`.
- Colors/fonts: `app/globals.css`, `:root` block at the top (`--violet`, `--lime`, `--bg`).

## Deploying

Push to GitHub, then import the repo in Vercel — it auto-detects Next.js from `package.json`, no config needed.
