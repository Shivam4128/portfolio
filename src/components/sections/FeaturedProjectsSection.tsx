import { getFeaturedProjects } from "../../content/projects.ts";
import { ampereFiguresCaption } from "../../content/ampere.ts";
import { AmpereVolumeChart } from "../demos/AmpereFigures.tsx";
import { PageContainer } from "../layout/PageContainer.tsx";
import { Button } from "../ui/Button.tsx";
import { ProjectCard } from "../ui/ProjectCard.tsx";
import { Reveal } from "../ui/Reveal.tsx";
import { SectionHeading } from "../ui/SectionHeading.tsx";

export function FeaturedProjectsSection() {
    const featuredProjects = getFeaturedProjects();

    return (
        <section className="border-t border-line" aria-labelledby="selected-work-heading">
            <PageContainer>
                <Reveal className="py-16 sm:py-24">
                    <SectionHeading
                        id="selected-work-heading"
                        eyebrow="Selected work"
                        title="Product systems and frontend architecture"
                        description="Ampere and the configuration-driven frontend platform come first. Usage figures are historical resume figures."
                    />
                    {featuredProjects[0] !== undefined ? (
                        <div className="mt-10">
                            <ProjectCard
                                project={featuredProjects[0]}
                                visual={
                                    <div>
                                        <p className="mb-3 px-2 font-mono text-[0.6875rem] tracking-[0.08em] text-muted uppercase">
                                            {ampereFiguresCaption}
                                        </p>
                                        <AmpereVolumeChart />
                                    </div>
                                }
                            />
                        </div>
                    ) : null}
                    <div className="mt-5 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
                        {featuredProjects.slice(1).map(function renderProject(project) {
                            return <ProjectCard key={project.id} project={project} />;
                        })}
                    </div>
                    <div className="mt-10">
                        <Button to="/projects" variant="secondary">
                            Browse and filter all projects
                        </Button>
                    </div>
                </Reveal>
            </PageContainer>
        </section>
    );
}
