import { experienceSummary } from "../../content/experience.ts";
import { PageContainer } from "../layout/PageContainer.tsx";
import { Reveal } from "../ui/Reveal.tsx";
import { SectionHeading } from "../ui/SectionHeading.tsx";
import { ExperienceTimeline } from "./ExperienceTimeline.tsx";

export function ExperienceSection() {
    return (
        <section className="border-t border-line" aria-labelledby="experience-heading">
            <PageContainer>
                <Reveal className="py-16 sm:py-24">
                    <SectionHeading id="experience-heading" eyebrow="Experience" title="Where I have worked" description={experienceSummary} />
                    <div className="mt-10">
                        <ExperienceTimeline />
                    </div>
                </Reveal>
            </PageContainer>
        </section>
    );
}
