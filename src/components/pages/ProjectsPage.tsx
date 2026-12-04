import { PageContainer } from "../layout/PageContainer.tsx";
import { ProjectCatalog } from "../sections/ProjectCatalog.tsx";

export function ProjectsPage() {
    return (
        <PageContainer>
            <div className="py-16 sm:py-24">
                <p className="text-sm font-semibold text-accent">Work</p>
                <h1 className="mt-3 max-w-3xl font-serif text-5xl text-balance text-ink">Projects</h1>
                <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted">
                    Case studies and earlier product work. Where a usage figure appears, it is a historical resume
                    figure, not a live metric.
                </p>
                <ProjectCatalog />
            </div>
        </PageContainer>
    );
}
