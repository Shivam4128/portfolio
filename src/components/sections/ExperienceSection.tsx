import { experienceSummary } from "../../content/experience.ts";
import { PageContainer } from "../layout/PageContainer.tsx";
import { Reveal } from "../ui/Reveal.tsx";
import { SectionHeading } from "../ui/SectionHeading.tsx";
import { ExperienceTimeline } from "./ExperienceTimeline.tsx";

export function ExperienceSection(props: {
    /** Section number shown as "(03)" before the title. Omit for no number. */
    index?: string;
}) {
    return (
        <section className="border-t-2 border-line-strong" aria-labelledby="experience-heading">
            <PageContainer>
                <Reveal className="py-20 sm:py-28">
                    <SectionHeading
                        id="experience-heading"
                        index={props.index}
                        eyebrow="Experience"
                        title="Where I have worked"
                        description={experienceSummary}
                    />
                    <div className="mt-10">
                        <ExperienceTimeline />
                    </div>
                </Reveal>
            </PageContainer>
        </section>
    );
}
