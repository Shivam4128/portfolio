export type SkillGroup = {
    id: string;
    title: string;
    note: string | null;
    skills: Array<string>;
};

/**
 * Sources: the December 2026 resume, plus libraries used daily in the codebases I work in.
 * A skill whose name matches a project's `technologies` entry links to that project.
 */
export const skillGroups: Array<SkillGroup> = [
    {
        id: "backend",
        title: "Backend",
        note: null,
        skills: ["Node.js", "Express.js", "REST APIs", "JWT", "Puppeteer", "MCP", "Slack APIs", "Hexagonal Architecture"],
    },
    {
        id: "data",
        title: "Databases and data",
        note: null,
        skills: ["PostgreSQL", "Redis", "MySQL", "MongoDB", "Query optimization", "Indexing", "CTEs and window functions", "JSONB"],
    },
    {
        id: "observability",
        title: "Observability and delivery",
        note: null,
        skills: ["OpenTelemetry", "OpenObserve", "PostHog", "Jenkins", "AWS S3"],
    },
    {
        id: "learning",
        title: "Java and Spring Boot",
        note: "Used on the job for data-pipeline admin endpoints. Still building depth.",
        skills: ["Java", "Spring Boot"],
    },
    {
        id: "languages",
        title: "Languages",
        note: null,
        skills: ["TypeScript", "JavaScript", "SQL", "C++", "Lua", "HTML", "CSS"],
    },
    {
        id: "frontend",
        title: "Frontend",
        note: null,
        skills: [
            "React",
            "Next.js",
            "Remix",
            "TanStack Router",
            "TanStack Query",
            "TanStack Table",
            "Redux",
            "Tailwind CSS",
            "Mantine",
            "Storybook",
            "Zod",
            "Three.js",
            "React Three Fiber",
            "Framer Motion",
            "Liquid",
        ],
    },
    {
        id: "tools",
        title: "Tools and workflow",
        note: null,
        skills: ["Git", "GitHub", "Postman", "DBeaver", "Cursor", "Codex"],
    },
    {
        id: "foundations",
        title: "Engineering foundations",
        note: null,
        skills: [
            "Data structures and algorithms",
            "System design",
            "Frontend architecture",
            "RBAC",
            "Object-oriented programming",
            "Database management systems",
            "Operating systems",
        ],
    },
];
