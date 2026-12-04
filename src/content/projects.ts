export type ProjectSection = {
    id: string;
    title: string;
    paragraphs?: Array<string>;
    items?: Array<string>;
};

export type ProjectMetric = {
    id: string;
    value: string;
    label: string;
    preview: boolean;
};

export type ProjectGroupId = "featured" | "further" | "earlier";

export type Project = {
    id: string;
    title: string;
    kind: string | null;
    summary: string;
    technologies: Array<string>;
    sections: Array<ProjectSection>;
    metrics: Array<ProjectMetric>;
    metricsCaption: string | null;
    featured: boolean;
    group: ProjectGroupId;
};

export const projectGroups: Array<{
    id: ProjectGroupId;
    title: string;
    description: string;
}> = [
    {
        id: "featured",
        title: "Featured work",
        description: "The records with the strongest product and engineering detail.",
    },
    {
        id: "further",
        title: "Further engineering work",
        description: "Investigations and areas of work, not presented as shipped public products.",
    },
    {
        id: "earlier",
        title: "Earlier work",
        description: "Earlier product engineering recorded in the resume.",
    },
];

const historicalResumeFiguresCaption = "Historical resume figures, not current or live metrics.";
const historicalResumeFigureCaption = "Historical resume figure.";

export const projects: Array<Project> = [
    {
        id: "ampere",
        title: "Ampere",
        kind: "Sales enablement platform",
        summary:
            "A suite of applications supporting sales operations for Ampere, spanning field sales, administration, showroom operations, and performance reporting.",
        technologies: [],
        sections: [
            {
                id: "scope",
                title: "What the work covered",
                items: [
                    "Goal App for salesmen: lead creation and management, test-ride scheduling, booking management, and sales tracking.",
                    "CC Panel: administrative interface for centralized control and monitoring.",
                    "Dealer Panel: showroom-facing operational interface.",
                    "Performance modules: statistics, dashboards, and visualizations for sales and operational performance.",
                    "Lead integration: consolidation of leads from multiple sources.",
                ],
            },
        ],
        metrics: [
            {
                id: "goal-app-salesmen",
                value: "650+",
                label: "Active salesmen using the Goal App, out of 900 total",
                preview: true,
            },
            {
                id: "showrooms",
                value: "300+",
                label: "Active showrooms using the Dealer Panel",
                preview: true,
            },
            {
                id: "leads",
                value: "2.5 lakh+",
                label: "Integrated leads",
                preview: true,
            },
            {
                id: "bookings",
                value: "70,000+",
                label: "Bookings",
                preview: true,
            },
            {
                id: "cc-panel-users",
                value: "100+",
                label: "Active users of the CC Panel",
                preview: false,
            },
            {
                id: "test-rides",
                value: "60,000+",
                label: "Test rides",
                preview: false,
            },
            {
                id: "sales",
                value: "12,000+",
                label: "Sales",
                preview: false,
            },
            {
                id: "enquiry-visits",
                value: "≈500 / day",
                label: "Approximate average visits on the enquiry page",
                preview: false,
            },
        ],
        metricsCaption: historicalResumeFiguresCaption,
        featured: true,
        group: "featured",
    },
    {
        id: "config-driven-frontend-platform",
        title: "Config-driven frontend platform",
        kind: "Architectural case study",
        summary:
            "A high-level architectural case study. Workspace-specific pages with substantial structural overlap were moving toward one configuration-driven page experience. This is not presented as a separately shipped public product.",
        technologies: ["TanStack Query"],
        sections: [
            {
                id: "problem",
                title: "Problem",
                paragraphs: [
                    "A product had multiple workspace-specific pages with substantial structural overlap. Maintaining many similar route implementations created duplication and made it harder to evolve experiences consistently.",
                ],
            },
            {
                id: "direction",
                title: "Engineering direction",
                items: [
                    "Move toward a configuration-driven page experience.",
                    "Use a dynamic pageId route for pages whose structures are sufficiently similar.",
                    "Build reusable engines around component registration, data resolution, actions, panels, and page experiences.",
                    "Separate business logic, data transformation, and rendering responsibilities.",
                ],
            },
            {
                id: "architecture",
                title: "Architecture",
                paragraphs: ["Preferred separation: Controller → Transformer → Builder → Wrapper."],
                items: [
                    "Controller: API calls, TanStack Query integration, mutations, loading, error, and refetch state, business state, and orchestration.",
                    "Transformer: data shaping and transformation.",
                    "Builder: UI rendering and presentation.",
                    "Wrapper: connects controller output to the builder.",
                ],
            },
        ],
        metrics: [],
        metricsCaption: null,
        featured: true,
        group: "featured",
    },
    {
        id: "business-workflow-applications",
        title: "Business workflow applications",
        kind: "Application area",
        summary:
            "Business applications supporting sales and customer workflows. Presented as an application area, not as one named public product.",
        technologies: [],
        sections: [
            {
                id: "scope",
                title: "Scope",
                items: [
                    "Lead and enquiry management",
                    "Calls, walk-ins, and RFQs",
                    "Store and showroom operations",
                    "Event containers and dispositions",
                    "Role-based access and workspace-specific configuration",
                    "Dashboards and operational views",
                ],
            },
        ],
        metrics: [],
        metricsCaption: null,
        featured: true,
        group: "featured",
    },
    {
        id: "frontend-performance-and-data-loading",
        title: "Frontend performance and data loading",
        kind: "Engineering investigation",
        summary:
            "An investigation into navigation and initial-loading cost as a React application grew. No measured before-and-after performance improvement is stated.",
        technologies: ["React", "TanStack Router", "TanStack Query"],
        sections: [
            {
                id: "problem",
                title: "Problem",
                paragraphs: [
                    "As a React application grew, route loaders accumulated substantial business-data fetching. Data was cached and reused through custom hooks and React Context, but the growing loader workload contributed to expensive navigation and initial loading.",
                ],
            },
            {
                id: "areas-explored",
                title: "Areas explored",
                items: [
                    "CSR data-loading patterns",
                    "TanStack Router loaders and route lifecycle",
                    "TanStack Query cache reuse and query ownership",
                    "Separating route-critical data from deferred or feature-specific data",
                    "Reducing duplicated fetching and coordinating shared business data",
                    "Frontend instrumentation to understand navigation and loading costs",
                ],
            },
        ],
        metrics: [],
        metricsCaption: null,
        featured: true,
        group: "featured",
    },
    {
        id: "frontend-observability",
        title: "Frontend observability",
        kind: "Observability initiative",
        summary:
            "An initiative using OpenTelemetry and OpenObserve to study API errors, latency, and frontend route lifecycle timing. Those tools are also current learning, so this is not presented as finished production ownership.",
        technologies: ["OpenTelemetry", "OpenObserve"],
        sections: [
            {
                id: "areas",
                title: "Areas",
                items: [
                    "API error analysis, including 4xx and 5xx trends and service breakdowns.",
                    "Latency analysis using percentiles such as P50, P95, and P99.",
                    "Slow API identification and service-level views.",
                    "Frontend route lifecycle instrumentation for navigation, beforeLoad, and loader timing.",
                    "Correlating router events into a navigation trace.",
                ],
            },
        ],
        metrics: [],
        metricsCaption: null,
        featured: false,
        group: "further",
    },
    {
        id: "data-pipeline-and-dataset-platform",
        title: "Data pipeline and dataset platform",
        kind: "Area of work",
        summary:
            "Work and exploration around ingestion, dataset management, and pipeline reliability. Improving failure prevention, ingestion reliability, and worker utilization are goals, not confirmed completed outcomes.",
        technologies: ["SQL", "PostgreSQL"],
        sections: [
            {
                id: "areas",
                title: "Areas",
                items: [
                    "Data ingestion and pipeline execution",
                    "Dataset management and orchestration",
                    "SQL and PostgreSQL-backed data workflows",
                    "Failure handling and reliability",
                    "Data consistency and operational visibility",
                    "Worker utilization and ingestion efficiency",
                ],
            },
        ],
        metrics: [],
        metricsCaption: null,
        featured: false,
        group: "further",
    },
    {
        id: "sleepyhug",
        title: "Sleepyhug",
        kind: null,
        summary: "Dynamic components and pages for the Sleepyhug website, implemented with Liquid in a two-person team.",
        technologies: ["Liquid"],
        sections: [
            {
                id: "work",
                title: "Work",
                items: [
                    "Worked with the Liquid template language to implement dynamic components and pages.",
                    "Collaborated in a two-member team.",
                ],
            },
        ],
        metrics: [
            {
                id: "tickets",
                value: "100+",
                label: "Tickets resolved across bug fixes, feature development, and module integration",
                preview: true,
            },
        ],
        metricsCaption: historicalResumeFigureCaption,
        featured: false,
        group: "earlier",
    },
    {
        id: "slack-automated-ticketing",
        title: "Slack automated ticketing",
        kind: null,
        summary: "A Slack shortcut for creating and managing technology-team tickets.",
        technologies: ["Remix", "Slack APIs"],
        sections: [
            {
                id: "work",
                title: "Work",
                items: [
                    "Built a Slack shortcut using Slack APIs and Remix.",
                    "Enabled ticket creation and management for the technology team.",
                ],
            },
        ],
        metrics: [],
        metricsCaption: null,
        featured: false,
        group: "earlier",
    },
    {
        id: "raw-website",
        title: "Raw Website",
        kind: "Media planning tool",
        summary: "An interactive media-planning and client-onboarding tool, built with the data science team.",
        technologies: ["Remix", "REST APIs"],
        sections: [
            {
                id: "work",
                title: "Work",
                items: [
                    "Collaborated with the data science team on an interactive media-planning and client-onboarding tool.",
                    "Used Remix to build responsive interfaces with dynamic forms and data tables.",
                    "Integrated REST APIs for data processing and visualization.",
                ],
            },
        ],
        metrics: [],
        metricsCaption: null,
        featured: false,
        group: "earlier",
    },
    {
        id: "client-landing-pages",
        title: "Client landing pages",
        kind: null,
        summary:
            "UI components for client projects, with attention to reusable, maintainable frontend implementation and performance.",
        technologies: [],
        sections: [
            {
                id: "work",
                title: "Work",
                items: [
                    "Developed and optimized UI components for client projects.",
                    "Focused on reusable, maintainable frontend implementation and performance.",
                ],
            },
        ],
        metrics: [
            {
                id: "client-projects",
                value: "3+",
                label: "Client projects",
                preview: true,
            },
        ],
        metricsCaption: historicalResumeFigureCaption,
        featured: false,
        group: "earlier",
    },
];

export function getFeaturedProjects(): Array<Project> {
    return projects.filter(function keepFeatured(project) {
        return project.featured === true;
    });
}

export function getProjectsByGroup(group: ProjectGroupId): Array<Project> {
    return projects.filter(function keepGroup(project) {
        return project.group === group;
    });
}
