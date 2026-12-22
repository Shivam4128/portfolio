import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { projects } from "../../content/projects.ts";
import { skillGroups } from "../../content/skills.ts";
import { FilterChip } from "../ui/FilterChip.tsx";
import { SectionHeading } from "../ui/SectionHeading.tsx";

function countProjectsUsing(skill: string): number {
    return projects.filter(function usesSkill(project) {
        return project.technologies.includes(skill);
    }).length;
}

export function SkillsSection() {
    const [activeGroupId, setActiveGroupId] = useState<string | null>(null);
    const [query, setQuery] = useState("");
    const normalizedQuery = query.trim().toLowerCase();

    const visibleGroups = skillGroups
        .filter(function keepGroup(group) {
            return activeGroupId === null || group.id === activeGroupId;
        })
        .map(function filterSkills(group) {
            return {
                group: group,
                skills: group.skills.filter(function matchSkill(skill) {
                    return normalizedQuery.length === 0 || skill.toLowerCase().includes(normalizedQuery);
                }),
            };
        })
        .filter(function keepNonEmpty(entry) {
            return entry.skills.length > 0;
        });

    return (
        <section className="mt-20" aria-labelledby="skills-heading">
            <SectionHeading
                id="skills-heading"
                eyebrow="Skills"
                title="Tools and foundations"
                description="A working list, not a claim of equal depth in every technology. Skills marked with a count link to the projects that used them."
            />
            <div className="mt-8 max-w-3xl">
                <label className="sr-only" htmlFor="skill-search">
                    Filter skills
                </label>
                <input
                    id="skill-search"
                    type="search"
                    className="h-12 w-full rounded-xl border border-line-strong bg-canvas-raised px-4 text-ink placeholder:text-muted/70 focus:border-accent focus:ring-4 focus:ring-accent/10 focus:outline-none"
                    placeholder="Filter skills, e.g. “React” or “SQL”"
                    value={query}
                    onChange={function onChange(event) {
                        setQuery(event.target.value);
                    }}
                />
                <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="Skill category">
                    <FilterChip
                        isActive={activeGroupId === null}
                        onClick={function showAll() {
                            setActiveGroupId(null);
                        }}
                    >
                        All
                    </FilterChip>
                    {skillGroups.map(function renderGroupChip(group) {
                        return (
                            <FilterChip
                                key={group.id}
                                isActive={activeGroupId === group.id}
                                onClick={function chooseGroup() {
                                    setActiveGroupId(activeGroupId === group.id ? null : group.id);
                                }}
                            >
                                {group.title}
                            </FilterChip>
                        );
                    })}
                </div>
            </div>
            {visibleGroups.length === 0 ? (
                <p className="mt-8 text-muted" role="status">
                    No listed skill matches “{query}”.
                </p>
            ) : null}
            <div className="mt-8 grid gap-8 sm:grid-cols-2">
                {visibleGroups.map(function renderGroup(entry) {
                    return (
                        <section key={entry.group.id} aria-labelledby={`${entry.group.id}-heading`}>
                            <h3 id={`${entry.group.id}-heading`} className="text-base font-semibold text-ink">
                                {entry.group.title}
                            </h3>
                            {entry.group.note !== null ? <p className="mt-1 text-sm text-muted">{entry.group.note}</p> : null}
                            <ul className="mt-3 flex flex-wrap gap-2">
                                {entry.skills.map(function renderSkill(skill) {
                                    const projectCount = countProjectsUsing(skill);

                                    if (projectCount === 0) {
                                        return (
                                            <li key={skill} className="rounded-full border border-line bg-canvas px-3 py-1 text-sm text-ink">
                                                {skill}
                                            </li>
                                        );
                                    }

                                    return (
                                        <li key={skill}>
                                            <Link
                                                to="/projects"
                                                search={{
                                                    tech: skill,
                                                }}
                                                className="skill-link inline-flex items-center gap-2 rounded-full border border-line-strong bg-canvas-raised px-3 py-1 text-sm font-semibold text-ink hover:border-accent hover:text-accent"
                                            >
                                                {skill}
                                                <span className="text-xs text-muted tabular-nums" aria-hidden="true">
                                                    {projectCount}
                                                </span>
                                                <span className="sr-only">
                                                    , used in {projectCount} {projectCount === 1 ? "project" : "projects"}
                                                </span>
                                            </Link>
                                        </li>
                                    );
                                })}
                            </ul>
                        </section>
                    );
                })}
            </div>
        </section>
    );
}
