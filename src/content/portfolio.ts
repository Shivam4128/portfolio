/**
 * Personal details source: Sriman Kumar Swarnkar's resume (sriman-resume-new.pdf).
 * The phone number on the resume is deliberately not used anywhere on the site.
 */
export const profile = {
    name: "Sriman Kumar Swarnkar",
    title: "Full-Stack Software Engineer",
    location: "India",
    email: "srimankumar45@gmail.com",
    photo: {
        src: "/images/sriman.jpg",
        alt: "Portrait of Sriman Kumar Swarnkar",
    },
    headline: "Building production backends and the AI-powered products on top of them.",
    supportingLine:
        "I build Java, Spring Boot, PostgreSQL, and React applications in production, and I now specialise in AI-powered products built with MCP, LangChain, and LangGraph.",
    shortIntroduction:
        "I am a full-stack software engineer with 2+ years of experience building production Java, Spring Boot, PostgreSQL, and React applications, now specialising in AI-powered products.",
    about: "I built an MCP server and Chrome extension that lets non-technical users edit live web pages through plain-English prompts, and architected a multi-tenant CRM SaaS used by 2,000+ people. I turn LLM and agent workflows (LangChain, LangGraph, RAG) into reliable, user-facing features.",
};

export const profileLinks = {
    email: "mailto:srimankumar45@gmail.com",
    linkedIn: "https://www.linkedin.com/in/srimankumar",
    github: "https://github.com/sriman01",
    leetCode: "https://leetcode.com/u/sriman45",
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
    "AI-powered products: MCP, agents, and RAG",
    "Java and Spring Boot backends",
    "REST API design with clear contracts",
    "PostgreSQL indexing and caching",
    "Multi-tenant SaaS and role-based access control",
    "Configuration-driven React interfaces",
    "Data structures, algorithms, and system design",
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
        title: "Sriman Kumar Swarnkar — Full-Stack Software Engineer",
        description:
            "Full-stack software engineer building Java, Spring Boot, PostgreSQL, and React applications, and AI-powered products with MCP, LangChain, and LangGraph.",
    },
    projects: {
        title: "Projects — Sriman Kumar Swarnkar",
        description:
            "Selected engineering work: an MCP-powered page editor, a multi-tenant B2B CRM, storefronts, a website builder, and platform projects.",
    },
    about: {
        title: "About — Sriman Kumar Swarnkar",
        description:
            "Background, experience, education, and skills for Sriman Kumar Swarnkar, a full-stack software engineer working with Java, Spring Boot, React, and LLM tooling.",
    },
    notFound: {
        title: "Page not found — Sriman Kumar Swarnkar",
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
