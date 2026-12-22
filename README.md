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

Light-first "editorial" look: cream paper, near-black ink, an orange accent with blue and yellow card colours, 2px ink borders, pill controls, and dashed blue rules. Dark and System are available from the header control. The choice is stored in this browser only (`portfolio-theme`) and applied before the page paints. Tokens and shared classes (`.frame`, `.pill`, `.rule-dashed`, `.label-mono`, `.band-inverse`) are at the top of `src/styles/index.css`; each area has its own file (`layout.css`, `home.css`, `projects.css`, `about.css`). The accent is a fill: text on it uses `text-accent-ink`, and accent-coloured text on the canvas uses `text-accent-text`. Fonts: Oswald (display, uppercase) and JetBrains Mono (everything else).

## Interactive features

- **Quick navigation.** `⌘K` / `Ctrl K` or `/` opens a command palette: jump to any page or project, copy the email address, open social profiles, or switch theme. Commands are built from `src/content`, so new projects appear automatically.
- **Project filters.** `/projects` filters by type of work and technology, with free-text search. Type and technology live in the URL (`/projects?tech=Remix&group=earlier`) and are validated in `src/lib/projectsSearch.ts`, so a filtered view can be shared. `/projects#<project-id>` opens and scrolls to one project.
- **Expandable case studies.** Each project shows its summary; details expand in place.
- **Hero illustration.** `src/components/illustrations/RequestFlow.tsx` draws one request moving through a backend (client, API, service, Postgres, Redis, traces) as an SVG. Visitors can hover or select a step to read about it; the moving dots stop under reduced motion. It is a generic illustration, and its copy is in `src/content/home.ts`.
- **Project demos.** `src/components/demos/projectDemos.ts` maps a project id to a demo, loaded when that project is opened. Each demo states how real its data is:
  - Ampere: charts of the resume figures in `src/content/ampere.ts`, plus an illustrative Goal App flow with made-up sample leads.
  - Config-driven platform: a working miniature of one route rendering different pages from config.
  - Frontend observability: a latency (P50/P95/P99) and 5xx view on data simulated in the browser.
  - Performance and data loading: a conceptual comparison of two loading shapes. Bar lengths are not measurements.
- **Skills filter.** On `/about`, skills can be filtered by name or category. A skill that appears in a project's `technologies` links to the matching filtered project list.
- **Motion.** Metrics count up and sections fade in on first view, and the header shows reading progress. All of it is disabled under `prefers-reduced-motion`, and screen readers always get the final figures.

## Contact form

Country codes are bundled in `src/content/countryCodes.ts` (generated from `supabase/phone_country_codes.sql`), so the form makes no network request to show them. A submission is stored in Supabase (`VITE_SUPABASE_URL`, `VITE_SUPABASE_PUBLISHABLE_KEY`) and emailed through EmailJS. It counts as delivered if either one reaches you.

## Contact emails (EmailJS)

After a note is saved, the form sends two emails through [EmailJS](https://www.emailjs.com) (free plan: 200 emails a month, so about 100 submissions): one to you with the enquiry, one to the visitor as confirmation. If the four variables below are missing, the form still saves the note and simply skips email.

| Variable | Where to find it |
| --- | --- |
| `VITE_EMAILJS_SERVICE_ID` | EmailJS dashboard → Email Services → Add New Service → Gmail → connect your account. The Service ID is shown on the service. |
| `VITE_EMAILJS_PUBLIC_KEY` | EmailJS dashboard → Account → General → Public Key. Never use the Private Key here. |
| `VITE_EMAILJS_NOTIFY_TEMPLATE_ID` | Email Templates → Create New Template (the email to you). Template ID is under the template's Settings tab. |
| `VITE_EMAILJS_CONFIRM_TEMPLATE_ID` | Email Templates → Create New Template (the confirmation to the visitor). |

Template variables available in both: `{{name}}`, `{{email}}`, `{{contact_number}}`, `{{note}}`, `{{submitted_at}}`, `{{page_url}}`.

- Notify template: **To Email** = your own address, **Reply To** = `{{email}}`, subject e.g. `New portfolio enquiry from {{name}}`.
- Confirm template: **To Email** = `{{email}}`, **Reply To** = your own address, subject e.g. `Thanks for reaching out, {{name}}`.

Set the same four variables in Vercel → Project → Settings → Environment Variables, then redeploy.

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

- (Resolved 2026-12-22) Growth Jockey dates, titles, Gurugram, and Rising Star 2024 are now published as the December 2026 resume states them. See `data.md` section 2.
- The VOS / Intellsys go-live account, until year, client permission, issue counts, and wording are confirmed.
- Internal or unapproved names that `data.md` says to keep private.
- The phone number.
- Live demo, source, or case-study links that were not supplied.

Ampere, Sleepyhug, and client-project counts are labeled as historical resume figures.
