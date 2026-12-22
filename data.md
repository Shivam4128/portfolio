> **Note for the `feature/layout-variant` branch:** this branch is a variant of the site for Sriman Kumar Swarnkar. Personal details, experience, skills, education, and the first six projects come from his resume (`sriman-resume-new.pdf`), not from this file. The remaining projects were kept from the original site at the owner's request. The rest of this file describes the original owner and is kept for reference only.

# Portfolio content data

This file is the content source of truth for the portfolio website. Build the site from this data rather than inventing copy, dates, metrics, project details, or links.

## 1. Personal profile

- **Name:** Shivam Gupta
- **Public title:** Software Engineer
- **Location:** India
- **Email:** [shivam4128@gmail.com](mailto:shivam4128@gmail.com)
- **LinkedIn:** https://www.linkedin.com/in/shivam-gupta-9a6a762a8/
- **GitHub:** https://github.com/Shivam4128
- **LeetCode:** https://leetcode.com/u/shivam4128/
- **Phone:** +91-8810289942 (optional; do not display unless explicitly enabled in the site config)

### Short introduction

I am a software engineer focused on building useful, scalable web applications and thoughtful frontend experiences. My work spans React and TypeScript applications, reusable frontend architecture, data-heavy business workflows, dashboards, integrations, and application observability.

### About

I enjoy solving product and engineering problems where usability, maintainability, and business outcomes intersect. I have worked on customer-facing and internal business applications, sales enablement workflows, configurable UI systems, data-driven dashboards, and operational tooling.

My engineering interests include:
- Frontend architecture and reusable component systems
- React and TypeScript application development
- TanStack Router and TanStack Query
- Configuration-driven application experiences
- Data-intensive interfaces and performance
- API integration and backend collaboration
- Observability, diagnostics, and reliability

Do not describe the user as an engineering manager, architect, or team lead unless separately confirmed. It is fine to describe specific mentoring or coordination work listed below.

## 2. Experience and date verification

### Update, 22 December 2026 — site now follows the December 2026 resume

The owner asked for the site to be enriched from the December 2026 resume. `src/content/experience.ts` therefore publishes that resume's timeline (Associate Software Engineer, January 2024 – July 2024; Software Developer 1, July 2024 – Present; Gurugram), its figures, Rising Star 2024, and CGPA 7.32/10. The earlier "August 2026" note below is kept for the record; if it is the correct one, change `experience.ts`.

Project entries for the Intellsys platform (reporting engine, analytics engine, data pipeline, storefront builder) describe the system in general terms and keep the owner's own contribution in a separate `contribution` field. Demos are miniatures with made-up data. No internal codenames, client names, URLs, or schemas.

### Important date conflict — do not silently resolve

The user has most recently confirmed **August 2026** as the joining date. The uploaded resume, however, lists Growth Jockey experience beginning in **January 2024**, with:
- Associate Software Engineer: January 2024 – July 2024
- Software Developer 1: July 2024 – Present

These timelines conflict. Keep experience dates editable and mark them as **NEEDS CONFIRMATION** in code/content until the user resolves the discrepancy. Do not publish contradictory dates. Do not infer a new employer or an employment gap.

### Growth Jockey — role history from uploaded resume (verify before publishing)

The resume records the following role history:
- Associate Software Engineer — January 2024 to July 2024
- Software Developer 1 — July 2024 to Present
- Location: Gurugram, Haryana

The current public title supplied by the user is **Software Engineer**. Use that as the portfolio headline/title. Do not automatically replace the resume's historical titles with the public title.

### Ampere — sales enablement platform

The resume describes work on a suite of applications supporting sales operations for Ampere.

**Products and capabilities**
- Goal App for salesmen: lead creation and management, test-ride scheduling, booking management, and sales tracking.
- CC Panel: administrative interface for centralized control and monitoring.
- Dealer Panel: showroom-facing operational interface.
- Performance modules: statistics, dashboards, and visualizations for sales and operational performance.
- Lead integration: consolidation of leads from multiple sources.

**Impact figures from the uploaded resume (historical; reconfirm before publishing)**
- 650+ active salesmen using the Goal App, out of 900 total.
- 100+ active users of the CC Panel.
- 300+ active showrooms using the Dealer Panel.
- 2.5 lakh+ integrated leads.
- 70,000+ bookings.
- 60,000+ test rides.
- 12,000+ sales.
- Enquiry page averaging approximately 500 visits per day.

Use the figures as resume-reported historical metrics, not guaranteed current/live metrics. Do not add percentages, conversion rates, revenue, performance improvements, or causal claims that are not supplied.

### Other work recorded in the uploaded resume

#### Sleepyhug website
- Worked with Liquid template language to implement dynamic components and pages.
- Collaborated in a two-member team.
- Resolved 100+ tickets across bug fixes, feature development, and module integration.

#### Slack automated ticketing
- Built a Slack shortcut using Slack APIs and Remix.
- Enabled ticket creation and management for the technology team.

#### Client landing pages
- Developed and optimized UI components for 3+ client projects.
- Focused on reusable, maintainable frontend implementation and performance.

#### Raw Website — media planning tool
- Collaborated with the data science team on an interactive media-planning and client-onboarding tool.
- Used Remix to build responsive interfaces with dynamic forms and data tables.
- Integrated REST APIs for data processing and visualization.

## 3. Additional projects and engineering case studies

The following projects are based on prior project discussions. Treat them as portfolio case-study candidates, not as a claim that every item is a separately shipped public product. Keep client names, internal architecture, URLs, screenshots, and confidential implementation details out of the public site unless approved.

### Config-driven frontend platform (Neptune / Vesta)

**Problem space**
A product had multiple workspace-specific pages with substantial structural overlap. Maintaining many similar route implementations created duplication and made it harder to evolve experiences consistently.

**Engineering direction**
- Move toward a configuration-driven page experience.
- Use a dynamic `pageId` route for pages whose structures are sufficiently similar.
- Build reusable engines around component registration, data resolution, actions, panels, and page experiences.
- Separate business logic, data transformation, and rendering responsibilities.

**Architecture principle**
The user's preferred separation is:

`Controller → Transformer → Builder → Wrapper`

- **Controller:** API calls, TanStack Query integration, mutations, loading/error/refetch state, business state, and orchestration.
- **Transformer:** data shaping and transformation.
- **Builder:** UI rendering and presentation.
- **Wrapper:** connects controller output to the builder.

Keep this as a high-level architectural case study. Do not expose private repository names, internal identifiers, proprietary schemas, customer configuration, or unapproved implementation details.

### Blue Store CRM / business workflow applications

Prior discussions describe work in business applications supporting sales and customer workflows, including:
- Lead and enquiry management
- Calls, walk-ins, and RFQs
- Store/showroom operations
- Event containers and dispositions
- Role-based access and workspace-specific configuration
- Dashboards and operational views

Present this as a business-workflow application area unless the user supplies a specific public project name, exact ownership, and approved screenshots.

### Frontend performance and data-loading architecture

**Problem space**
As a React application grew, route loaders accumulated substantial business-data fetching. Data was cached and reused through custom hooks and React Context, but the growing loader workload contributed to expensive navigation/initial loading.

**Areas explored**
- CSR data-loading patterns
- TanStack Router loaders and route lifecycle
- TanStack Query cache reuse and query ownership
- Separating route-critical data from deferred or feature-specific data
- Reducing duplicated fetching and coordinating shared business data
- Frontend instrumentation to understand navigation and loading costs

Describe this as an engineering investigation/architecture improvement effort. Do not claim a measured performance improvement unless the user provides verified before/after metrics.

### Frontend observability

Prior discussions describe an observability initiative using OpenTelemetry and OpenObserve.

**Areas**
- API error analysis, including 4xx/5xx trends and service breakdowns.
- Latency analysis using percentiles such as P50, P95, and P99.
- Slow API identification and service-level views.
- Frontend route lifecycle instrumentation for navigation, `beforeLoad`, and loader timing.
- Correlating router events into a navigation trace.

Use only as much technical detail as appropriate for a public portfolio. Do not expose internal service names, stream names, hostnames, customer data, trace IDs, or production incident details.

### Data pipeline and dataset platform

Prior discussions describe work and exploration around:
- Data ingestion and pipeline execution
- Dataset management and orchestration
- SQL and PostgreSQL-backed data workflows
- Failure handling and reliability
- Data consistency and operational visibility
- Worker utilization and ingestion efficiency

The user has also described a business goal of improving failure prevention, ingestion reliability, and worker utilization. Phrase these as goals or areas of work unless completed outcomes and metrics are confirmed.

### VOS / Intellsys go-live support and delivery coordination

A prior account of a July go-live described:
- A leadership decision to proceed while parts of the system were not fully tested and after a recent product migration.
- Independent testing of Dulux and Ameron workspaces.
- Identification of approximately 1,000 issues across the broader ecosystem.
- Direct ownership of Ottopilot customer-journey issues and an agent view needed for go-live.
- Coordination across 4 developers (including 2 direct reports), 3 project managers, 2 designers, and analysts/virtual assistants.
- Approximately 500 issues resolved, with remaining non-critical items deferred.
- The client was onboarded without a critical customer journey being blocked.

Use cautious attribution: distinguish the user's direct ownership from the broader team's work. Do not imply that the user personally fixed all 500 issues. Confirm the year, client permission, issue counts, and wording before publishing. Do not reveal confidential customer details.

## 4. Education

- **Institution:** National Institute of Technology Delhi
- **Degree:** Bachelor of Technology
- **Discipline:** Electrical and Electronics Engineering
- **Dates:** August 2020 – May 2024
- **CGPA:** 7.43/10
- **Location:** Delhi, India

## 5. Awards and mentoring

- **Rising Star 2024**, Growth Jockey (as stated in uploaded resume).
- Mentored 3 developers through onboarding for the Ampere project.

## 6. Skills

Treat this as a starting list, not a claim of equal expertise in every technology. Organize skills into readable groups and allow easy editing.

### Languages and web fundamentals
- JavaScript
- TypeScript
- C++
- SQL
- HTML
- CSS

### Frontend
- React
- Remix
- TanStack Router
- TanStack Query
- Tailwind CSS
- Mantine
- Liquid
- Three.js
- React Three Fiber
- Framer Motion
- React Spring

### Backend and data
- Node.js
- Express.js
- REST APIs
- PostgreSQL
- MySQL
- MongoDB

### Tools and workflow
- Git
- GitHub
- Postman
- DBeaver
- AWS S3
- Storybook

### Engineering foundations
- Object-oriented programming
- Data structures and algorithms
- Database management systems
- Operating systems
- System design
- Frontend architecture

### Current learning and exploration
- OpenTelemetry
- OpenObserve
- Java
- Spring Boot

Present the last group as current learning/exploration, not as equivalent professional experience.

## 7. Suggested portfolio positioning

### Primary positioning
Software Engineer building scalable web applications, reusable frontend systems, and data-driven product experiences.

### Suggested one-line headline
Building thoughtful web experiences and scalable frontend systems.

### Suggested supporting line
I work across React, TypeScript, application architecture, and data-heavy workflows — turning complex product requirements into maintainable software.

### Recommended project order
1. Ampere — strongest resume-backed business scale and product usage metrics.
2. Config-driven frontend platform — strongest architecture and engineering-depth story.
3. Blue Store CRM / business workflow applications.
4. Frontend performance and data-loading architecture.
5. Frontend observability.
6. Data pipeline and dataset platform.
7. Earlier projects: Sleepyhug, Slack ticketing, Raw Website, and client landing pages.

Do not make every project equally prominent. Feature 3–4 strong case studies on the homepage and place the rest in an archive or experience section.

## 8. Contact form data model

The website should use a Google Form as the temporary contact/inquiry backend. Suggested form fields:

1. Name — required, short answer
2. Email — required, short answer with email validation
3. Company / organization — optional, short answer
4. Reason for reaching out — required, dropdown:
   - Job opportunity
   - Freelance / consulting
   - Collaboration
   - Technical discussion
   - Other
5. Message — required, paragraph
6. How did you find this portfolio? — optional, dropdown or short answer

The Google Form should write responses to its linked Google Sheet. The website must not collect or store submissions itself.

Configuration placeholder:
- `VITE_GOOGLE_FORM_URL`: public responder URL for the Google Form.
- Optional `VITE_GOOGLE_FORM_EMBED_URL`: Google Forms embed URL if using an iframe.

Never commit private Google account credentials, edit URLs, response-sheet URLs, API keys, or OAuth tokens to the frontend repository. Only use the public responder/embed URL.

## 9. Content and privacy rules

- Do not invent project names, employers, dates, metrics, links, testimonials, certifications, or outcomes.
- Clearly distinguish shipped work, ongoing work, exploration, and proposed architecture.
- Do not publish proprietary customer information, internal URLs, screenshots, database schemas, identifiers, incident logs, or confidential architecture.
- Keep all content in this file or structured data files so it can be updated without rewriting components.
- Mark unresolved claims as TODOs in the implementation rather than displaying TODO text publicly.
