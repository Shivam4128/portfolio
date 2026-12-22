import { experienceSummary } from "../../content/experience.ts";
import { profile } from "../../content/portfolio.ts";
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
                <div className="pt-12 pb-20 sm:pt-16 sm:pb-28">
                    <div className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2">
                        <p className="label-mono">Profile</p>
                        <p className="label-mono">
                            {profile.title} · {profile.location}
                        </p>
                    </div>
                    <hr className="rule-dashed mt-5" />
                    <h1 className="about-title mt-8 font-display text-ink sm:mt-10">About</h1>
                    <IntroductionSection />
                    <section className="mt-24 sm:mt-32" aria-labelledby="about-experience-heading">
                        <SectionHeading
                            id="about-experience-heading"
                            index="01"
                            eyebrow="Experience"
                            title="Where I have worked"
                            description={experienceSummary}
                        />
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
