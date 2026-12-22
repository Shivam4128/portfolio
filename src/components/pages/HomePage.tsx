import { BeforeAfterSection } from "../sections/BeforeAfterSection.tsx";
import { FeaturedProjectsSection } from "../sections/FeaturedProjectsSection.tsx";
import { HeroSection } from "../sections/HeroSection.tsx";
import { ImpactStrip } from "../sections/ImpactStrip.tsx";
import { ManifestoSection } from "../sections/ManifestoSection.tsx";
import { ProcessSection } from "../sections/ProcessSection.tsx";
import { StackSection } from "../sections/StackSection.tsx";

export function HomePage() {
    return (
        <>
            <HeroSection />
            <ImpactStrip />
            <StackSection />
            <ManifestoSection />
            <FeaturedProjectsSection />
            <BeforeAfterSection />
            <ProcessSection />
        </>
    );
}
