import { PageContainer } from "../layout/PageContainer.tsx";
import { BackgroundSection } from "../sections/BackgroundSection.tsx";
import { ContactSection } from "../sections/ContactSection.tsx";
import { SkillsSection } from "../sections/SkillsSection.tsx";

export function AboutPage() {
    return (
        <>
            <PageContainer>
                <div className="py-16 sm:py-24">
                    <p className="label-mono">Profile</p>
                    <h1 className="mt-3 font-display text-5xl text-balance text-ink">About</h1>
                    <BackgroundSection />
                    <SkillsSection />
                </div>
            </PageContainer>
            <ContactSection variant="form" />
        </>
    );
}
