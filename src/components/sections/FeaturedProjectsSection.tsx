import { selectedWorkContent, selectedWorkOrder } from "../../content/home.ts";
import { projects } from "../../content/projects.ts";
import type { Project } from "../../content/projects.ts";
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

/** (02) Selected work: a grid of coloured cards, two across on wide screens. */
export function FeaturedProjectsSection() {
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
                    <ul className="work-grid" aria-label={selectedWorkContent.scrollerLabel}>
                        {selectedProjects.map(function renderProject(project, index) {
                            return (
                                <li key={project.id} className="work-grid-item">
                                    <ProjectCard project={project} position={index + 1} tone={getTone(index)} />
                                </li>
                            );
                        })}
                    </ul>
                    <div className="mt-10 flex justify-end">
                        <Button to="/projects" variant="primary">
                            {selectedWorkContent.allProjectsAction} <span aria-hidden="true">→</span>
                        </Button>
                    </div>
                </PageContainer>
            </Reveal>
        </section>
    );
}
