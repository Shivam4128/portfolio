/**
 * Copy for the home page. Every statement and figure here restates something in
 * experience.ts, portfolio.ts, skills.ts, or architecture.ts. Do not add new claims.
 */

export const heroContent = {
    metaRole: "Software Engineer — Growth Jockey",
    metaLocation: "Gurugram, India",
    firstName: "Shivam",
    lastName: "Gupta",
    badge: "Dev",
    primaryAction: "View projects",
    secondaryAction: "About me",
    stackHint: "Drag to rotate",
    caseStudyLabel: "Case study",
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
        { id: "interfaces", lead: "I build", mark: "interfaces.", tone: "lime" },
        { id: "services", lead: "I ship", mark: "services.", tone: "green" },
        { id: "everything", lead: "I trace", mark: "everything.", tone: "yellow" },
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
            id: "frontend",
            title: "Frontend",
            description:
                "Config-driven React pages, widget dashboards, and multi-step forms, built on reusable components documented in Storybook.",
            skillGroupId: "frontend",
        },
        {
            id: "backend",
            title: "Backend",
            description:
                "Node.js services and REST APIs: OTP authentication with JWT, and a ticketing backend on Hexagonal Architecture.",
            skillGroupId: "backend",
        },
        {
            id: "data",
            title: "Data",
            description:
                "PostgreSQL query work with EXPLAIN ANALYZE, indexing, CTEs, and query restructuring across business-critical APIs.",
            skillGroupId: "data",
        },
        {
            id: "observability",
            title: "Observability",
            description:
                "PostHog on the frontend, OpenTelemetry across 6 backend microservices, OpenObserve dashboards, and Jenkins pipelines.",
            skillGroupId: "observability",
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
            id: "query-time",
            label: "Average PostgreSQL query time",
            note: "100+ queries optimized with EXPLAIN ANALYZE, indexing, CTEs, and query restructuring.",
            before: "10 s",
            value: "<200",
            unit: "ms",
        },
        {
            id: "debugging-time",
            label: "Debugging time",
            note: "OpenTelemetry on 6 backend microservices and 20+ OpenObserve dashboards.",
            before: null,
            value: "−50",
            unit: "%",
        },
        {
            id: "deployment-effort",
            label: "Manual deployment effort",
            note: "Jenkins pipelines for build, testing, and deployment across 6+ services.",
            before: null,
            value: "−40",
            unit: "%",
        },
    ],
};

export const selectedWorkContent = {
    index: "02",
    title: "Selected work",
    note: "Figures as on my resume",
    allProjectsAction: "All projects",
    scrollerLabel: "Featured projects",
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
