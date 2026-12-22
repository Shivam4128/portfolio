import { heroSocialLinks, profile } from "../../content/portfolio.ts";
import { PageContainer } from "../layout/PageContainer.tsx";
import { LayerStack } from "../three/LayerStack.tsx";
import { Button } from "../ui/Button.tsx";
import { CommandPaletteTrigger } from "../ui/CommandPaletteTrigger.tsx";
import { SocialLinks } from "../ui/SocialLinks.tsx";

export function HeroSection() {
    return (
        <section className="hero-section relative overflow-hidden">
            <PageContainer>
                <div className="grid gap-10 py-14 sm:py-20 lg:grid-cols-[minmax(0,1fr)_minmax(0,30rem)] lg:items-center lg:gap-14 lg:py-24">
                    <div>
                        <p className="inline-flex items-center gap-3 rounded-full border border-line bg-canvas-raised/70 py-1.5 pr-4 pl-3 font-mono text-xs tracking-[0.06em] text-muted uppercase backdrop-blur-sm">
                            <span className="status-dot" aria-hidden="true" />
                            {profile.title}
                            <span aria-hidden="true">/</span>
                            {profile.location}
                        </p>
                        <h1 className="mt-7 font-display text-6xl leading-[0.92] text-ink sm:text-7xl lg:text-[5.5rem]">
                            {profile.name}
                        </h1>
                        <p className="mt-6 max-w-xl font-display text-2xl leading-tight text-balance text-ink sm:text-3xl">
                            {profile.headline}
                        </p>
                        <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted">{profile.supportingLine}</p>
                        <div className="mt-9 flex flex-wrap gap-3">
                            <Button to="/projects" variant="primary">
                                View projects <span aria-hidden="true">→</span>
                            </Button>
                            <Button to="/about" hash="contact" variant="secondary">
                                Get in touch
                            </Button>
                        </div>
                        <div className="mt-8">
                            <SocialLinks links={heroSocialLinks} />
                        </div>
                        <div className="mt-6 hidden md:block">
                            <CommandPaletteTrigger variant="hero" />
                        </div>
                    </div>
                    <LayerStack />
                </div>
            </PageContainer>
        </section>
    );
}
