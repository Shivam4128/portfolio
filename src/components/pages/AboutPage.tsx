import { experienceSummary } from "../../content/experience.ts";
import { PageContainer } from "../layout/PageContainer.tsx";
import { CredentialsSection, IntroductionSection } from "../sections/BackgroundSection.tsx";
import { ContactSection } from "../sections/ContactSection.tsx";
import { ExperienceTimeline } from "../sections/ExperienceTimeline.tsx";
import { SkillsSection } from "../sections/SkillsSection.tsx";
import { SectionHeading } from "../ui/SectionHeading.tsx";

export function AboutPage() {
    return (
        <>
            <PageContainer>
                <div className="py-16 sm:py-24">
                    <p className="label-mono">Profile</p>
                    <h1 className="mt-3 font-display text-5xl text-balance text-ink">About</h1>
                    <IntroductionSection />
                    <section className="mt-20" aria-labelledby="about-experience-heading">
                        <SectionHeading id="about-experience-heading" eyebrow="Experience" title="Where I have worked" description={experienceSummary} />
                        <div className="mt-10">
                            <ExperienceTimeline />
                        </div>
                    </section>
                    <CredentialsSection />
                    <SkillsSection />
                </div>
            </PageContainer>
            <ContactSection variant="form" />
        </>
    );
}
