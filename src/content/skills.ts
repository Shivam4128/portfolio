export type SkillGroup = {
    id: string;
    title: string;
    note: string | null;
    skills: Array<string>;
};

export const skillGroups: Array<SkillGroup> = [
    {
        id: "languages",
        title: "Languages and web fundamentals",
        note: null,
        skills: ["JavaScript", "TypeScript", "C++", "SQL", "HTML", "CSS"],
    },
    {
        id: "frontend",
        title: "Frontend",
        note: null,
        skills: [
            "React",
            "Remix",
            "TanStack Router",
            "TanStack Query",
            "Tailwind CSS",
            "Mantine",
            "Liquid",
            "Three.js",
            "React Three Fiber",
            "Framer Motion",
            "React Spring",
        ],
    },
    {
        id: "backend-and-data",
        title: "Backend and data",
        note: null,
        skills: ["Node.js", "Express.js", "REST APIs", "PostgreSQL", "MySQL", "MongoDB"],
    },
    {
        id: "tools",
        title: "Tools and workflow",
        note: null,
        skills: ["Git", "GitHub", "Postman", "DBeaver", "AWS S3", "Storybook"],
    },
    {
        id: "foundations",
        title: "Engineering foundations",
        note: null,
        skills: [
            "Object-oriented programming",
            "Data structures and algorithms",
            "Database management systems",
            "Operating systems",
            "System design",
            "Frontend architecture",
        ],
    },
    {
        id: "learning",
        title: "Current learning and exploration",
        note: "Not equivalent professional experience.",
        skills: ["OpenTelemetry", "OpenObserve", "Java", "Spring Boot"],
    },
];
