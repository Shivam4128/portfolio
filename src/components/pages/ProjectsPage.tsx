import { projects } from "../../content/projects.ts";
import { PageContainer } from "../layout/PageContainer.tsx";
import { ProjectCatalog } from "../sections/ProjectCatalog.tsx";

export function ProjectsPage() {
    return (
        <PageContainer>
            <div className="pt-12 pb-20 sm:pt-16 sm:pb-28">
                <div className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2">
                    <p className="label-mono">Work</p>
                    <p className="label-mono">{projects.length} projects</p>
                </div>
                <hr className="rule-dashed mt-5" />
                <h1 className="projects-title mt-8 font-display text-ink sm:mt-10">Projects</h1>
                <p className="mt-8 max-w-2xl text-[0.9375rem] leading-relaxed text-muted sm:mt-10">
                    Case studies and earlier product work. Where a usage figure appears, it is a historical resume
                    figure, not a live metric.
                </p>
                <ProjectCatalog />
            </div>
        </PageContainer>
    );
}
