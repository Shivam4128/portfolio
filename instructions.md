# Cursor instructions — portfolio website

## 1. Objective

Build a polished, responsive personal portfolio website for **Shivam Gupta**, a Software Engineer.

The site will initially be hosted on **Vercel**. Use:
- React
- TypeScript
- Vite
- TanStack Router
- Tailwind CSS (use the current stable version compatible with the project)
- Google Forms as the temporary contact-form submission destination

The portfolio content and factual claims must come from `data.md`. Read that file before implementing any page or writing any copy.

The goal is a high-quality engineering portfolio: credible, clear, fast, accessible, and visually distinctive. Avoid a generic resume template or an over-designed agency landing page.

## 2. First inspect, then implement

Before writing code:
1. Inspect the repository structure and existing package manager/configuration.
2. If the repository already contains an application, preserve its conventions and avoid unnecessary rewrites.
3. If it is empty, scaffold a Vite + React + TypeScript project.
4. Check installed versions and choose compatible TanStack Router, Tailwind, and build tooling versions.
5. Present a concise implementation plan and proposed folder structure before making broad architectural changes.
6. Do not add a backend, database, authentication, CMS, or serverless form handler for this first version.

Use `pnpm` if there is no existing package-manager convention. Respect an existing lockfile if present.

## 3. Technical architecture

### Routing

Use TanStack Router with file-based routing and its Vite plugin where appropriate.

Create a minimal route structure:
- `/` — home / portfolio landing page
- `/projects` — all selected projects and case studies
- `/about` — background, experience, education, skills
- `*` — not-found page

If a dedicated route is unnecessary for a section, use in-page anchors rather than adding routes just for the sake of it.

Requirements:
- Type-safe route definitions.
- Working client-side navigation.
- Correct handling of direct navigation and refresh on Vercel.
- Meaningful page titles and metadata per route.
- No React Router; TanStack Router is the router for this project.

### Suggested folder structure

Adapt this to existing repository conventions, but keep responsibilities clear.

```text
src/
  components/
    layout/
      SiteHeader.tsx
      SiteFooter.tsx
      PageContainer.tsx
    navigation/
      MainNavigation.tsx
    sections/
      HeroSection.tsx
      FeaturedProjectsSection.tsx
      ExperienceSection.tsx
      SkillsSection.tsx
      ContactSection.tsx
    ui/
      Button.tsx
      SectionHeading.tsx
      ProjectCard.tsx
      SocialLinks.tsx
  content/
    portfolio.ts
    projects.ts
    experience.ts
    skills.ts
  routes/
    __root.tsx
    index.tsx
    projects.tsx
    about.tsx
    not-found.tsx
  styles/
    index.css
  lib/
    metadata.ts
    contact.ts
  main.tsx
```

Do not create abstractions that do not provide clear reuse or separation of responsibility.

### Content-driven implementation

- Treat `data.md` as the factual content source.
- Convert the content into typed TypeScript objects under `src/content/`.
- Keep copy, project descriptions, metrics, skill lists, and links out of large JSX components.
- Use explicit types/interfaces; avoid `any`.
- Keep project cards data-driven.
- Make it easy to add, remove, reorder, or feature a project by editing data.
- Use a `featured` property or equivalent to control homepage project selection.
- Keep unverified dates and claims out of the rendered UI. Use TODO comments in source where confirmation is required.
- Do not expose internal project/customer details that `data.md` marks as confidential or not approved for publication.

## 4. Visual direction

Create a premium editorial-tech aesthetic inspired by the clarity of Linear, Vercel, and Raycast, without copying their layouts or branding.

### Design principles
- Strong typography and clear hierarchy.
- Generous whitespace and a deliberate grid.
- Restrained use of color.
- Subtle borders, surface contrast, and small details.
- Motion should be purposeful and restrained.
- The content and case studies should be the focus.

### Suggested palette
- Background: warm off-white or very light neutral.
- Primary text: deep charcoal.
- Secondary text: cool gray.
- Accent: restrained blue or indigo.
- Dark sections may be used sparingly for contrast.

Use CSS variables/design tokens for colors, spacing, radius, shadows, and typography. Ensure good contrast in every theme.

### Layout and responsive behavior
- Mobile-first and fully responsive.
- Use a centered max-width content container.
- Avoid horizontal overflow.
- Header should remain usable on small screens.
- Project cards should adapt cleanly from one column on mobile to a balanced grid on wider screens.
- Contact controls must be easy to use on touch devices.
- Do not use full-screen animation, excessive gradients, cursor-follow effects, or distracting background effects.

### Motion
- Use CSS transitions for simple interactions.
- If adding an animation library, justify the dependency.
- Respect `prefers-reduced-motion`.
- Animations must not delay access to content or navigation.

## 5. Page content and sections

### Home page (`/`)

Recommended order:

1. **Header**
   - Name/wordmark: Shivam Gupta
   - Navigation: Home, Projects, About
   - Primary CTA: Contact

2. **Hero**
   - Name: Shivam Gupta
   - Role: Software Engineer
   - Headline: “Building thoughtful web experiences and scalable frontend systems.”
   - Supporting copy from `data.md`.
   - Primary CTA: View projects
   - Secondary CTA: Get in touch
   - GitHub and LinkedIn links.
   - Do not invent a profile photo. If no photo asset is provided, use a typography-led hero or a tasteful abstract visual.

3. **Selected work**
   - Feature 3–4 projects, ordered according to `data.md`.
   - Prioritize Ampere and the config-driven frontend platform.
   - Each card should communicate context, contribution, technologies (only when supported), and verified impact.
   - Use metrics carefully and label them as historical resume figures where appropriate.
   - Avoid fabricated thumbnails. Use simple designed visual treatments or diagrams only when they accurately represent the project.

4. **Engineering focus**
   - Frontend architecture
   - Data-intensive interfaces
   - Product workflows
   - Performance and observability

5. **Experience snapshot**
   - Show roles only after resolving the date conflict in `data.md`.
   - If dates remain unconfirmed, omit the timeline dates and show only approved role/employer information, or keep the section concise without implying a timeline.

6. **Contact CTA**
   - Invite visitors to get in touch.
   - Link to the contact form section or `/about#contact`.

### Projects page (`/projects`)

- Show all approved project/case-study entries from `data.md`.
- Group projects into Featured Work and Earlier Work if useful.
- Provide clear, readable project descriptions.
- Use tags for technologies only where supported by the source.
- Do not create fake “Live demo”, “Source code”, or “Read case study” links.
- If a project has no public URL, do not render a dead link or placeholder button.
- Case studies should explain problem, approach, contribution, and outcome only when those details are supported.
- Keep internal customer names and sensitive technical details private unless explicitly approved.

### About page (`/about`)

Include:
- A concise personal introduction.
- Engineering interests and approach.
- Approved experience information.
- Education.
- Awards and mentoring.
- Grouped skills.

Do not turn the skills section into a wall of logos. Use readable categories and restrained visual tags.

### Footer

Include:
- Name
- Email link
- LinkedIn
- GitHub
- LeetCode
- Copyright year generated dynamically
- A small “Built with React and TanStack Router” note only if desired

Do not display the phone number by default.

## 6. Google Form contact integration

For the first version, Google Forms is the form backend. The site must not store submissions in local storage, a database, or a custom API.

### Form setup expected from the owner

Create a Google Form with these fields (from `data.md`):
1. Name — required
2. Email — required, email validation
3. Company / organization — optional
4. Reason for reaching out — required dropdown
5. Message — required paragraph
6. How did you find this portfolio? — optional

Configure the Google Form to save responses to a linked Google Sheet.

### Integration approach

Use the public Google Form responder URL or embed URL. Do not use the Google Form edit URL.

Add environment variables:

```env
VITE_GOOGLE_FORM_URL=
VITE_GOOGLE_FORM_EMBED_URL=
```

Create `.env.example` with empty values and ensure `.env` is gitignored.

Implement the contact section using one of these approaches:
- **Preferred simple approach:** an accessible link/button that opens the Google Form in a new tab.
- **Optional embedded approach:** embed the Google Form using an iframe with a descriptive `title`, responsive width, sensible minimum height, and a fallback link to open the form directly.

Do not build a fake native form that appears to submit but does not. Do not claim a submission succeeded unless Google Forms actually receives it. If a native-looking form is implemented, it must either:
- redirect the visitor to the real Google Form, or
- be explicitly presented as an embedded Google Form.

Google Forms may not support a seamless custom-styled submission experience. Prefer reliability and transparency over a brittle workaround.

### Form URL handling

- Read the URL from `import.meta.env`.
- Validate that it is present before rendering the form CTA/embed.
- If it is missing in local development, show a developer-friendly non-production fallback (for example, a disabled CTA with a clear TODO in the UI only in development).
- In production, do not expose a broken link. Keep the contact email link available as a fallback.
- Never place credentials, OAuth tokens, private sheet URLs, or form edit URLs in client-side code.

## 7. SEO, accessibility, and performance

### SEO
- Add a meaningful title and meta description for each route.
- Add Open Graph and Twitter card metadata.
- Use canonical URL only after the production domain is known; do not invent one.
- Add a favicon using a simple original monogram or wordmark if no asset is supplied.
- Add `robots.txt` and a basic sitemap only when the production domain is known.

### Accessibility
- Use semantic HTML landmarks.
- Ensure keyboard navigation and visible focus states.
- Use accessible labels for controls and links.
- Maintain appropriate color contrast.
- Add alt text for meaningful images; decorative images should have empty alt text.
- Ensure mobile navigation is keyboard accessible.
- Do not communicate state through color alone.

### Performance
- Keep dependencies minimal.
- Optimize images and avoid shipping large unused assets.
- Lazy-load below-the-fold media where appropriate.
- Avoid unnecessary client-side state.
- Avoid adding a data-fetching library when this static portfolio does not need one.
- No API calls are required for the portfolio content.

## 8. Vercel deployment

Prepare the project for Vercel:
- Build command should match the package scripts (typically `pnpm build`).
- Output directory should match Vite's output (`dist`).
- Configure Vercel SPA fallback/rewrite for TanStack Router deep links if required by the chosen TanStack Router setup.
- Ensure direct loads of `/projects` and `/about` work after deployment.
- Document required environment variables in README.
- Do not add a custom server unless there is a clear requirement.

Add a README with:
- Local setup
- Development command
- Build command
- Preview command
- Environment variables
- How to create/connect the Google Form
- Vercel deployment steps

## 9. Quality checks

Before considering the implementation complete:
1. Run type checking.
2. Run linting if configured.
3. Run the production build.
4. Fix all errors and important warnings.
5. Test responsive layouts at mobile, tablet, and desktop widths.
6. Test all navigation links and direct route refreshes.
7. Test missing Google Form URL behavior.
8. Verify email and social links.
9. Check keyboard navigation and reduced-motion behavior.
10. Search the rendered content for unresolved TODOs, invented facts, and conflicting dates.

Do not report checks as passed unless they were actually run.

## 10. Implementation workflow

Work in small, reviewable stages:

### Stage 1 — project foundation
- Inspect repository.
- Set up Vite, React, TypeScript, TanStack Router, and Tailwind if needed.
- Establish design tokens and global styles.
- Confirm the app builds.

### Stage 2 — content model and layout
- Convert `data.md` into typed content data.
- Implement header, footer, page container, navigation, and reusable UI primitives.
- Confirm responsive behavior.

### Stage 3 — pages
- Implement home, projects, about, and not-found routes.
- Add SEO metadata.
- Ensure all copy is supported by `data.md`.

### Stage 4 — Google Form contact
- Add environment variable handling.
- Implement external-link or iframe integration.
- Document how the owner supplies the responder/embed URL.

### Stage 5 — validation and deployment readiness
- Run checks.
- Verify Vercel routing and environment variable behavior.
- Update README with deployment instructions.

Do not make a single giant implementation pass. At the end of each stage, summarize files changed, decisions made, and checks run, then continue to the next stage unless a material architectural decision needs the user's input.

## 11. Non-goals for version one

Do not implement:
- Backend or database
- Authentication or admin dashboard
- Custom CMS
- Blog engine
- Analytics or visitor tracking
- Complex page transitions
- Custom form submission API
- AI chatbot
- Fake project demos or fabricated screenshots

Keep the first release focused on a fast, polished, credible portfolio that can be deployed to Vercel and updated easily.
