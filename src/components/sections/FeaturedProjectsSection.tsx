import { getFeaturedProjects } from "../../content/projects.ts";
import { PageContainer } from "../layout/PageContainer.tsx";
import { ProjectCard } from "../ui/ProjectCard.tsx";
import { SectionHeading } from "../ui/SectionHeading.tsx";

export function FeaturedProjectsSection() {
    const featuredProjects = getFeaturedProjects();

    return (
        <section className="border-t border-line" aria-labelledby="selected-work-heading">
            <PageContainer>
                <div className="py-16 sm:py-24">
                    <SectionHeading
                        id="selected-work-heading"
                        eyebrow="Selected work"
                        title="Product systems and frontend architecture"
                        description="Ampere and the configuration-driven frontend platform come first. Usage figures are historical resume figures."
                    />
                    {featuredProjects[0] !== undefined ? (
                        <div className="mt-10">
                            <ProjectCard project={featuredProjects[0]} detail="summary" />
                        </div>
                    ) : null}
                    <div className="mt-5 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
                        {featuredProjects.slice(1).map(function renderProject(project) {
                            return <ProjectCard key={project.id} project={project} detail="summary" />;
                        })}
                    </div>
                </div>
            </PageContainer>
        </section>
    );
}
