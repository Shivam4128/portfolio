import { heroContent } from "../../content/home.ts";
import { profile } from "../../content/portfolio.ts";
import { PageContainer } from "../layout/PageContainer.tsx";
import { LayerStack } from "../three/LayerStack.tsx";
import { Button } from "../ui/Button.tsx";

export function HeroSection() {
    return (
        <section className="relative">
            <PageContainer>
                <div className="grid gap-x-10 gap-y-12 pt-10 pb-16 sm:pt-14 sm:pb-20 lg:grid-cols-[minmax(0,1fr)_minmax(0,23rem)] lg:items-end lg:pt-16 lg:pb-24">
                    <div className="hero-copy">
                        <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                            <p className="label-plain font-medium text-muted">{heroContent.metaRole}</p>
                            <p className="label-plain font-medium text-muted">{heroContent.metaLocation}</p>
                        </div>
                        <hr className="rule-dashed mt-5" />
                        <h1 className="hero-name font-display text-ink" aria-label={profile.name}>
                            <span className="hero-name-line" aria-hidden="true">
                                {heroContent.firstName}
                            </span>
                            <span className="hero-name-line hero-name-line-indent" aria-hidden="true">
                                {heroContent.lastName}
                            </span>
                            <span className="hero-badge" aria-hidden="true">
                                {heroContent.badge}
                            </span>
                        </h1>
                        <div className="mt-10 flex flex-wrap gap-3 sm:mt-12">
                            <Button to="/projects" variant="primary">
                                {heroContent.primaryAction} <span aria-hidden="true">→</span>
                            </Button>
                            <Button to="/about" variant="secondary">
                                {heroContent.secondaryAction}
                            </Button>
                        </div>
                    </div>
                    <LayerStack />
                </div>
            </PageContainer>
        </section>
    );
}
