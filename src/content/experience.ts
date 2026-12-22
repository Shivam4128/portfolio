/**
 * Source: Sriman Kumar Swarnkar's resume (sriman-resume-new.pdf).
 * Figures are quoted from that resume, except the CRM user count (2,000+), which the owner updated on
 * 23 December 2026. The help desk highlight is as the owner described it on the same date; it is not on the resume.
 * The phone number on the resume is deliberately not used anywhere on the site.
 */

export type ExperienceArea = "ai" | "backend" | "product" | "frontend" | "delivery";

export const experienceAreas: Array<{
    id: ExperienceArea;
    label: string;
}> = [
    { id: "ai", label: "AI products" },
    { id: "backend", label: "Backend and APIs" },
    { id: "product", label: "Product platforms" },
    { id: "frontend", label: "Frontend" },
    { id: "delivery", label: "Delivery" },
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
        id: "software-development-engineer",
        title: "Software Development Engineer",
        employer: "Growth Jockey",
        location: "Gurugram",
        period: "October 2024 – Present",
        isCurrent: true,
        highlights: [
            {
                id: "mcp-browser-tool",
                projectId: "mcp-page-editor",
                area: "ai",
                title: "MCP-powered browser tool",
                description:
                    "Engineered an MCP-powered browser tool enabling authorized users to update live Dulux Bluestore pages and SEO metadata: select a section, type a natural-language prompt, and the exact location and context reach the AI. Edits apply to one store or all 73+ stores at once, with no developer involvement.",
                technologies: ["MCP", "AI Agents", "Chrome Extension"],
            },
            {
                id: "b2b-crm",
                projectId: "b2b-crm",
                area: "product",
                title: "Multi-tenant B2B CRM",
                description:
                    "Designed and owned a B2B CRM for 2,000+ production users, from functional modeling and module decomposition to the Java and Spring Boot backend. Added journey analytics, call tracking, lifecycle dashboards, and leaderboards, tuned PostgreSQL search and filtering with indexing and caching, and automated recurring tracking workflows, cutting manual effort by 40%.",
                technologies: ["Java", "Spring Boot", "PostgreSQL", "React"],
            },
            {
                id: "rbac",
                projectId: "b2b-crm",
                area: "backend",
                title: "Access control across tenants",
                description:
                    "Implemented RBAC inside the CRM backend with granular, policy-driven permissions enforced at the API layer, controlling access to 5 core modules (customers, journeys, contests, rewards, field operations) for 2,000+ users across tenants.",
                technologies: ["Java", "Spring Boot", "RBAC"],
            },
            {
                id: "help-desk",
                projectId: "help-desk",
                area: "product",
                title: "Help desk and ticketing platform",
                description:
                    "Built a help desk product for the company in which each workspace defines its own review and approval hierarchy, team hierarchy, and settings. It carries tickets from internal review to client-side approval, with role-based access control at each step, and can onboard any number of workspaces.",
                technologies: ["Next.js", "React", "RBAC"],
            },
            {
                id: "config-driven-ui",
                area: "frontend",
                title: "Configuration-driven UI",
                description:
                    "Created a configuration-driven UI with configurable schemas and tenant-specific templates, so new pages, forms, and business workflows for the 2,000+ user CRM ship through configuration.",
                technologies: ["React", "TypeScript", "Remix"],
            },
            {
                id: "storefront-launcher",
                projectId: "storefront-launcher",
                area: "product",
                title: "Configurable storefront launcher",
                description:
                    "Established a configurable storefront launcher linked to the CRM and admin panel, putting 70+ Bluestores into production for enterprise customers including Dulux.",
                technologies: ["React", "TypeScript"],
            },
        ],
    },
    {
        id: "associate-software-development-engineer",
        title: "Associate Software Development Engineer",
        employer: "Growth Jockey",
        location: "Gurugram",
        period: "April 2024 – October 2024",
        isCurrent: false,
        highlights: [
            {
                id: "client-products",
                projectId: "client-products",
                area: "delivery",
                title: "Four client products",
                description:
                    "Delivered 4 client products from first build to production release across healthcare, education, and consumer domains, covering UI work, REST API integrations, unit testing, and impact analysis.",
                technologies: ["React", "REST APIs"],
            },
            {
                id: "agile-collaboration",
                area: "delivery",
                title: "Cross-team delivery",
                description:
                    "Collaborated with product managers, designers, and engineers in Agile sprints across 4 client products to define requirements, stabilize API contracts, resolve defects, and iterate on deployed features.",
                technologies: [],
            },
        ],
    },
];

/** Headline figures shown on the home page. Each is quoted from the resume. */
export const impactFigures: Array<{
    id: string;
    value: string;
    label: string;
}> = [
    { id: "users", value: "2,000+", label: "Production users on the B2B CRM" },
    { id: "effort", value: "40%", label: "Less manual tracking effort after automation" },
    { id: "stores", value: "70+", label: "Bluestores put into production" },
    { id: "products", value: "4", label: "Client products delivered to release" },
];

export const experienceSummary =
    "Two-plus years at Growth Jockey building production Java, Spring Boot, PostgreSQL, and React applications: a multi-tenant CRM, storefronts, and an MCP-powered tool for editing live pages in plain English.";

export const awards: Array<{
    id: string;
    title: string;
    description: string;
}> = [
    {
        id: "rising-star",
        title: "Rising Star 2024",
        description: "Awarded at Growth Jockey for high-impact delivery on client and product work.",
    },
    {
        id: "codevita",
        title: "TCS CodeVita 2024",
        description: "Ranked 141 (Round 1) and 334 (Round 2) among nationwide participants.",
    },
];

export const mentoring = {
    statement: "Mentored 10+ students on academics and software projects, and solved 700+ DSA problems on LeetCode and Codeforces.",
};

export const education = {
    institution: "Indian Institute of Information Technology, Ranchi",
    degree: "Bachelor of Technology (Hons.)",
    discipline: "Computer Science and Engineering",
    dates: "August 2020 – June 2024",
    cgpa: "8.49",
    location: "Ranchi, India",
};
