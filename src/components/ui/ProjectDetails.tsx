import type { Project, ProjectSection } from "../../content/projects.ts";
import { CountUp } from "./CountUp.tsx";

/** Metrics as big display numerals with mono labels. `four` is the wide layout used on /projects. */
export function ProjectMetrics(props: {
    project: Project;
    metrics: Project["metrics"];
    columns?: "two" | "four";
}) {
    if (props.metrics.length === 0) {
        return null;
    }

    const isWide = props.columns === "four";

    return (
        <div className="mt-6">
            {props.project.metricsCaption !== null ? <p className="label-mono">{props.project.metricsCaption}</p> : null}
            <ul
                className={
                    isWide === true
                        ? "mt-5 grid grid-cols-2 gap-x-6 gap-y-8 lg:grid-cols-4"
                        : "mt-4 grid grid-cols-2 gap-x-4 gap-y-5"
                }
                aria-label={props.project.metricsCaption ?? undefined}
            >
                {props.metrics.map(function renderMetric(metric) {
                    return (
                        <li key={metric.id} className="min-w-0">
                            <p
                                className={
                                    isWide === true
                                        ? "font-display text-4xl text-ink sm:text-5xl"
                                        : "font-display text-3xl text-ink sm:text-4xl"
                                }
                            >
                                <CountUp value={metric.value} />
                            </p>
                            <p className="mt-2 text-xs leading-relaxed text-muted">{metric.label}</p>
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
        <div className="pt-8">
            <hr className="rule-dashed" />
            <h4 className="mt-6 font-display text-2xl text-ink sm:text-3xl">{props.section.title}</h4>
            {props.section.paragraphs !== undefined
                ? props.section.paragraphs.map(function renderParagraph(paragraph, index) {
                    return (
                        <p
                            key={`${props.section.id}-paragraph-${index}`}
                            className="mt-4 max-w-3xl text-[0.9375rem] leading-relaxed text-muted"
                        >
                            {paragraph}
                        </p>
                    );
                })
                : null}
            {props.section.items !== undefined ? (
                <ul className="mt-4 max-w-3xl space-y-3 text-[0.9375rem] leading-relaxed text-muted">
                    {props.section.items.map(function renderItem(item, index) {
                        return (
                            <li key={`${props.section.id}-item-${index}`} className="flex gap-3">
                                <span className="shrink-0 font-bold text-ink" aria-hidden="true">
                                    →
                                </span>
                                <span className="min-w-0">{item}</span>
                            </li>
                        );
                    })}
                </ul>
            ) : null}
        </div>
    );
}
