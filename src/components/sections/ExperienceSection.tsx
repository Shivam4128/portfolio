import { publicExperience } from "../../content/experience.ts";
import { PageContainer } from "../layout/PageContainer.tsx";
import { Button } from "../ui/Button.tsx";
import { Reveal } from "../ui/Reveal.tsx";
import { SectionHeading } from "../ui/SectionHeading.tsx";

export function ExperienceSection() {
    return (
        <section className="border-t border-line" aria-labelledby="experience-heading">
            <PageContainer>
                <Reveal className="py-16 sm:py-24">
                    <SectionHeading id="experience-heading" title="Experience" />
                    <div className="experience-panel mt-8 max-w-3xl rounded-panel border border-line bg-canvas-raised p-6 sm:p-8">
                        <div className="flex flex-wrap items-baseline justify-between gap-3">
                            <div>
                                <h3 className="font-display text-3xl text-ink">{publicExperience.title}</h3>
                                <p className="mt-2 text-base font-semibold text-ink">{publicExperience.employer}</p>
                            </div>
                            <span className="rounded-full border border-line px-3 py-1 text-xs font-semibold uppercase tracking-[0.12em] text-muted">Experience</span>
                        </div>
                        <p className="mt-4 leading-relaxed text-muted">{publicExperience.summary}</p>
                        <div className="mt-8">
                            <Button to="/about" variant="secondary">
                                Background and education
                            </Button>
                        </div>
                    </div>
                </Reveal>
            </PageContainer>
        </section>
    );
}
