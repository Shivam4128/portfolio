import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { experienceAreas, experienceRoles } from "../../content/experience.ts";
import type { ExperienceArea } from "../../content/experience.ts";
import { joinClasses } from "../../lib/joinClasses.ts";
import { FilterChip } from "../ui/FilterChip.tsx";
import { TagList } from "../ui/TagList.tsx";

function getAreaLabel(area: ExperienceArea): string {
    return experienceAreas.find(function findArea(candidate) {
        return candidate.id === area;
    })?.label ?? area;
}

/** Role-by-role experience. Pick a role on the left, narrow its work by area on the right. */
export function ExperienceTimeline() {
    const [roleId, setRoleId] = useState(experienceRoles[0]?.id ?? "");
    const [area, setArea] = useState<ExperienceArea | null>(null);
    const role = experienceRoles.find(function findRole(candidate) {
        return candidate.id === roleId;
    });

    if (role === undefined) {
        return null;
    }

    const areasInRole = experienceAreas.filter(function hasHighlights(candidate) {
        return role.highlights.some(function inArea(highlight) {
            return highlight.area === candidate.id;
        });
    });
    // A filter chosen for one role may not exist in another; fall back to everything.
    const activeArea = area !== null && areasInRole.some(function isPresent(candidate) {
        return candidate.id === area;
    }) === true ? area : null;
    const highlights = role.highlights.filter(function keepArea(highlight) {
        return activeArea === null || highlight.area === activeArea;
    });

    return (
        <div className="grid gap-8 lg:grid-cols-[19rem_minmax(0,1fr)] lg:gap-12">
            <ol className="timeline relative space-y-2" aria-label="Roles">
                {experienceRoles.map(function renderRole(candidate) {
                    const isActive = candidate.id === roleId;

                    return (
                        <li key={candidate.id} className="relative pl-7">
                            <span
                                aria-hidden="true"
                                className={joinClasses([
                                    "timeline-dot absolute top-6 left-0 size-2.5 rounded-full border-2",
                                    isActive === true ? "border-accent bg-accent" : "border-line-strong bg-canvas",
                                ])}
                            />
                            <button
                                type="button"
                                aria-pressed={isActive}
                                className={joinClasses([
                                    "w-full cursor-pointer rounded-panel border p-4 text-left transition-colors",
                                    isActive === true
                                        ? "border-line-strong bg-canvas-raised"
                                        : "border-transparent hover:border-line hover:bg-canvas-raised/60",
                                ])}
                                onClick={function chooseRole() {
                                    setRoleId(candidate.id);
                                }}
                            >
                                <span className="flex items-center gap-2 font-mono text-[0.6875rem] tracking-[0.06em] text-muted uppercase">
                                    {candidate.period}
                                    {candidate.isCurrent === true ? (
                                        <span className="rounded-full bg-accent px-1.5 py-px text-[0.625rem] text-canvas">Now</span>
                                    ) : null}
                                </span>
                                <span className="mt-2 block font-display text-xl text-ink">{candidate.title}</span>
                                <span className="mt-1 block text-sm text-muted">
                                    {candidate.employer} · {candidate.location}
                                </span>
                            </button>
                        </li>
                    );
                })}
            </ol>
            <div>
                {areasInRole.length > 1 ? (
                    <div className="flex flex-wrap gap-2" role="group" aria-label="Area of work">
                        <FilterChip
                            isActive={activeArea === null}
                            count={role.highlights.length}
                            onClick={function showAll() {
                                setArea(null);
                            }}
                        >
                            All
                        </FilterChip>
                        {areasInRole.map(function renderAreaChip(candidate) {
                            return (
                                <FilterChip
                                    key={candidate.id}
                                    isActive={activeArea === candidate.id}
                                    count={role.highlights.filter(function inArea(highlight) {
                                        return highlight.area === candidate.id;
                                    }).length}
                                    onClick={function chooseArea() {
                                        setArea(activeArea === candidate.id ? null : candidate.id);
                                    }}
                                >
                                    {candidate.label}
                                </FilterChip>
                            );
                        })}
                    </div>
                ) : null}
                <ul key={`${role.id}-${activeArea ?? "all"}`} className="demo-block mt-5 grid gap-3 md:grid-cols-2">
                    {highlights.map(function renderHighlight(highlight) {
                        return (
                            <li key={highlight.id} className="spotlight flex flex-col rounded-panel border border-line bg-canvas-raised p-5">
                                <p className="font-mono text-[0.6875rem] tracking-[0.08em] text-accent uppercase">
                                    {getAreaLabel(highlight.area)}
                                </p>
                                <h3 className="mt-2 font-display text-lg text-ink">{highlight.title}</h3>
                                <p className="mt-2 text-sm leading-relaxed text-muted">{highlight.description}</p>
                                <div className="mt-auto pt-4">
                                    <TagList labels={highlight.technologies} />
                                    {highlight.projectId !== undefined ? (
                                        <Link
                                            to="/projects"
                                            hash={highlight.projectId}
                                            className="mt-3 inline-flex min-h-8 items-center text-sm font-semibold text-accent underline-offset-4 hover:underline"
                                        >
                                            See the project <span aria-hidden="true">&nbsp;→</span>
                                        </Link>
                                    ) : null}
                                </div>
                            </li>
                        );
                    })}
                </ul>
            </div>
        </div>
    );
}
