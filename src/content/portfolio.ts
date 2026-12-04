export const profile = {
    name: "Shivam Gupta",
    title: "Software Engineer",
    location: "India",
    email: "shivam4128@gmail.com",
    headline: "Building thoughtful web experiences and scalable frontend systems.",
    supportingLine:
        "I work across React, TypeScript, application architecture, and data-heavy workflows — turning complex product requirements into maintainable software.",
    shortIntroduction:
        "I am a software engineer focused on building useful, scalable web applications and thoughtful frontend experiences. My work spans React and TypeScript applications, reusable frontend architecture, data-heavy business workflows, dashboards, integrations, and application observability.",
    about: "I enjoy solving product and engineering problems where usability, maintainability, and business outcomes intersect. I have worked on customer-facing and internal business applications, sales enablement workflows, configurable UI systems, data-driven dashboards, and operational tooling.",
};

export const profileLinks = {
    email: "mailto:shivam4128@gmail.com",
    linkedIn: "https://www.linkedin.com/in/shivam-gupta-9a6a762a8/",
    github: "https://github.com/Shivam4128",
    leetCode: "https://leetcode.com/u/shivam4128/",
};

export const navigationItems = [
    {
        label: "Home",
        to: "/",
    },
    {
        label: "Projects",
        to: "/projects",
    },
    {
        label: "About",
        to: "/about",
    },
] as const;

export const engineeringInterests: Array<string> = [
    "Frontend architecture and reusable component systems",
    "React and TypeScript application development",
    "TanStack Router and TanStack Query",
    "Configuration-driven application experiences",
    "Data-intensive interfaces and performance",
    "API integration and backend collaboration",
    "Observability, diagnostics, and reliability",
];

export const engineeringFocus: Array<{
    id: string;
    title: string;
    description: string;
}> = [
    {
        id: "frontend-architecture",
        title: "Frontend architecture",
        description:
            "Reusable component systems and configuration-driven pages, with orchestration, data transformation, and rendering kept separate.",
    },
    {
        id: "data-intensive-interfaces",
        title: "Data-intensive interfaces",
        description: "Dashboards, operational views, and data-heavy business workflows.",
    },
    {
        id: "product-workflows",
        title: "Product workflows",
        description:
            "Sales enablement, showroom and store operations, and customer-facing and internal business applications.",
    },
    {
        id: "performance-and-observability",
        title: "Performance and observability",
        description:
            "Route data loading, navigation cost, and instrumentation for API errors, latency, and route lifecycle timing.",
    },
];

export const pageMetadata = {
    home: {
        title: "Shivam Gupta — Software Engineer",
        description:
            "Software engineer building thoughtful web experiences, reusable frontend systems, and data-heavy product workflows.",
    },
    projects: {
        title: "Projects — Shivam Gupta",
        description:
            "Selected engineering work across sales enablement, frontend architecture, business workflows, observability, and earlier product projects.",
    },
    about: {
        title: "About — Shivam Gupta",
        description:
            "Background, education, mentoring, and skills for Shivam Gupta, a software engineer working with React, TypeScript, and data-heavy web applications.",
    },
    notFound: {
        title: "Page not found — Shivam Gupta",
        description: "The page you requested does not exist on this site.",
    },
};

export const heroSocialLinks: Array<{
    label: string;
    href: string;
}> = [
    {
        label: "GitHub",
        href: profileLinks.github,
    },
    {
        label: "LinkedIn",
        href: profileLinks.linkedIn,
    },
];

export const footerSocialLinks: Array<{
    label: string;
    href: string;
}> = [
    {
        label: "LinkedIn",
        href: profileLinks.linkedIn,
    },
    {
        label: "GitHub",
        href: profileLinks.github,
    },
    {
        label: "LeetCode",
        href: profileLinks.leetCode,
    },
];
