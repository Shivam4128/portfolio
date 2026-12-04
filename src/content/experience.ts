/**
 * Employment dates are unpublished.
 *
 * NEEDS CONFIRMATION — data.md records two conflicting timelines:
 * - The user most recently confirmed August 2026 as the Growth Jockey joining date.
 * - The uploaded resume lists Associate Software Engineer from January 2024 to July 2024,
 *   then Software Developer 1 from July 2024 to Present, in Gurugram, Haryana.
 *
 * Do not render dates, the resume titles, or Gurugram until that conflict is resolved.
 * The public headline remains Software Engineer.
 *
 * Rising Star 2024, Growth Jockey, is also withheld. The award year conflicts with an
 * August 2026 start, so publishing it would imply a timeline.
 *
 * The VOS / Intellsys go-live account is withheld until year, client permission, issue
 * counts, and wording are confirmed. Do not add that account, or its customer names, here.
 * The phone number is also omitted and must not be displayed unless explicitly enabled.
 */

export const publicExperience = {
    employer: "Growth Jockey",
    title: "Software Engineer",
    summary:
        "Customer-facing and internal business applications, sales enablement workflows, configurable UI systems, data-driven dashboards, and operational tooling.",
};

export const mentoring = {
    statement: "Mentored 3 developers through onboarding for the Ampere project.",
};

export const education = {
    institution: "National Institute of Technology Delhi",
    degree: "Bachelor of Technology",
    discipline: "Electrical and Electronics Engineering",
    dates: "August 2020 – May 2024",
    cgpa: "7.43/10",
    location: "Delhi, India",
};
