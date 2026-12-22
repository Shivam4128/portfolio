/**
 * Copy for the home page. Every statement and figure here restates something in
 * experience.ts, portfolio.ts, skills.ts, or architecture.ts. Do not add new claims.
 */

export const heroContent = {
    metaRole: "Software Development Engineer — Growth Jockey",
    metaLocation: "Gurugram, India",
    firstName: "Sriman Kumar",
    lastName: "Swarnkar",
    badge: "AI",
    /** Short rows under the introduction. Each restates the resume. */
    facts: [
        { id: "now", label: "Now", value: "Software Development Engineer at Growth Jockey" },
        { id: "focus", label: "Focus", value: "AI-powered products: MCP, LangChain, LangGraph" },
        { id: "stack", label: "Stack", value: "Java · Spring Boot · PostgreSQL · React" },
    ],
    primaryAction: "View projects",
    secondaryAction: "About me",
    intro: "I build Java, Spring Boot, PostgreSQL, and React applications in production, and I now specialise in AI-powered products built with MCP, LangChain, and LangGraph.",
};

/** Hero illustration. A generic request path, not a diagram of a real system. */
export const requestFlowContent: {
    label: string;
    note: string;
    groupLabel: string;
    nodes: Array<{ id: string; name: string; statement: string }>;
} = {
    label: "One request, end to end",
    note: "Illustration",
    groupLabel: "Steps of the request",
    nodes: [
        { id: "client", name: "Client", statement: "A browser or app sends a request." },
        { id: "api", name: "API", statement: "Validates the request, checks who is asking, and routes it." },
        { id: "service", name: "Service", statement: "Business rules live here, behind ports and away from frameworks." },
        { id: "database", name: "Postgres", statement: "The source of truth. Queries are indexed and measured." },
        { id: "cache", name: "Cache", statement: "Repeated searches and filters are served without hitting the database." },
        { id: "traces", name: "LLM", statement: "Plain-English requests go to a model, with the exact context it needs." },
    ],
};

export type ManifestoTone = "lime" | "green" | "yellow";

export const manifestoContent: {
    label: string;
    lines: Array<{
        id: string;
        lead: string;
        mark: string;
        tone: ManifestoTone;
    }>;
} = {
    label: "What I do",
    lines: [
        { id: "apis", lead: "I build", mark: "APIs.", tone: "lime" },
        { id: "products", lead: "I ship", mark: "products.", tone: "green" },
        { id: "ai", lead: "I wire in", mark: "AI.", tone: "yellow" },
    ],
};

export const numbersContent = {
    label: "Work in numbers",
};

export const stackContent: {
    index: string;
    title: string;
    note: string;
    rows: Array<{
        id: string;
        title: string;
        description: string;
        /** Id of the group in skills.ts whose first skills are shown as pills. */
        skillGroupId: string;
    }>;
} = {
    index: "01",
    title: "What I work with",
    note: "Languages & tools",
    rows: [
        {
            id: "backend",
            title: "Backend",
            description: "Java and Spring Boot services behind a multi-tenant CRM, with policy-driven access control enforced at the API layer.",
            skillGroupId: "backend",
        },
        {
            id: "ai",
            title: "AI",
            description: "An MCP server and Chrome extension for editing live pages in plain English, plus LLM and agent workflows.",
            skillGroupId: "ai",
        },
        {
            id: "data",
            title: "Data",
            description: "PostgreSQL queries tuned through indexing and caching for search and filtering on large datasets.",
            skillGroupId: "data",
        },
        {
            id: "frontend",
            title: "Frontend",
            description: "Configuration-driven React, TypeScript, and Remix interfaces with tenant-specific templates.",
            skillGroupId: "frontend",
        },
    ],
};

export const stackPillLimit = 6;

export type BeforeAfterRow = {
    id: string;
    label: string;
    note: string;
    /** Stated starting value. Null when the resume gives only a reduction, not a before/after pair. */
    before: string | null;
    value: string;
    unit: string;
};

export const beforeAfterContent: {
    before: string;
    after: string;
    note: string;
    rows: Array<BeforeAfterRow>;
} = {
    before: "Before",
    after: "After",
    note: "Figures as stated on my resume",
    rows: [
        {
            id: "stores-per-edit",
            label: "Stores one prompt can update",
            note: "The MCP-powered page editor applies an edit to one store or to all of them at once.",
            before: "1",
            value: "73+",
            unit: "",
        },
        {
            id: "tracking-effort",
            label: "Manual tracking effort",
            note: "Recurring tracking workflows in the CRM were automated.",
            before: null,
            value: "−40",
            unit: "%",
        },
    ],
};

/** Home shows the resume's projects first, then platform work. Ids from projects.ts; unknown ids are skipped. */
export const selectedWorkOrder: Array<string> = [
    "mcp-page-editor",
    "b2b-crm",
    "help-desk",
    "storefront-launcher",
    "ecommerce-admin-and-storefront",
    "wysiwyg-website-builder",
    "config-driven-frontend-platform",
    "data-pipeline-and-dataset-platform",
    "ampere",
];

export const selectedWorkContent = {
    index: "02",
    title: "Selected work",
    note: "Figures as on my resume",
    allProjectsAction: "All projects",
    scrollerLabel: "Selected projects",
    previousLabel: "Previous project",
    nextLabel: "Next project",
    noTechnologiesLabel: "Read the write-up",
    technologyLimit: 3,
};

export const processContent = {
    index: "03",
    title: "How I build",
    note: "4 layers, one owner each",
    caseStudyAction: "Read the case study",
};
