# chrisbastidas-portfolio

Next.js (App Router) portfolio, "Signal" theme (dark, violet/lime accents).

## Structure

- `app/layout.js` — root layout: fonts, global CSS, Nav + Footer wrapper
- `app/page.js` — home
- `app/about/page.js` — bio, skills grid, experience timeline
- `app/work/page.js` — project cards (edit the `projects` array at the top)
- `app/globals.css` — all styling, colors as CSS variables at the top
- `components/Nav.js` — client component (mobile menu + active link)
- `components/Footer.js` — social links

## Run locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Editing content

- Projects: edit the `projects` array in `app/work/page.js` (and the three cards in `app/page.js`).
- Experience: edit the timeline items in `app/about/page.js`.
- Skills: edit the tag lists in `app/about/page.js`.
- Colors/fonts: `app/globals.css`, `:root` block at the top (`--violet`, `--lime`, `--bg`).

## Deploying

Push to GitHub, then import the repo in Vercel — it auto-detects Next.js from `package.json`, no config needed.
