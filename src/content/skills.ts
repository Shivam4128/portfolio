export type SkillGroup = {
    id: string;
    title: string;
    note: string | null;
    skills: Array<string>;
};

/**
 * Source: Sriman Kumar Swarnkar's resume. Names follow the spellings used in projects.ts
 * (React, Remix), because a skill whose name matches a project's `technologies` entry links to it.
 */
export const skillGroups: Array<SkillGroup> = [
    {
        id: "backend",
        title: "Backend and architecture",
        note: null,
        skills: ["Spring Boot", "Node.js", "Express.js", "FastAPI", "REST APIs", "Microservices", "System Design"],
    },
    {
        id: "ai",
        title: "AI and LLM development",
        note: null,
        skills: ["MCP", "LangChain", "LangGraph", "LangSmith", "RAG", "AI Agents", "Prompt Engineering"],
    },
    {
        id: "languages",
        title: "Languages",
        note: null,
        skills: ["Java", "Python", "TypeScript", "JavaScript", "C++"],
    },
    {
        id: "data",
        title: "Databases",
        note: null,
        skills: ["PostgreSQL", "MongoDB"],
    },
    {
        id: "frontend",
        title: "Frontend",
        note: null,
        skills: ["React", "Next.js", "Remix", "Redux Toolkit", "Tailwind CSS", "HTML", "CSS"],
    },
    {
        id: "tools",
        title: "Tools",
        note: null,
        skills: ["Git", "GitHub", "Docker", "Postman", "Bruno"],
    },
    {
        id: "foundations",
        title: "Core concepts",
        note: null,
        skills: ["Data Structures & Algorithms", "Object-Oriented Programming", "Design Patterns"],
    },
];
