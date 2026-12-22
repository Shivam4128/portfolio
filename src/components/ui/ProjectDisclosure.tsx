import { Suspense } from "react";
import { projectDemos } from "../demos/projectDemos.ts";
import type { Project } from "../../content/projects.ts";
import { joinClasses } from "../../lib/joinClasses.ts";
import { ProjectMetrics, ProjectSectionBlock } from "./ProjectDetails.tsx";
import { TagList } from "./TagList.tsx";

/** One project on /projects: summary always visible, details behind an expand control. */
export function ProjectDisclosure(props: {
    project: Project;
    isExpanded: boolean;
    onToggle: (projectId: string) => void;
}) {
    const panelId = `${props.project.id}-details`;
    const Demo = projectDemos[props.project.id];

    function toggle() {
        props.onToggle(props.project.id);
    }

    return (
        <article
            id={props.project.id}
            className={joinClasses([
                "project-disclosure spotlight scroll-mt-24 rounded-panel border bg-canvas-raised shadow-panel",
                props.isExpanded === true ? "border-line-strong" : "border-line",
            ])}
        >
            <div className="relative p-6 sm:p-8">
                {props.project.kind !== null ? (
                    <p className="label-mono">
                        {props.project.kind}
                        {Demo !== undefined ? (
                            <span className="rounded-full border border-accent/50 px-2 py-0.5 text-[0.625rem] tracking-[0.08em]">
                                Interactive demo
                            </span>
                        ) : null}
                    </p>
                ) : null}
                <div className="flex items-start justify-between gap-4">
                    <h3 className="mt-2 font-display text-2xl text-balance text-ink sm:text-3xl">
                        <button
                            type="button"
                            className="cursor-pointer rounded-sm text-left after:absolute after:inset-0 after:rounded-panel"
                            aria-expanded={props.isExpanded}
                            aria-controls={panelId}
                            onClick={toggle}
                        >
                            {props.project.title}
                        </button>
                    </h3>
                    <span
                        aria-hidden="true"
                        className={joinClasses([
                            "disclosure-icon mt-2 inline-flex size-9 shrink-0 items-center justify-center rounded-full border border-line text-lg text-ink",
                            props.isExpanded === true ? "is-open" : false,
                        ])}
                    >
                        +
                    </span>
                </div>
                <p className="mt-3 max-w-3xl leading-relaxed text-muted">{props.project.summary}</p>
                {props.project.contribution !== null ? (
                    <p className="mt-4 max-w-3xl border-l-2 border-accent pl-4 text-sm leading-relaxed text-ink">
                        <span className="font-mono text-[0.6875rem] tracking-[0.08em] text-accent uppercase">My part</span>
                        <span className="mt-1 block">{props.project.contribution}</span>
                    </p>
                ) : null}
                {props.isExpanded === false ? (
                    <p className="mt-4 text-sm font-semibold text-accent" aria-hidden="true">
                        {Demo !== undefined ? "Open the demo and details" : "Show details"}
                    </p>
                ) : null}
            </div>
            {props.isExpanded === true ? (
                <div id={panelId} className="disclosure-panel border-t border-line px-3 pb-6 sm:px-8 sm:pb-8">
                    {Demo !== undefined ? (
                        <div className="relative z-10 mt-6">
                            <Suspense fallback={<div className="h-64 rounded-panel border border-line bg-canvas" aria-hidden="true" />}>
                                <Demo />
                            </Suspense>
                        </div>
                    ) : null}
                    <div className={props.project.sections.length > 1 ? "grid gap-x-12 lg:grid-cols-2" : "max-w-3xl"}>
                        {props.project.sections.map(function renderSection(section) {
                            return <ProjectSectionBlock key={section.id} section={section} />;
                        })}
                    </div>
                    {/* Ampere's figures are already charted in its demo; listing them again would repeat it. */}
                    {props.project.id !== "ampere" ? (
                        <ProjectMetrics project={props.project} metrics={props.project.metrics} columns="four" />
                    ) : null}
                    {props.project.technologies.length > 0 ? (
                        <div className="mt-6">
                            <h4 className="text-sm font-semibold text-ink">Technologies</h4>
                            <div className="mt-3">
                                <TagList labels={props.project.technologies} />
                            </div>
                        </div>
                    ) : null}
                </div>
            ) : null}
        </article>
    );
}
