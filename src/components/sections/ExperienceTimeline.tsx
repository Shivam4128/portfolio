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

/** Role-by-role experience. Pick a role row, then narrow its work by area. */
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
        <div>
            <ol className="grid gap-4" aria-label="Roles">
                {experienceRoles.map(function renderRole(candidate, position) {
                    const isActive = candidate.id === roleId;

                    return (
                        <li key={candidate.id}>
                            <button
                                type="button"
                                aria-pressed={isActive}
                                className="role-row grid w-full cursor-pointer gap-x-8 gap-y-4 px-5 py-5 text-left sm:grid-cols-[4rem_minmax(0,1fr)] sm:items-center sm:px-8 sm:py-7 lg:grid-cols-[4rem_minmax(0,1fr)_auto]"
                                onClick={function chooseRole() {
                                    setRoleId(candidate.id);
                                }}
                            >
                                <span className="row-numeral hidden font-display text-5xl sm:block" aria-hidden="true">
                                    {String(position + 1).padStart(2, "0")}
                                </span>
                                <span className="block min-w-0">
                                    <span className="block font-display text-3xl text-balance text-ink sm:text-5xl">{candidate.title}</span>
                                    <span className="mt-3 block text-[0.9375rem] leading-relaxed text-muted">
                                        {candidate.employer} · {candidate.location}
                                    </span>
                                </span>
                                <span className="flex flex-wrap items-center gap-3 sm:col-start-2 lg:col-start-3 lg:justify-end">
                                    <span className="label-plain text-ink">{candidate.period}</span>
                                    {candidate.isCurrent === true ? (
                                        <span className="pill bg-accent py-1 text-accent-ink">Now</span>
                                    ) : null}
                                </span>
                            </button>
                        </li>
                    );
                })}
            </ol>
            <div className="mt-10">
                <p className="label-mono">
                    {role.title} · {highlights.length} of {role.highlights.length} shown
                </p>
                {areasInRole.length > 1 ? (
                    <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="Area of work">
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
                <ul key={`${role.id}-${activeArea ?? "all"}`} className="demo-block mt-6 grid gap-5 md:grid-cols-2">
                    {highlights.map(function renderHighlight(highlight) {
                        return (
                            <li key={highlight.id} className="frame flex min-w-0 flex-col bg-canvas-raised p-6 sm:p-8">
                                <p className="label-mono">{getAreaLabel(highlight.area)}</p>
                                <h3 className="mt-4 font-display text-2xl text-balance text-ink sm:text-3xl">{highlight.title}</h3>
                                <p className="mt-4 text-sm leading-relaxed text-muted">{highlight.description}</p>
                                <div className="mt-auto pt-6">
                                    <TagList labels={highlight.technologies} />
                                    {highlight.projectId !== undefined ? (
                                        <Link
                                            to="/projects"
                                            hash={highlight.projectId}
                                            className={joinClasses(["link-mono text-ink", highlight.technologies.length > 0 ? "mt-5" : false])}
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
