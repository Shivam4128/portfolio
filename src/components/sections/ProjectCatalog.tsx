import { useEffect, useState } from "react";
import { getRouteApi, useRouterState } from "@tanstack/react-router";
import { projectGroups, projects } from "../../content/projects.ts";
import type { Project, ProjectGroupId } from "../../content/projects.ts";
import { FilterChip } from "../ui/FilterChip.tsx";
import { ProjectDisclosure } from "../ui/ProjectDisclosure.tsx";
import type { ProjectTone } from "../ui/ProjectDisclosure.tsx";
import { SectionHeading } from "../ui/SectionHeading.tsx";

const routeApi = getRouteApi("/projects");

const technologyCounts = new Map<string, number>();

for (const project of projects) {
    for (const technology of project.technologies) {
        technologyCounts.set(technology, (technologyCounts.get(technology) ?? 0) + 1);
    }
}

const technologies = Array.from(technologyCounts.keys());

/** Header-strip colours that featured projects cycle through, for rhythm down the page. */
const featuredTones: Array<ProjectTone> = ["lime", "green", "yellow"];

function getSearchText(project: Project): string {
    const parts: Array<string> = [project.title, project.kind ?? "", project.summary];

    for (const technology of project.technologies) {
        parts.push(technology);
    }

    for (const section of project.sections) {
        parts.push(section.title);

        for (const paragraph of section.paragraphs ?? []) {
            parts.push(paragraph);
        }

        for (const item of section.items ?? []) {
            parts.push(item);
        }
    }

    return parts.join(" ").toLowerCase();
}

function isProjectId(value: string): boolean {
    return projects.some(function matchProject(project) {
        return project.id === value;
    });
}

export function ProjectCatalog() {
    const search = routeApi.useSearch();
    const navigate = routeApi.useNavigate();
    const hash = useRouterState({
        select: function selectHash(state) {
            return state.location.hash.replace(/^#/, "");
        },
    });
    const [query, setQuery] = useState("");
    const [expandedIds, setExpandedIds] = useState<Array<string>>(function initialExpanded() {
        const firstProject = projects[0];

        return firstProject === undefined ? [] : [firstProject.id];
    });

    const [handledHash, setHandledHash] = useState("");

    // A link such as /projects#ampere opens that project. Adjusting state during render,
    // keyed on the hash, lets the visitor still collapse it afterwards.
    if (hash !== handledHash) {
        setHandledHash(hash);

        if (isProjectId(hash) === true && expandedIds.includes(hash) === false) {
            setExpandedIds([...expandedIds, hash]);
        }
    }

    useEffect(
        function scrollToLinkedProject() {
            if (isProjectId(hash) === false) {
                return;
            }

            function scrollToProject() {
                // Instant: a smooth scroll restarted on every layout change never arrives.
                document.getElementById(hash)?.scrollIntoView({
                    block: "start",
                    behavior: "instant",
                });
            }

            // The router has already tried to scroll; repeat once the panel has its full height.
            const frame = window.requestAnimationFrame(scrollToProject);

            // Demos above the target load lazily and push it down afterwards. Follow the target
            // while the page is still settling, and stop as soon as the visitor takes over.
            const observer = new ResizeObserver(scrollToProject);
            observer.observe(document.body);

            function stopFollowing() {
                observer.disconnect();
            }

            const timeout = window.setTimeout(stopFollowing, 3000);
            window.addEventListener("wheel", stopFollowing, { passive: true });
            window.addEventListener("touchstart", stopFollowing, { passive: true });
            window.addEventListener("keydown", stopFollowing);

            return function cancel() {
                window.cancelAnimationFrame(frame);
                window.clearTimeout(timeout);
                stopFollowing();
                window.removeEventListener("wheel", stopFollowing);
                window.removeEventListener("touchstart", stopFollowing);
                window.removeEventListener("keydown", stopFollowing);
            };
        },
        [hash],
    );

    const normalizedQuery = query.trim().toLowerCase();
    const visibleProjects = projects.filter(function keepVisible(project) {
        if (search.group !== undefined && project.group !== search.group) {
            return false;
        }

        if (search.tech !== undefined && project.technologies.includes(search.tech) === false) {
            return false;
        }

        return normalizedQuery.length === 0 || getSearchText(project).includes(normalizedQuery) === true;
    });
    const hasFilters = search.group !== undefined || search.tech !== undefined || normalizedQuery.length > 0;
    const allVisibleExpanded = visibleProjects.length > 0 && visibleProjects.every(function isExpanded(project) {
        return expandedIds.includes(project.id);
    });

    function setGroup(group: ProjectGroupId | undefined) {
        void navigate({
            search: function updateSearch(previous) {
                return { ...previous, group: group };
            },
            replace: true,
            resetScroll: false,
        });
    }

    function setTechnology(technology: string | undefined) {
        void navigate({
            search: function updateSearch(previous) {
                return { ...previous, tech: technology };
            },
            replace: true,
            resetScroll: false,
        });
    }

    function clearFilters() {
        setQuery("");
        void navigate({
            search: {},
            replace: true,
            resetScroll: false,
        });
    }

    function toggleProject(projectId: string) {
        setExpandedIds(function toggle(current) {
            return current.includes(projectId) === true
                ? current.filter(function removeId(id) {
                    return id !== projectId;
                })
                : [...current, projectId];
        });
    }

    function toggleAll() {
        if (allVisibleExpanded === true) {
            setExpandedIds([]);
            return;
        }

        setExpandedIds(projects.map(function getId(project) {
            return project.id;
        }));
    }

    return (
        <div className="mt-12 sm:mt-16">
            <div className="frame bg-canvas-raised p-5 sm:p-8" role="search" aria-label="Filter projects">
                <label className="label-mono block" htmlFor="project-search">
                    Search projects
                </label>
                <input
                    id="project-search"
                    type="search"
                    className="project-search mt-3"
                    placeholder="Try “dashboards”, “Remix”, or “latency”"
                    value={query}
                    onChange={function onChange(event) {
                        setQuery(event.target.value);
                    }}
                />
                <hr className="rule-dashed mt-7" />
                <div className="mt-6 grid gap-7 lg:grid-cols-[auto_minmax(0,1fr)] lg:gap-12">
                    <fieldset className="min-w-0">
                        <legend className="label-mono">Type of work</legend>
                        <div className="mt-3 flex flex-wrap gap-2 lg:max-w-xs">
                            <FilterChip
                                isActive={search.group === undefined}
                                count={projects.length}
                                onClick={function showAll() {
                                    setGroup(undefined);
                                }}
                            >
                                All
                            </FilterChip>
                            {projectGroups.map(function renderGroupChip(group) {
                                return (
                                    <FilterChip
                                        key={group.id}
                                        isActive={search.group === group.id}
                                        count={projects.filter(function inGroup(project) {
                                            return project.group === group.id;
                                        }).length}
                                        onClick={function chooseGroup() {
                                            setGroup(search.group === group.id ? undefined : group.id);
                                        }}
                                    >
                                        {group.title}
                                    </FilterChip>
                                );
                            })}
                        </div>
                    </fieldset>
                    <fieldset className="min-w-0">
                        <legend className="label-mono">Technology</legend>
                        <div className="mt-3 flex flex-wrap gap-2">
                            {technologies.map(function renderTechnologyChip(technology) {
                                return (
                                    <FilterChip
                                        key={technology}
                                        isActive={search.tech === technology}
                                        count={technologyCounts.get(technology)}
                                        onClick={function chooseTechnology() {
                                            setTechnology(search.tech === technology ? undefined : technology);
                                        }}
                                    >
                                        {technology}
                                    </FilterChip>
                                );
                            })}
                        </div>
                    </fieldset>
                </div>
            </div>
            <div className="mt-6 flex flex-wrap items-center justify-between gap-x-6 gap-y-2">
                <p className="label-plain flex flex-wrap items-center gap-x-3 gap-y-1 text-muted" role="status">
                    <span>
                        Showing {visibleProjects.length} of {projects.length} projects
                    </span>
                    {hasFilters === true ? (
                        <button type="button" className="text-action" onClick={clearFilters}>
                            Clear filters
                        </button>
                    ) : null}
                </p>
                {visibleProjects.length > 0 ? (
                    <button type="button" className="text-action" onClick={toggleAll}>
                        {allVisibleExpanded === true ? "Collapse all" : "Expand all"}
                    </button>
                ) : null}
            </div>
            {visibleProjects.length === 0 ? (
                <div className="mt-8 rounded-panel border-2 border-dashed border-line-strong px-6 py-14 text-center">
                    <p className="font-display text-3xl text-ink sm:text-4xl">No projects match those filters.</p>
                    <p className="mt-4 text-[0.9375rem] text-muted">Try a broader search, or clear the filters to see everything.</p>
                </div>
            ) : null}
            <div className="mt-16 space-y-20 sm:mt-20 sm:space-y-28">
                {projectGroups.map(function renderGroup(group, groupIndex) {
                    const groupProjects = visibleProjects.filter(function inGroup(project) {
                        return project.group === group.id;
                    });

                    if (groupProjects.length === 0) {
                        return null;
                    }

                    return (
                        <section key={group.id} aria-labelledby={`${group.id}-work-heading`}>
                            <SectionHeading
                                id={`${group.id}-work-heading`}
                                index={String(groupIndex + 1).padStart(2, "0")}
                                title={group.title}
                                eyebrow={`${groupProjects.length} ${groupProjects.length === 1 ? "project" : "projects"}`}
                                description={group.description}
                            />
                            <div className="mt-10 grid gap-6">
                                {groupProjects.map(function renderProject(project) {
                                    const position = projects.indexOf(project);

                                    return (
                                        <ProjectDisclosure
                                            key={project.id}
                                            project={project}
                                            index={position + 1}
                                            tone={project.featured === true ? featuredTones[position % featuredTones.length] ?? "plain" : "plain"}
                                            isExpanded={expandedIds.includes(project.id)}
                                            onToggle={toggleProject}
                                        />
                                    );
                                })}
                            </div>
                        </section>
                    );
                })}
            </div>
        </div>
    );
}
