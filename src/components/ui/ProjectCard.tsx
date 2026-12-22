import { Link } from "@tanstack/react-router";
import { selectedWorkContent } from "../../content/home.ts";
import type { Project } from "../../content/projects.ts";
import { joinClasses } from "../../lib/joinClasses.ts";

export type ProjectCardTone = "lime" | "green" | "yellow" | "paper";

/** Fill and text colour per tone. Text on a coloured fill is always the dark accent ink. */
const toneClasses: Record<ProjectCardTone, string> = {
    lime: "bg-card-lime text-accent-ink",
    green: "bg-card-green text-accent-ink",
    yellow: "bg-card-yellow text-accent-ink",
    paper: "bg-canvas-raised text-ink",
};

function formatNumber(position: number): string {
    return position < 10 ? `0${position}` : `${position}`;
}

/** Homepage summary card. The whole card opens the full write-up on /projects. */
export function ProjectCard(props: {
    project: Project;
    /** 1-based position in the row, shown as "Nº01". */
    position: number;
    tone: ProjectCardTone;
}) {
    const technologies = props.project.technologies.slice(0, selectedWorkContent.technologyLimit);

    return (
        <article className={joinClasses(["work-card frame", toneClasses[props.tone]])}>
            <p className="label-plain work-card-meta">
                <span aria-hidden="true">Nº</span>
                <span className="sr-only">Number </span>
                {formatNumber(props.position)}
                {props.project.kind !== null ? <span> — {props.project.kind}</span> : null}
            </p>
            <h3 className="work-card-title font-display">
                <Link to="/projects" hash={props.project.id} className="work-card-link">
                    {props.project.title}
                </Link>
            </h3>
            <p className="work-card-summary line-clamp-4 text-[0.9375rem] leading-relaxed">{props.project.summary}</p>
            <div className="work-card-foot">
                <hr className="work-card-rule" />
                <div className="flex items-center justify-between gap-4 pt-4">
                    <p className="label-plain work-card-tech">
                        {technologies.length > 0 ? technologies.join(" · ") : selectedWorkContent.noTechnologiesLabel}
                    </p>
                    <span className="work-card-arrow" aria-hidden="true">
                        →
                    </span>
                </div>
            </div>
        </article>
    );
}
