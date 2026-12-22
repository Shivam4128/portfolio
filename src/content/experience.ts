/**
 * Source: the December 2026 resume (sde_resume_fr.pdf / sde_resume_online.pdf), which the
 * site owner asked to be used. It settles the earlier date conflict recorded in data.md:
 * Associate Software Engineer, January 2024 – July 2024, then Software Developer 1 from July 2024.
 *
 * Every figure below is quoted from that resume. Do not round up, combine, or derive new ones.
 * Two highlights (pipeline console, storefront) come from commit history instead and carry no figures.
 * The phone number on the resume is deliberately not used anywhere on the site.
 *
 * Still withheld: the VOS go-live account in data.md (client permission and counts unconfirmed).
 */

export type ExperienceArea = "architecture" | "product" | "data" | "reliability" | "ownership";

export const experienceAreas: Array<{
    id: ExperienceArea;
    label: string;
}> = [
    { id: "architecture", label: "Frontend architecture" },
    { id: "product", label: "Product workflows" },
    { id: "data", label: "Data and performance" },
    { id: "reliability", label: "Observability and delivery" },
    { id: "ownership", label: "Ownership" },
];

export type ExperienceHighlight = {
    id: string;
    area: ExperienceArea;
    title: string;
    description: string;
    technologies: Array<string>;
    /** Project on /projects that shows this work, if there is one. */
    projectId?: string;
};

export type ExperienceRole = {
    id: string;
    title: string;
    employer: string;
    location: string;
    period: string;
    isCurrent: boolean;
    highlights: Array<ExperienceHighlight>;
};

export const experienceRoles: Array<ExperienceRole> = [
    {
        id: "software-developer-1",
        title: "Software Developer 1",
        employer: "Growth Jockey",
        location: "Gurugram, Haryana",
        period: "July 2024 – Present",
        isCurrent: true,
        highlights: [
            {
                id: "rendering-engine",
                projectId: "config-driven-frontend-platform",
                area: "architecture",
                title: "Config-driven React rendering engine",
                description:
                    "Architected a config-driven rendering engine powering 50+ pages across 10+ product modules, built on 100+ reusable components documented in Storybook, so new pages are developed through configuration.",
                technologies: ["React", "TypeScript", "TanStack Router", "TanStack Query", "Storybook"],
            },
            {
                id: "widget-dashboards",
                projectId: "reporting-engine",
                area: "architecture",
                title: "Widget-based dashboards",
                description:
                    "Engineered a configurable dashboard of 30+ reusable React widgets for business metrics and operational data, with data-dense views and virtualized tables for large datasets.",
                technologies: ["React", "TypeScript"],
            },
            {
                id: "analytics-platform",
                projectId: "analytics-engine",
                area: "product",
                title: "Analytics platform and access control",
                description:
                    "Built a configuration-driven analytics platform adopted by 8+ enterprise clients, with centralized, policy-driven role-based access control for 1,200+ users, and integrated an MCP server for AI-assisted analytics workflows.",
                technologies: ["RBAC", "MCP"],
            },
            {
                id: "business-applications",
                projectId: "ampere",
                area: "product",
                title: "Sales and lead-management applications",
                description:
                    "Translated 50+ PRDs into data-intensive applications for sales, administration, and lead management, supporting 15 lakh+ leads, 1 lakh+ bookings, 2.5 lakh+ test rides, and 1.5 lakh+ sales for 1,000+ active users across 400+ showrooms.",
                technologies: ["React", "Remix", "REST APIs"],
            },
            {
                id: "workflows-forms",
                area: "product",
                title: "Multi-step workflows",
                description:
                    "Developed complex multi-step forms with dynamic validation and conditional workflows for enterprise operational processes across multiple business modules.",
                technologies: ["React", "TypeScript"],
            },
            {
                id: "query-optimization",
                projectId: "postgresql-query-optimization",
                area: "data",
                title: "PostgreSQL query optimization",
                description:
                    "Optimized 100+ PostgreSQL queries using EXPLAIN ANALYZE, indexing, CTEs, and query restructuring, reducing average execution time from 10 seconds to under 200 ms across business-critical APIs and analytics workflows.",
                technologies: ["PostgreSQL", "SQL"],
            },
            {
                id: "pipeline-console",
                projectId: "data-pipeline-and-dataset-platform",
                area: "data",
                title: "Data pipeline admin console",
                description:
                    "Built bulk operations across data clusters and the ability to resume pipelines, spanning the React admin interface and the Spring Boot endpoints behind it.",
                technologies: ["React", "Spring Boot", "PostgreSQL"],
            },
            {
                id: "storefront",
                projectId: "storefront-builder",
                area: "product",
                title: "Custom storefront builder",
                description:
                    "Worked on a capability-based storefront platform, adding store owner and store manager roles with an invite flow on top of the reusable customer authentication.",
                technologies: ["React", "TypeScript", "Node.js"],
            },
            {
                id: "observability",
                projectId: "frontend-observability",
                area: "reliability",
                title: "Frontend and service observability",
                description:
                    "Implemented frontend analytics with PostHog, instrumented 6 backend microservices with OpenTelemetry, and built 20+ OpenObserve dashboards for errors, system health, and P50/P95/P99 latency, reducing debugging time by 50%.",
                technologies: ["PostHog", "OpenTelemetry", "OpenObserve"],
            },
            {
                id: "ci-cd",
                area: "reliability",
                title: "CI/CD pipeline automation",
                description:
                    "Integrated Jenkins-based pipelines to automate build, testing, and deployment across 6+ services, reducing manual deployment effort by 40%.",
                technologies: ["Jenkins"],
            },
            {
                id: "ownership",
                area: "ownership",
                title: "Service ownership and mentoring",
                description:
                    "Owned the primary frontend service and 8 backend services: handled production incidents, conducted code reviews, mentored 10+ engineers, and contributed to 2 database migrations.",
                technologies: [],
            },
            {
                id: "migration-lead",
                area: "ownership",
                title: "Cross-functional migration lead",
                description:
                    "Led a 5-member engineering team, working with the product manager and 2 UI/UX designers, to migrate a critical enterprise project to a new interface.",
                technologies: [],
            },
        ],
    },
    {
        id: "associate-software-engineer",
        title: "Associate Software Engineer",
        employer: "Growth Jockey",
        location: "Gurugram, Haryana",
        period: "January 2024 – July 2024",
        isCurrent: false,
        highlights: [
            {
                id: "otp-authentication",
                projectId: "otp-authentication",
                area: "product",
                title: "Reusable OTP authentication",
                description:
                    "Designed reusable OTP-based authentication using JWT, customer IDs, and REST APIs for OTP generation, verification, and sign-in, enabling customer authentication across 50+ microsites.",
                technologies: ["Node.js", "JWT", "REST APIs"],
            },
            {
                id: "ticketing",
                projectId: "slack-automated-ticketing",
                area: "architecture",
                title: "End-to-end ticketing application",
                description:
                    "Designed backend services using Hexagonal Architecture, developed CRUD REST APIs, and integrated the Slack SDK for notifications and AWS S3 for image storage, enabling ticket management across 50+ workspaces.",
                technologies: ["Node.js", "Slack SDK", "AWS S3", "Hexagonal Architecture"],
            },
        ],
    },
];

/** Headline figures for the home page. Each is a resume figure with the wording it carries there. */
export const impactFigures: Array<{
    id: string;
    value: string;
    label: string;
}> = [
    { id: "pages", value: "50+", label: "Pages on the config-driven rendering engine" },
    { id: "components", value: "100+", label: "Reusable components documented in Storybook" },
    { id: "users", value: "1,200+", label: "Users under policy-driven access control" },
    { id: "queries", value: "100+", label: "PostgreSQL queries optimized" },
];

export const experienceSummary =
    "Two years at Growth Jockey building enterprise web applications: a config-driven rendering engine, data-dense dashboards, access control, and the observability and database work that keeps them fast.";

export const awards: Array<{
    id: string;
    title: string;
    description: string;
}> = [
    {
        id: "rising-star",
        title: "Rising Star 2024",
        description:
            "Awarded at Growth Jockey for pioneering a client onboarding process that reduced average setup time by 40% and improved client satisfaction.",
    },
];

export const mentoring = {
    statement: "Mentored 10+ engineers, alongside code reviews and production ownership of the primary frontend service and 8 backend services.",
};

export const education = {
    institution: "National Institute of Technology Delhi",
    degree: "Bachelor of Technology",
    discipline: "Electrical and Electronics Engineering",
    dates: "August 2020 – May 2024",
    cgpa: "7.32/10",
    location: "Delhi, India",
};
