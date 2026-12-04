import { getProjectsByGroup, projectGroups } from "../../content/projects.ts";
import { ProjectCard } from "../ui/ProjectCard.tsx";
import { SectionHeading } from "../ui/SectionHeading.tsx";

export function ProjectCatalog() {
    return (
        <div className="mt-16 space-y-16">
            {projectGroups.map(function renderGroup(group) {
                const groupProjects = getProjectsByGroup(group.id);

                return (
                    <section key={group.id} aria-labelledby={`${group.id}-work-heading`}>
                        <SectionHeading
                            id={`${group.id}-work-heading`}
                            title={group.title}
                            description={group.description}
                        />
                        <div className="mt-8 grid gap-10">
                            {groupProjects.map(function renderProject(project) {
                                return <ProjectCard key={project.id} project={project} detail="full" />;
                            })}
                        </div>
                    </section>
                );
            })}
        </div>
    );
}
