/**
 * Source: data.md, "Config-driven frontend platform" → Architecture principle.
 * Keep this high level. Do not add repository names, identifiers, schemas, or customer configuration.
 */
export type ArchitectureLayer = {
    id: string;
    name: string;
    role: string;
    statement: string;
    responsibilities: Array<string>;
};

export const architecturePrinciple = {
    title: "Controller → Transformer → Builder → Wrapper",
    description:
        "The separation I prefer for configuration-driven pages: business logic, data transformation, and rendering each have one owner.",
    caseStudyProjectId: "config-driven-frontend-platform",
};

export const architectureLayers: Array<ArchitectureLayer> = [
    {
        id: "controller",
        name: "Controller",
        role: "Business logic",
        statement: "Owns data access, business state, and orchestration.",
        responsibilities: [
            "API calls",
            "TanStack Query integration",
            "Mutations",
            "Loading, error, and refetch state",
            "Business state",
            "Orchestration",
        ],
    },
    {
        id: "transformer",
        name: "Transformer",
        role: "Data shaping",
        statement: "Owns data shaping and transformation.",
        responsibilities: ["Data shaping", "Data transformation"],
    },
    {
        id: "builder",
        name: "Builder",
        role: "Rendering",
        statement: "Owns UI rendering and presentation.",
        responsibilities: ["UI rendering", "Presentation"],
    },
    {
        id: "wrapper",
        name: "Wrapper",
        role: "Connection",
        statement: "Connects controller output to the builder.",
        responsibilities: ["Connects controller output to the builder"],
    },
];
