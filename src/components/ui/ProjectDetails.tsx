import type { Project, ProjectSection } from "../../content/projects.ts";
import { CountUp } from "./CountUp.tsx";

export function ProjectMetrics(props: {
    project: Project;
    metrics: Project["metrics"];
    columns?: "two" | "four";
}) {
    if (props.metrics.length === 0) {
        return null;
    }

    return (
        <div className="mt-6">
            {props.project.metricsCaption !== null ? (
                <p className="text-sm leading-relaxed text-muted">{props.project.metricsCaption}</p>
            ) : null}
            <ul
                className={
                    props.columns === "four"
                        ? "mt-3 grid grid-cols-2 gap-x-4 gap-y-5 lg:grid-cols-4"
                        : "mt-3 grid grid-cols-2 gap-4"
                }
                aria-label={props.project.metricsCaption ?? undefined}
            >
                {props.metrics.map(function renderMetric(metric) {
                    return (
                        <li key={metric.id}>
                            <p className="font-display text-2xl text-ink">
                                <CountUp value={metric.value} />
                            </p>
                            <p className="mt-1 text-sm leading-snug text-muted">{metric.label}</p>
                        </li>
                    );
                })}
            </ul>
        </div>
    );
}

export function ProjectSectionBlock(props: {
    section: ProjectSection;
}) {
    return (
        <div className="mt-6">
            <h4 className="text-sm font-semibold text-ink">{props.section.title}</h4>
            {props.section.paragraphs !== undefined
                ? props.section.paragraphs.map(function renderParagraph(paragraph, index) {
                    return (
                        <p key={`${props.section.id}-paragraph-${index}`} className="mt-2 leading-relaxed text-muted">
                            {paragraph}
                        </p>
                    );
                })
                : null}
            {props.section.items !== undefined ? (
                <ul className="mt-3 list-disc space-y-2 pl-5 leading-relaxed text-muted">
                    {props.section.items.map(function renderItem(item, index) {
                        return <li key={`${props.section.id}-item-${index}`}>{item}</li>;
                    })}
                </ul>
            ) : null}
        </div>
    );
}
