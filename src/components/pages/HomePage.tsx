import { ContactSection } from "../sections/ContactSection.tsx";
import { EngineeringFocusSection } from "../sections/EngineeringFocusSection.tsx";
import { ExperienceSection } from "../sections/ExperienceSection.tsx";
import { FeaturedProjectsSection } from "../sections/FeaturedProjectsSection.tsx";
import { HeroSection } from "../sections/HeroSection.tsx";

export function HomePage() {
    return (
        <>
            <HeroSection />
            <FeaturedProjectsSection />
            <EngineeringFocusSection />
            <ExperienceSection />
            <ContactSection variant="invitation" />
        </>
    );
}
