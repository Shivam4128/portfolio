/**
 * Chart data for Ampere. Every number is a resume-reported historical figure from data.md.
 * `value` is the stated lower bound used to size a mark; `display` is the figure as written.
 * Do not add percentages, conversion rates, or other derived claims (see data.md).
 */
export const ampereFiguresCaption = "Historical resume figures, not current or live metrics.";

export const ampereVolumes: Array<{
    id: string;
    label: string;
    display: string;
    value: number;
    context: string;
}> = [
    {
        id: "leads",
        label: "Integrated leads",
        display: "2.5 lakh+",
        value: 250000,
        context: "Lead integration: leads consolidated from multiple sources.",
    },
    {
        id: "bookings",
        label: "Bookings",
        display: "70,000+",
        value: 70000,
        context: "Goal App: booking management.",
    },
    {
        id: "test-rides",
        label: "Test rides",
        display: "60,000+",
        value: 60000,
        context: "Goal App: test-ride scheduling.",
    },
    {
        id: "sales",
        label: "Sales",
        display: "12,000+",
        value: 12000,
        context: "Goal App: sales tracking.",
    },
];

export const ampereAdoption = {
    active: 650,
    total: 900,
    display: "650+",
    label: "Active salesmen using the Goal App",
    totalLabel: "of 900 total",
};

export const ampereReach: Array<{
    id: string;
    display: string;
    label: string;
}> = [
    {
        id: "showrooms",
        display: "300+",
        label: "Active showrooms using the Dealer Panel",
    },
    {
        id: "cc-panel",
        display: "100+",
        label: "Active users of the CC Panel",
    },
    {
        id: "enquiry",
        display: "≈500 / day",
        label: "Approximate average visits on the enquiry page",
    },
];
