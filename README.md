# Nexigen

The Nexigen website (**nexigen.tech**): supply chain and regulatory risk intelligence for biopharma, in the Aripa
Connect theme. "Explore Nexigen" on the main Aripa site (aripaconnect.com, repo `aripa-connect`) opens it.

Built with [Astro](https://astro.build) and Tailwind CSS. The output is a static site.

## Branches

- `dev` (the default branch): all work is pushed here first. It is also where a Nexigen dashboard goes, so it can be
  tested locally next to the landing page. There is no dashboard yet.
- `main`: the landing page only, merged from `dev` by the repo owner.

The code works with or without a dashboard. Without its files (`public/nexigen/dashboard/`), nothing on the page links to
it (`src/data/dashboard.js`). Nexigen's login page is left out for now.

## Run it

```sh
npm install
npm run dev       # http://localhost:4321
npm run build     # static site in dist/
npm run preview   # serve dist/ locally
```

## What's where

| Path | What it is |
|---|---|
| `src/pages/index.astro` | The Nexigen page (the site's home page), with its role tabs and question cards |
| `src/data/nexigen.js` | All of the page's text, word for word from Nexigen's original landing page |
| `src/styles/nexigen.css` | Nexigen-only styles (`nx-*`); shared ones are in `pages.css` and `global.css` |
| `src/data/nav.js` | The navbar's words: its links and Products list, from Nexigen's original navbar (the bar itself, `src/components/Nav.astro`, is the same on all six product sites) |
| `src/data/site.js` | The main Aripa site's address. The footer and chatbot link back to it |
| `src/data/platforms.js` | Where each of the six platforms links to from this site |
| `src/data/dashboard.js` | Whether a dashboard is present (`public/nexigen/dashboard/`, `dev` only) |
| `src/pages/thank-you.astro` | Where the contact form lands once an inquiry is sent |

The footer, contact form, chatbot and theme come from the main Aripa site. When they change there, copy the change
here too. The navbar and favicon are Nexigen's own (logo and mark in `public/brand`, `public/favicon.*`,
`public/apple-touch-icon.png`). Every "Request a demo" on the page lands on its Contact section with Nexigen picked.

## A dashboard, later

Put the dashboard's **built** files in `public/nexigen/dashboard/` on `dev` (not on `main`). It is then served at
`/nexigen/dashboard/`: `astro.config.mjs` makes the dev server answer that folder address, and `vercel.json` /
`public/_headers` cache its assets and keep it out of search. Anything the page shows for it (a Login button, for
example) should check `hasDashboard` from `src/data/dashboard.js`. If it calls an API, add the forwarding rule in
`vercel.json` and the matching dev proxy in `astro.config.mjs`.

## Settings

Copy `.env.example` to `.env` locally, or set these in Vercel for production:

- `PUBLIC_FORM_ENDPOINT`: where the contact form sends inquiries. Use the same value as the main Aripa site.
- `SITE_URL` (optional): the live domain. Defaults to `https://nexigen.tech`.

## Deploy (Vercel)

Import this repo as a Vercel project (framework: Astro, root directory: the repo root). Then, under the project's Git
settings, set the **production branch to `main`**: Vercel picks the repo's default branch at import, and that is `dev`.
