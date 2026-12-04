# Shivam Gupta — portfolio

A static personal portfolio built with React, TypeScript, Vite, TanStack Router, and Tailwind CSS. Content comes from `data.md`. The site is prepared for Vercel and does not include a backend.

## Local setup

Requirements:

- Node.js `^20.19.0` or `>=22.12.0`
- pnpm

```bash
pnpm install
cp .env.example .env
pnpm dev
```

The dev server prints a local URL, usually `http://localhost:5173`.

## Theme

The header has a theme control with Light, Dark, and System. System follows the device appearance. The choice is stored in this browser only (`portfolio-theme`) and is applied before the page paints.

## Scripts

| Command | What it does |
| --- | --- |
| `pnpm dev` | Start the Vite dev server. The TanStack Router plugin generates `src/routeTree.gen.ts`. |
| `pnpm build` | Production build into `dist`, then TypeScript project check. |
| `pnpm preview` | Serve the production build locally. |
| `pnpm typecheck` | Type-check. Run `pnpm dev` or `pnpm build` once first so `src/routeTree.gen.ts` exists. |
| `pnpm lint` | Run oxlint. |

`src/routeTree.gen.ts` is generated. Do not edit it by hand.

## Environment variables

Copy `.env.example` to `.env`. Both files list:

| Variable | Purpose |
| --- | --- |
| `VITE_GOOGLE_FORM_URL` | Public Google Form responder URL. This is the link the contact button opens. |
| `VITE_GOOGLE_FORM_EMBED_URL` | Reserved. This version does not embed the form. |

Restart `pnpm dev` after changing `.env`.

`.env` is gitignored. Do not commit Google account credentials, OAuth tokens, form edit URLs, or response-sheet URLs.

### Missing form URL

- In local development, the about-page contact section shows a disabled button and a TODO telling you to set `VITE_GOOGLE_FORM_URL`.
- In a production build, that TODO is omitted. Visitors still get the email address.

The URL must be `https`. Paths containing `/edit`, and Google Sheets URLs, are rejected so a private edit or sheet link is not published by mistake.

## Google Form

Create a form with these fields:

1. Name — required, short answer
2. Email — required, short answer with email validation
3. Company / organization — optional, short answer
4. Reason for reaching out — required dropdown: Job opportunity, Freelance / consulting, Collaboration, Technical discussion, Other
5. Message — required, paragraph
6. How did you find this portfolio? — optional, dropdown or short answer

In the form settings, link responses to a Google Sheet. The site does not store submissions.

Copy the public responder URL. It looks like `https://docs.google.com/forms/d/e/.../viewform`. Put that value in `VITE_GOOGLE_FORM_URL`. Do not use the URL that ends in `/edit`.

The contact control opens that URL in a new tab. It does not pretend to submit from the portfolio itself.

## Vercel

`vercel.json` rewrites unknown paths to `index.html`, so a direct load or refresh of `/projects` and `/about` still opens the app.

1. Push the project to a Git host and import it in Vercel.
2. Framework preset: Vite.
3. Install command: `pnpm install` (Vercel selects pnpm from `pnpm-lock.yaml`).
4. Build command: `pnpm build`.
5. Output directory: `dist`.
6. Set `VITE_GOOGLE_FORM_URL` in the project environment, then redeploy.

Do not add a canonical URL, `robots.txt`, or sitemap until the production domain is known. This repo does not invent one.

There is no custom server.

## Content boundaries

`data.md` is the factual source. Rendered copy lives in `src/content` so it can change without rewriting components.

These items are intentionally absent from the site:

- Growth Jockey dates and resume titles. The confirmed joining date (August 2026) conflicts with the resume (January 2024 – July 2024, then July 2024 – Present). Gurugram is part of that same resume block and is also omitted.
- Rising Star 2024, because the award year conflicts with the unconfirmed timeline.
- The VOS / Intellsys go-live account, until year, client permission, issue counts, and wording are confirmed.
- Internal or unapproved names that `data.md` says to keep private.
- The phone number.
- Live demo, source, or case-study links that were not supplied.

Ampere, Sleepyhug, and client-project counts are labeled as historical resume figures.
