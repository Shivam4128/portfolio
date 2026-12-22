import { Suspense } from "react";
import { projectDemos } from "../demos/projectDemos.ts";
import type { Project } from "../../content/projects.ts";
import { joinClasses } from "../../lib/joinClasses.ts";
import { ProjectMetrics, ProjectSectionBlock } from "./ProjectDetails.tsx";
import { TagList } from "./TagList.tsx";

export type ProjectTone = "lime" | "green" | "yellow" | "plain";

const stripClasses: Record<ProjectTone, string> = {
    lime: "bg-card-lime text-accent-ink",
    green: "bg-card-green text-accent-ink",
    yellow: "bg-card-yellow text-accent-ink",
    plain: "bg-canvas-alt text-ink",
};

/** One project on /projects: summary always visible, details behind an expand control. */
export function ProjectDisclosure(props: {
    project: Project;
    /** Position in the full project list, shown as "Nº01". */
    index: number;
    /** Colour of the header strip. Long text always stays on the canvas. */
    tone: ProjectTone;
    isExpanded: boolean;
    onToggle: (projectId: string) => void;
}) {
    const panelId = `${props.project.id}-details`;
    const Demo = projectDemos[props.project.id];
    const number = String(props.index).padStart(2, "0");
    const previewMetrics = props.project.metrics.filter(function isPreview(metric) {
        return metric.preview === true;
    });

    function toggle() {
        props.onToggle(props.project.id);
    }

    return (
        <article id={props.project.id} className="project-row frame scroll-mt-4">
            <div className="project-row-head relative">
                <div
                    className={joinClasses([
                        "flex min-h-13 flex-wrap items-center justify-between gap-x-4 gap-y-2 border-b-2 border-line-strong px-5 py-2.5 sm:px-8",
                        stripClasses[props.tone],
                    ])}
                >
                    <p className="label-plain">
                        Nº{number}
                        {props.project.kind !== null ? ` — ${props.project.kind}` : null}
                    </p>
                    {Demo !== undefined ? (
                        <span
                            className={joinClasses([
                                "inline-flex items-center gap-2 rounded-full px-3 py-1 font-mono text-[0.6875rem] font-bold tracking-[0.08em] uppercase",
                                props.tone === "plain" ? "bg-accent text-accent-ink" : "bg-inverse text-inverse-ink",
                            ])}
                        >
                            <span className="size-1.5 rounded-full bg-current" aria-hidden="true" />
                            Interactive demo
                        </span>
                    ) : null}
                </div>
                <div className="px-5 py-7 sm:px-8 sm:py-9">
                    <div className="flex items-start justify-between gap-5">
                        <h3 className="project-row-title min-w-0 font-display text-4xl text-balance text-ink sm:text-5xl">
                            <button
                                type="button"
                                className="cursor-pointer rounded-sm text-left uppercase after:absolute after:inset-0"
                                aria-expanded={props.isExpanded}
                                aria-controls={panelId}
                                onClick={toggle}
                            >
                                {props.project.title}
                            </button>
                        </h3>
                        <span
                            aria-hidden="true"
                            className={joinClasses(["project-toggle", props.isExpanded === true ? "is-open" : false])}
                        >
                            +
                        </span>
                    </div>
                    <p className="mt-5 max-w-3xl text-[0.9375rem] leading-relaxed text-muted">{props.project.summary}</p>
                    {props.isExpanded === false ? (
                        <>
                            <ProjectMetrics project={props.project} metrics={previewMetrics} columns="four" />
                            {props.project.technologies.length > 0 ? (
                                <div className="mt-7">
                                    <TagList labels={props.project.technologies} />
                                </div>
                            ) : null}
                            <p className="label-plain mt-7 text-ink" aria-hidden="true">
                                {Demo !== undefined ? "Open the demo and details" : "Show details"}
                                <span className="ml-2">→</span>
                            </p>
                        </>
                    ) : null}
                </div>
            </div>
            {props.isExpanded === true ? (
                <div id={panelId} className="disclosure-panel border-t-2 border-line-strong px-3 pt-6 pb-7 sm:px-8 sm:pt-8 sm:pb-9">
                    {props.project.contribution !== null ? (
                        <div className="rounded-2xl border-2 border-line-strong bg-accent px-5 py-5 text-accent-ink sm:px-7 sm:py-6">
                            <p className="label-plain">{"// My part"}</p>
                            <p className="mt-2 max-w-4xl text-[0.9375rem] leading-relaxed font-medium">
                                {props.project.contribution}
                            </p>
                        </div>
                    ) : null}
                    {Demo !== undefined ? (
                        <div className={joinClasses(["relative z-10", props.project.contribution !== null ? "mt-6" : false])}>
                            <Suspense fallback={<div className="frame h-64 bg-canvas" aria-hidden="true" />}>
                                <Demo />
                            </Suspense>
                        </div>
                    ) : null}
                    <div className="px-2 sm:px-0">
                        <div className={props.project.sections.length > 1 ? "grid gap-x-12 lg:grid-cols-2" : undefined}>
                            {props.project.sections.map(function renderSection(section) {
                                return <ProjectSectionBlock key={section.id} section={section} />;
                            })}
                        </div>
                        {/* Ampere's figures are already charted in its demo; listing them again would repeat it. */}
                        {props.project.id !== "ampere" && props.project.metrics.length > 0 ? (
                            <div className="pt-8">
                                <hr className="rule-dashed" />
                                <ProjectMetrics project={props.project} metrics={props.project.metrics} columns="four" />
                            </div>
                        ) : null}
                        {props.project.technologies.length > 0 ? (
                            <div className="pt-8">
                                <hr className="rule-dashed" />
                                <h4 className="label-mono mt-6">Technologies</h4>
                                <div className="mt-4">
                                    <TagList labels={props.project.technologies} />
                                </div>
                            </div>
                        ) : null}
                    </div>
                </div>
            ) : null}
        </article>
    );
}
