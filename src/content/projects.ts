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
    /** What I did on it, in one or two sentences. Kept separate from the description of the system. */
    contribution: string | null;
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
        description: "The systems I have spent the most time on. Each one opens with a demo you can use.",
    },
    {
        id: "further",
        title: "Further engineering work",
        description: "Performance, data, and application work behind those systems.",
    },
    {
        id: "earlier",
        title: "Earlier work",
        description: "Earlier product engineering.",
    },
];

const historicalResumeFiguresCaption = "Historical resume figures, not current or live metrics.";
const historicalResumeFigureCaption = "Historical resume figure.";
const resumeFiguresCaption = "Figures as stated on my resume.";

export const projects: Array<Project> = [
    {
        id: "ampere",
        title: "Ampere",
        kind: "Sales enablement platform",
        summary:
            "A suite of applications supporting sales operations for Ampere, spanning field sales, administration, showroom operations, and performance reporting.",
        contribution: null,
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
        title: "Config-driven rendering engine",
        kind: "Intellsys platform · Frontend architecture",
        summary:
            "Intellsys is a multi-tenant platform of configurable workspaces. Instead of hand-writing a route per page, each page is an entry in a workspace's configuration, and one dynamic route renders it: lists, forms, dashboards, profiles, leaderboards, and agent home screens.",
        contribution:
            "Architected the rendering engine and its scaffold: navigation, header, sidebar, and bottom navigation generated from configuration, with resolvers that evaluate conditions and priorities to decide what a page shows.",
        technologies: ["React", "TypeScript", "TanStack Router", "TanStack Query", "TanStack Table", "Storybook", "Zod"],
        sections: [
            {
                id: "problem",
                title: "Problem",
                paragraphs: [
                    "The product had many workspace-specific pages with substantial structural overlap. Maintaining many similar route implementations created duplication and made it harder to evolve experiences consistently.",
                ],
            },
            {
                id: "direction",
                title: "What I built",
                items: [
                    "A dynamic page route: the page key in the URL selects a config entry, and the entry's type selects the renderer.",
                    "A scaffold generated from configuration: sidebar, header, and mobile bottom navigation.",
                    "Condition and priority resolvers that evaluate rules from configuration to control visibility, actions, and forms.",
                    "Config-driven forms and new page types, including leaderboard and dashboard pages with filters authored in configuration.",
                    "Reusable engines around component registration, data resolution, actions, and panels.",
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
        metrics: [
            { id: "pages", value: "50+", label: "Pages rendered by the engine", preview: true },
            { id: "modules", value: "10+", label: "Product modules", preview: true },
            { id: "components", value: "100+", label: "Reusable components documented in Storybook", preview: false },
        ],
        metricsCaption: resumeFiguresCaption,
        featured: true,
        group: "featured",
    },
    {
        id: "reporting-engine",
        title: "Reporting engine",
        kind: "Intellsys platform · Reporting",
        summary:
            "An end-to-end reporting solution used across workspaces. Reports are built on a canvas from widgets such as number tiles, bar, line, area, combo, donut, and gauge charts, tables, and maps. Canvas controls for date range, granularity, and filters drive every widget at once, and reports can be saved as templates and shared.",
        contribution:
            "Widget architecture: engineered a configurable, widget-based dashboard of 30+ reusable React widgets for business metrics and operational data, with data-dense views and virtualized tables for large datasets.",
        technologies: ["React", "TypeScript", "TanStack Query", "TanStack Table"],
        sections: [
            {
                id: "how",
                title: "How it works",
                items: [
                    "A report is stored as validated JSON: its widgets, their layout, and the query each widget resolves.",
                    "Edit mode offers a widget library, drag-and-drop placement, and per-widget settings; view mode renders the same definition read-only.",
                    "Canvas controls (date range, granularity, select, and multi-select) are shared inputs that every widget's query reads.",
                    "Templates let a report built once be reused in other workspaces.",
                ],
            },
        ],
        metrics: [{ id: "widgets", value: "30+", label: "Reusable React widgets", preview: true }],
        metricsCaption: resumeFiguresCaption,
        featured: true,
        group: "featured",
    },
    {
        id: "analytics-engine",
        title: "Analytics engine",
        kind: "Intellsys platform · Analytics",
        summary:
            "A configuration-driven analytics platform that gives each client one place for business insight, with centralized, policy-driven access control deciding who sees which data, and an MCP server that lets AI assistants work with the same analytics.",
        contribution:
            "Built the configuration-driven analytics platform and its role-based access control, and integrated an MCP server to enable AI-assisted analytics workflows.",
        technologies: ["React", "TypeScript", "PostgreSQL", "RBAC", "MCP"],
        sections: [
            {
                id: "scope",
                title: "Scope",
                items: [
                    "Dashboards and analytical views defined through configuration, not per-client code.",
                    "Granular, policy-driven permissions applied centrally.",
                    "A north-star metrics dashboard tracking targets against achievement.",
                    "An MCP server exposing analytics to AI-assisted workflows.",
                ],
            },
        ],
        metrics: [
            { id: "clients", value: "8+", label: "Enterprise clients on the platform", preview: true },
            { id: "users", value: "1,200+", label: "Users under policy-driven access control", preview: true },
        ],
        metricsCaption: resumeFiguresCaption,
        featured: true,
        group: "featured",
    },
    {
        id: "data-pipeline-and-dataset-platform",
        title: "Data pipeline platform",
        kind: "Intellsys platform · Data",
        summary:
            "The ingestion side of the platform: an orchestrator schedules pulls from advertising and analytics platforms into datasets, grouped into data clusters per account, which reporting and analytics then read.",
        contribution:
            "Built the admin console for pipeline operations: bulk operations across data clusters and resuming pipelines, spanning the React interface and the Spring Boot admin endpoints behind it.",
        technologies: ["Java", "Spring Boot", "PostgreSQL", "SQL", "React", "TypeScript"],
        sections: [
            {
                id: "areas",
                title: "Areas",
                items: [
                    "Data ingestion and pipeline execution",
                    "Dataset management and orchestration",
                    "Bulk operations on many data clusters at once",
                    "Resuming pipelines after a pause or failure",
                    "SQL and PostgreSQL-backed data workflows",
                    "Data consistency and operational visibility",
                ],
            },
        ],
        metrics: [],
        metricsCaption: null,
        featured: true,
        group: "featured",
    },
    {
        id: "storefront-builder",
        title: "Custom storefront builder",
        kind: "Intellsys platform · Commerce",
        summary:
            "Storefronts assembled from capabilities instead of built one by one. A workspace switches on what its store needs, such as catalogue, collections, cart, coupons, wishlist, reviews, customer sign-in, store pages for retail locations, and CMS-managed content, and the storefront is composed from those pieces.",
        contribution:
            "Built reusable OTP-based customer authentication used across 50+ microsites, and added store owner and store manager roles with an invite flow.",
        technologies: ["React", "TypeScript", "Node.js", "JWT", "REST APIs"],
        sections: [
            {
                id: "how",
                title: "How it works",
                items: [
                    "Each capability is a self-contained module with its own data, APIs, and access rules.",
                    "Enabling a capability for a workspace adds its features to that workspace's storefront.",
                    "Content is managed through a headless CMS, so pages change without a deploy.",
                    "Customer sign-in uses one-time passwords and session tokens.",
                ],
            },
        ],
        metrics: [{ id: "microsites", value: "50+", label: "Microsites using the OTP authentication", preview: true }],
        metricsCaption: resumeFiguresCaption,
        featured: true,
        group: "featured",
    },
    {
        id: "frontend-observability",
        title: "Frontend and service observability",
        kind: "Observability",
        summary:
            "Product analytics on the frontend and tracing across backend services, so an error or a slow page can be followed from the browser to the service that caused it.",
        contribution:
            "Implemented frontend analytics with PostHog, instrumented 6 backend microservices with OpenTelemetry, and built 20+ OpenObserve dashboards for errors, system health, and P50/P95/P99 latency.",
        technologies: ["OpenTelemetry", "OpenObserve", "PostHog"],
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
        metrics: [
            { id: "services", value: "6", label: "Backend microservices instrumented", preview: true },
            { id: "dashboards", value: "20+", label: "OpenObserve dashboards", preview: true },
            { id: "debugging", value: "50%", label: "Reduction in debugging time", preview: false },
        ],
        metricsCaption: resumeFiguresCaption,
        featured: true,
        group: "featured",
    },
    {
        id: "business-workflow-applications",
        title: "Business workflow applications",
        kind: "Application area",
        summary:
            "Business applications supporting sales and customer workflows. Presented as an application area, not as one named public product.",
        contribution: null,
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
        featured: false,
        group: "further",
    },
    {
        id: "frontend-performance-and-data-loading",
        title: "Frontend performance and data loading",
        kind: "Engineering investigation",
        summary:
            "An investigation into navigation and initial-loading cost as a React application grew. No measured before-and-after performance improvement is stated.",
        contribution: null,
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
                    "Deferred and chunked query loading, and resolving referenced objects in batches",
                ],
            },
        ],
        metrics: [],
        metricsCaption: null,
        featured: false,
        group: "further",
    },
    {
        id: "postgresql-query-optimization",
        title: "PostgreSQL query optimization",
        kind: "Performance",
        summary:
            "Slow queries behind business-critical APIs and analytics workflows, brought down from seconds to milliseconds.",
        contribution:
            "Optimized 100+ PostgreSQL queries using EXPLAIN ANALYZE, indexing, CTEs, and query restructuring.",
        technologies: ["PostgreSQL", "SQL"],
        sections: [
            {
                id: "approach",
                title: "Approach",
                items: [
                    "Read the plan first: EXPLAIN ANALYZE to find the scans and joins that dominate the cost.",
                    "Add or adjust indexes to match how the query filters and joins.",
                    "Restructure with CTEs and window functions where a query repeated work.",
                    "Use JSONB deliberately, with indexes where it is filtered.",
                ],
            },
        ],
        metrics: [
            { id: "queries", value: "100+", label: "Queries optimized", preview: true },
            { id: "before", value: "10 s", label: "Average execution time before", preview: true },
            { id: "after", value: "<200 ms", label: "Average execution time after", preview: true },
        ],
        metricsCaption: resumeFiguresCaption,
        featured: false,
        group: "further",
    },
    {
        id: "sleepyhug",
        title: "Sleepyhug",
        kind: null,
        summary: "Dynamic components and pages for the Sleepyhug website, implemented with Liquid in a two-person team.",
        contribution: null,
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
        title: "Ticketing application",
        kind: "End-to-end product",
        summary:
            "A ticketing system for raising, tracking, and resolving requests, from a Slack shortcut through to a full application with notifications and image attachments.",
        contribution:
            "Designed the backend services using Hexagonal Architecture, developed the CRUD REST APIs, and integrated the Slack SDK for notifications and AWS S3 for image storage.",
        technologies: ["Node.js", "REST APIs", "Slack APIs", "AWS S3", "Remix", "Hexagonal Architecture"],
        sections: [
            {
                id: "work",
                title: "Work",
                items: [
                    "Built a Slack shortcut using Slack APIs and Remix, so tickets could be created without leaving Slack.",
                    "Modelled the domain with ports and adapters, keeping business rules independent of Slack and storage.",
                    "Added workspace access control and in-app notifications.",
                ],
            },
        ],
        metrics: [{ id: "workspaces", value: "50+", label: "Workspaces using ticket management", preview: true }],
        metricsCaption: resumeFiguresCaption,
        featured: false,
        group: "earlier",
    },
    {
        id: "otp-authentication",
        title: "Reusable OTP authentication",
        kind: "Authentication",
        summary: "One sign-in implementation shared by many customer-facing microsites, instead of each site building its own.",
        contribution:
            "Designed the OTP-based authentication using JWT, customer IDs, and REST APIs for OTP generation, verification, and sign-in.",
        technologies: ["Node.js", "JWT", "REST APIs"],
        sections: [
            {
                id: "work",
                title: "Work",
                items: [
                    "APIs for generating, delivering, and verifying one-time passwords.",
                    "Session tokens issued on successful verification.",
                    "Ports and adapters, so the delivery provider can change without touching the sign-in rules.",
                ],
            },
        ],
        metrics: [{ id: "microsites", value: "50+", label: "Microsites using it", preview: true }],
        metricsCaption: resumeFiguresCaption,
        featured: false,
        group: "earlier",
    },
    {
        id: "raw-website",
        title: "Raw Website",
        kind: "Media planning tool",
        summary: "An interactive media-planning and client-onboarding tool, built with the data science team.",
        contribution: null,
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
        contribution: null,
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
