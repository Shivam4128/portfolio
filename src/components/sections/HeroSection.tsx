import { heroSocialLinks, profile } from "../../content/portfolio.ts";
import { PageContainer } from "../layout/PageContainer.tsx";
import { Button } from "../ui/Button.tsx";
import { SocialLinks } from "../ui/SocialLinks.tsx";

export function HeroSection() {
    return (
        <section className="hero-section relative overflow-hidden">
            <div className="hero-glow hero-glow-one" aria-hidden="true" />
            <div className="hero-glow hero-glow-two" aria-hidden="true" />
            <PageContainer>
                <div className="grid gap-12 py-16 sm:py-24 lg:grid-cols-[minmax(0,1fr)_18rem] lg:items-end lg:gap-20 lg:py-32">
                    <div>
                    <p className="eyebrow"><span className="status-dot" aria-hidden="true" /> {profile.title} <span aria-hidden="true">·</span> {profile.location}
                    </p>
                    <h1 className="mt-5 max-w-4xl font-serif text-5xl leading-[0.98] tracking-[-0.04em] text-balance text-ink sm:text-7xl lg:text-8xl">
                        {profile.name}
                    </h1>
                    <p className="mt-6 max-w-2xl font-serif text-2xl text-balance leading-snug text-ink sm:text-3xl">
                        {profile.headline}
                    </p>
                    <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted">{profile.supportingLine}</p>
                    <div className="mt-9 flex flex-wrap gap-3">
                        <Button to="/projects" variant="primary">
                            View projects <span aria-hidden="true">↗</span>
                        </Button>
                        <Button to="/about" hash="contact" variant="secondary">
                            Get in touch
                        </Button>
                    </div>
                    <div className="mt-8">
                        <SocialLinks links={heroSocialLinks} />
                    </div>
                    </div>
                    <aside className="hero-note rounded-panel border border-line bg-canvas-raised/80 p-5 shadow-panel backdrop-blur-sm">
                        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-muted">Currently focused on</p>
                        <p className="mt-4 font-serif text-2xl leading-tight text-ink">Systems that make complex work feel simple.</p>
                        <div className="mt-6 flex items-center gap-3 border-t border-line pt-4 text-sm text-muted">
                            <span className="h-2 w-2 rounded-full bg-accent" aria-hidden="true" />
                            React · TypeScript · Product systems
                        </div>
                    </aside>
                </div>
            </PageContainer>
        </section>
    );
}
