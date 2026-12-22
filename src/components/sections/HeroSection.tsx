import { heroContent } from "../../content/home.ts";
import { footerSocialLinks, profile } from "../../content/portfolio.ts";
import { RequestFlow } from "../illustrations/RequestFlow.tsx";
import { PageContainer } from "../layout/PageContainer.tsx";
import { Button } from "../ui/Button.tsx";

/** Hero: the full name (one line from tablet up, two on phones), then the introduction beside the request-flow illustration. */
export function HeroSection() {
    return (
        <section className="relative">
            <PageContainer>
                <div className="pt-8 pb-16 sm:pt-10 sm:pb-20 lg:pt-10 lg:pb-24">
                    <div className="hero-copy">
                        <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                            <p className="label-plain font-medium text-muted">{heroContent.metaRole}</p>
                            <p className="label-plain font-medium text-muted">{heroContent.metaLocation}</p>
                        </div>
                        <hr className="rule-dashed mt-5" />
                        <h1 className="hero-name font-display text-ink" aria-label={profile.name}>
                            <span className="hero-name-line" aria-hidden="true">
                                {heroContent.firstName}
                            </span>{" "}
                            <span className="hero-name-line" aria-hidden="true">
                                {heroContent.lastName}
                            </span>
                            <span className="hero-badge" aria-hidden="true">
                                {heroContent.badge}
                            </span>
                        </h1>
                    </div>
                    <div className="mt-8 grid gap-x-12 gap-y-10 lg:mt-10 lg:grid-cols-[minmax(0,6fr)_minmax(0,5fr)] lg:items-stretch">
                        <div className="flex flex-col gap-8">
                            <p className="max-w-lg text-lg leading-relaxed text-ink sm:text-xl">{heroContent.intro}</p>
                            <div className="flex flex-wrap gap-3">
                                <Button to="/projects" variant="primary">
                                    {heroContent.primaryAction} <span aria-hidden="true">→</span>
                                </Button>
                                <Button to="/about" variant="secondary">
                                    {heroContent.secondaryAction}
                                </Button>
                            </div>
                            <dl className="mt-auto border-t-2 border-dashed border-rule">
                                {heroContent.facts.map(function renderFact(fact) {
                                    return (
                                        <div key={fact.id} className="flex items-baseline gap-5 border-b-2 border-dashed border-rule py-3.5">
                                            <dt className="label-plain w-14 shrink-0 text-muted">{fact.label}</dt>
                                            <dd className="min-w-0 text-[0.9375rem] leading-snug text-ink">{fact.value}</dd>
                                        </div>
                                    );
                                })}
                            </dl>
                            <ul className="flex flex-wrap gap-x-6 gap-y-2">
                                {footerSocialLinks.map(function renderLink(link) {
                                    return (
                                        <li key={link.label}>
                                            <a
                                                href={link.href}
                                                target="_blank"
                                                rel="noreferrer noopener"
                                                className="label-plain border-b-2 border-line-strong pb-0.5 text-ink hover:text-accent-text"
                                            >
                                                {link.label} <span aria-hidden="true">↗</span>
                                                <span className="sr-only"> (opens in a new tab)</span>
                                            </a>
                                        </li>
                                    );
                                })}
                            </ul>
                        </div>
                        <RequestFlow />
                    </div>
                </div>
            </PageContainer>
        </section>
    );
}
