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
        <section className="mt-24 sm:mt-32" aria-labelledby="skills-heading">
            <SectionHeading
                id="skills-heading"
                index="03"
                eyebrow="Skills"
                title="Tools and foundations"
                description="A working list, not a claim of equal depth in every technology. Skills marked with a count link to the projects that used them."
            />
            <div className="mt-8">
                <label className="sr-only" htmlFor="skill-search">
                    Filter skills
                </label>
                <input
                    id="skill-search"
                    type="search"
                    className="field h-12 w-full max-w-xl px-4"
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
            <hr className="rule-dashed mt-10" />
            {visibleGroups.length === 0 ? (
                <p className="py-10 text-[0.9375rem] text-muted" role="status">
                    No listed skill matches “{query}”.
                </p>
            ) : null}
            <div>
                {visibleGroups.map(function renderGroup(entry) {
                    return (
                        <section
                            key={entry.group.id}
                            className="grid gap-x-10 gap-y-6 border-b-2 border-dashed border-rule py-10 sm:grid-cols-[4rem_minmax(0,1fr)] lg:grid-cols-[4rem_minmax(0,20rem)_minmax(0,1fr)] lg:items-center lg:py-12"
                            aria-labelledby={`${entry.group.id}-heading`}
                        >
                            <span className="row-numeral hidden font-display text-5xl sm:block" aria-hidden="true">
                                {String(skillGroups.indexOf(entry.group) + 1).padStart(2, "0")}
                            </span>
                            <div className="min-w-0">
                                <h3 id={`${entry.group.id}-heading`} className="font-display text-3xl text-balance text-ink sm:text-4xl">
                                    {entry.group.title}
                                </h3>
                                {entry.group.note !== null ? (
                                    <p className="mt-3 text-sm leading-relaxed text-muted">{entry.group.note}</p>
                                ) : null}
                            </div>
                            <ul className="flex min-w-0 flex-wrap gap-2 sm:col-start-2 lg:col-start-3 lg:justify-end">
                                {entry.skills.map(function renderSkill(skill) {
                                    const projectCount = countProjectsUsing(skill);

                                    if (projectCount === 0) {
                                        return (
                                            <li key={skill} className="pill bg-canvas text-ink">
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
                                                className="skill-link pill gap-2"
                                            >
                                                {skill}
                                                <span className="tabular-nums opacity-70" aria-hidden="true">
                                                    {projectCount} →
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
