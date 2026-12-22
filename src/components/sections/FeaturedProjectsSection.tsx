import { useRef, useState } from "react";
import { selectedWorkContent, selectedWorkOrder } from "../../content/home.ts";
import { projects } from "../../content/projects.ts";
import type { Project } from "../../content/projects.ts";
import { joinClasses } from "../../lib/joinClasses.ts";
import { PageContainer } from "../layout/PageContainer.tsx";
import { Button } from "../ui/Button.tsx";
import { ProjectCard } from "../ui/ProjectCard.tsx";
import type { ProjectCardTone } from "../ui/ProjectCard.tsx";
import { Reveal } from "../ui/Reveal.tsx";
import { SectionHeading } from "../ui/SectionHeading.tsx";

const tones: Array<ProjectCardTone> = ["lime", "green", "yellow", "paper"];

function getTone(index: number): ProjectCardTone {
    return tones[index % tones.length] ?? "lime";
}

function getSelectedProjects(): Array<Project> {
    const selected: Array<Project> = [];

    for (const projectId of selectedWorkOrder) {
        const project = projects.find(function findProject(candidate) {
            return candidate.id === projectId;
        });

        if (project !== undefined) {
            selected.push(project);
        }
    }

    return selected;
}

const selectedProjects = getSelectedProjects();

/** Distance between the left edges of two neighbouring cards, or 0 when it cannot be measured. */
function getCardStep(scroller: HTMLElement): number {
    const first = scroller.children[0];
    const second = scroller.children[1];

    if (first === undefined || second === undefined) {
        return 0;
    }

    return second.getBoundingClientRect().left - first.getBoundingClientRect().left;
}

/** (02) Selected work: a horizontally scrolling row of coloured cards with prev/next controls. */
export function FeaturedProjectsSection() {
    const featuredProjects = selectedProjects;
    const scrollerRef = useRef<HTMLUListElement | null>(null);
    const [activeIndex, setActiveIndex] = useState(0);
    const lastIndex = featuredProjects.length - 1;

    function onScroll() {
        const scroller = scrollerRef.current;

        if (scroller === null) {
            return;
        }

        const step = getCardStep(scroller);

        if (step <= 0) {
            return;
        }

        const isAtEnd = scroller.scrollLeft + scroller.clientWidth >= scroller.scrollWidth - 2;
        const nextIndex = isAtEnd === true ? lastIndex : Math.round(scroller.scrollLeft / step);

        setActiveIndex(Math.max(0, Math.min(lastIndex, nextIndex)));
    }

    function scrollByCards(direction: number) {
        const scroller = scrollerRef.current;

        if (scroller === null) {
            return;
        }

        const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches === true;

        scroller.scrollBy({
            left: getCardStep(scroller) * direction,
            behavior: prefersReducedMotion === true ? "auto" : "smooth",
        });
    }

    function scrollToPrevious() {
        scrollByCards(-1);
    }

    function scrollToNext() {
        scrollByCards(1);
    }

    return (
        <section id="work" aria-labelledby="selected-work-heading">
            <Reveal className="py-20 sm:py-24 lg:py-28">
                <PageContainer>
                    <SectionHeading
                        id="selected-work-heading"
                        index={selectedWorkContent.index}
                        title={selectedWorkContent.title}
                        eyebrow={selectedWorkContent.note}
                    />
                </PageContainer>
                <ul
                    ref={scrollerRef}
                    className="work-scroller"
                    tabIndex={0}
                    aria-label={selectedWorkContent.scrollerLabel}
                    onScroll={onScroll}
                >
                    {featuredProjects.map(function renderProject(project, index) {
                        return (
                            <li key={project.id} className="work-slide">
                                <ProjectCard project={project} position={index + 1} tone={getTone(index)} />
                            </li>
                        );
                    })}
                </ul>
                <PageContainer>
                    <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-6">
                        <div className="flex items-center gap-5">
                            <div className="flex gap-2">
                                <button
                                    type="button"
                                    className="work-nav"
                                    aria-label={selectedWorkContent.previousLabel}
                                    disabled={activeIndex === 0}
                                    onClick={scrollToPrevious}
                                >
                                    <span aria-hidden="true">←</span>
                                </button>
                                <button
                                    type="button"
                                    className="work-nav"
                                    aria-label={selectedWorkContent.nextLabel}
                                    disabled={activeIndex === lastIndex}
                                    onClick={scrollToNext}
                                >
                                    <span aria-hidden="true">→</span>
                                </button>
                            </div>
                            <div className="flex items-center gap-2" aria-hidden="true">
                                {featuredProjects.map(function renderDot(project, index) {
                                    return (
                                        <span
                                            key={project.id}
                                            className={joinClasses(["work-dot", index === activeIndex ? "is-active" : false])}
                                        />
                                    );
                                })}
                            </div>
                        </div>
                        <Button to="/projects" variant="primary">
                            {selectedWorkContent.allProjectsAction} <span aria-hidden="true">→</span>
                        </Button>
                    </div>
                </PageContainer>
            </Reveal>
        </section>
    );
}
