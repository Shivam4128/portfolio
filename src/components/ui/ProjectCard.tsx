import type { Project, ProjectSection } from "../../content/projects.ts";
import { TagList } from "./TagList.tsx";

function getSummaryItems(project: Project): Array<string> {
    for (const section of project.sections) {
        if (section.items !== undefined && section.items.length > 0) {
            return section.items.slice(0, 3);
        }
    }

    return [];
}

function ProjectMetrics(props: {
    project: Project;
    metrics: Project["metrics"];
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
                className="mt-3 grid grid-cols-2 gap-4"
                aria-label={props.project.metricsCaption ?? undefined}
            >
                {props.metrics.map(function renderMetric(metric) {
                    return (
                        <li key={metric.id}>
                            <p className="font-serif text-2xl text-ink">{metric.value}</p>
                            <p className="mt-1 text-sm leading-snug text-muted">{metric.label}</p>
                        </li>
                    );
                })}
            </ul>
        </div>
    );
}

function ProjectSectionBlock(props: {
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

export function ProjectCard(props: {
    project: Project;
    detail: "summary" | "full";
}) {
    const isSummary = props.detail === "summary";
    const summaryItems = getSummaryItems(props.project);
    const visibleMetrics = isSummary === true
        ? props.project.metrics.filter(function keepPreview(metric) {
            return metric.preview === true;
        })
        : props.project.metrics;

    return (
        <article
            className={
                isSummary === true
                    ? "project-card flex h-full flex-col rounded-panel border border-line bg-canvas-raised p-6 shadow-panel"
                    : "border-t border-line pt-10"
            }
        >
            {props.project.kind !== null ? (
                <p className="text-sm font-semibold text-accent">{props.project.kind}</p>
            ) : null}
            <div className="flex items-start justify-between gap-4">
            <h3
                className={
                    isSummary === true
                        ? "mt-2 font-serif text-2xl text-balance text-ink"
                        : "mt-2 font-serif text-3xl text-balance text-ink"
                }
            >
                {props.project.title}
            </h3>
            {isSummary === true ? <span className="project-arrow" aria-hidden="true">↗</span> : null}
            </div>
            <p className="mt-3 leading-relaxed text-muted">{props.project.summary}</p>
            {isSummary === true && summaryItems.length > 0 ? (
                <ul className="mt-4 list-disc space-y-2 pl-5 leading-relaxed text-muted">
                    {summaryItems.map(function renderSummaryItem(item, index) {
                        return <li key={`${props.project.id}-summary-${index}`}>{item}</li>;
                    })}
                </ul>
            ) : null}
            {isSummary === false
                ? props.project.sections.map(function renderSection(section) {
                    return <ProjectSectionBlock key={section.id} section={section} />;
                })
                : null}
            <ProjectMetrics project={props.project} metrics={visibleMetrics} />
            {props.project.technologies.length > 0 ? (
                <div className="mt-6">
                    <h4 className="text-sm font-semibold text-ink">Technologies</h4>
                    <div className="mt-3">
                        <TagList labels={props.project.technologies} />
                    </div>
                </div>
            ) : null}
        </article>
    );
}
