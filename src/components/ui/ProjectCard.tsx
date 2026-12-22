import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import type { Project } from "../../content/projects.ts";
import { projectDemos } from "../demos/projectDemos.ts";
import { ProjectMetrics } from "./ProjectDetails.tsx";
import { TagList } from "./TagList.tsx";

function getSummaryItems(project: Project): Array<string> {
    for (const section of project.sections) {
        if (section.items !== undefined && section.items.length > 0) {
            return section.items.slice(0, 3);
        }
    }

    return [];
}

/** Homepage summary card. The whole card opens the full write-up on /projects. */
export function ProjectCard(props: {
    project: Project;
    /** Optional chart or figure. When given, it replaces the plain metric list and sits beside the text. */
    visual?: ReactNode;
}) {
    const summaryItems = getSummaryItems(props.project);
    const previewMetrics = props.project.metrics.filter(function keepPreview(metric) {
        return metric.preview === true;
    });

    const hasVisual = props.visual !== undefined;

    return (
        <article
            className={
                hasVisual === true
                    ? "project-card spotlight relative grid gap-8 rounded-panel border border-line bg-canvas-raised p-6 shadow-panel sm:p-8 lg:grid-cols-2 lg:gap-12"
                    : "project-card spotlight relative flex h-full flex-col rounded-panel border border-line bg-canvas-raised p-6 shadow-panel"
            }
        >
            <div className="flex flex-col">
                {props.project.kind !== null ? <p className="label-mono">{props.project.kind}</p> : null}
                <div className="flex items-start justify-between gap-4">
                    <h3 className={hasVisual === true ? "mt-3 font-display text-4xl text-balance text-ink" : "mt-3 font-display text-2xl text-balance text-ink"}>
                        <Link
                            to="/projects"
                            hash={props.project.id}
                            className="rounded-sm after:absolute after:inset-0 after:rounded-panel"
                        >
                            {props.project.title}
                        </Link>
                    </h3>
                    <span className="project-arrow" aria-hidden="true">
                        ↗
                    </span>
                </div>
                <p className={hasVisual === true ? "mt-3 leading-relaxed text-muted" : "mt-3 line-clamp-4 leading-relaxed text-muted"}>{props.project.summary}</p>
                {props.project.contribution !== null ? (
                    <p className="mt-4 border-l-2 border-accent pl-3 text-sm leading-relaxed text-ink">{props.project.contribution}</p>
                ) : summaryItems.length > 0 ? (
                    <ul className="mt-4 list-disc space-y-2 pl-5 leading-relaxed text-muted marker:text-line-strong">
                        {summaryItems.map(function renderSummaryItem(item, index) {
                            return <li key={`${props.project.id}-summary-${index}`}>{item}</li>;
                        })}
                    </ul>
                ) : null}
                {hasVisual === false ? <ProjectMetrics project={props.project} metrics={previewMetrics} columns="two" /> : null}
                {props.project.technologies.length > 0 ? (
                    <div className="mt-6">
                        <div className="mt-3">
                            <TagList labels={props.project.technologies} />
                        </div>
                    </div>
                ) : null}
                <p className="mt-auto pt-6 text-sm font-semibold text-accent" aria-hidden="true">
                    {projectDemos[props.project.id] !== undefined ? "Open the interactive demo →" : "Read the full write-up →"}
                </p>
            </div>
            {/* Above the stretched link, so the chart keeps its own hover and focus behaviour. */}
            {hasVisual === true ? <div className="relative z-10 self-center">{props.visual}</div> : null}
        </article>
    );
}
