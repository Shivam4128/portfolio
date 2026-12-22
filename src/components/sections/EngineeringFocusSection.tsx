import { engineeringFocus } from "../../content/portfolio.ts";
import { PageContainer } from "../layout/PageContainer.tsx";
import { Reveal } from "../ui/Reveal.tsx";
import { SectionHeading } from "../ui/SectionHeading.tsx";

export function EngineeringFocusSection() {
    return (
        <section className="border-t border-line" aria-labelledby="engineering-focus-heading">
            <PageContainer>
                <Reveal className="py-16 sm:py-24">
                    <SectionHeading id="engineering-focus-heading" eyebrow="Focus" title="Engineering focus" />
                    <div className="mt-10 grid gap-5 sm:grid-cols-2">
                        {engineeringFocus.map(function renderFocus(item) {
                            return (
                                <article key={item.id} className="focus-card spotlight rounded-panel border border-line bg-canvas-raised p-6">
                                    <span className="font-mono text-xs text-accent">0{engineeringFocus.indexOf(item) + 1}</span>
                                    <h3 className="mt-5 font-display text-2xl text-ink">{item.title}</h3>
                                    <p className="mt-3 leading-relaxed text-muted">{item.description}</p>
                                </article>
                            );
                        })}
                    </div>
                </Reveal>
            </PageContainer>
        </section>
    );
}
