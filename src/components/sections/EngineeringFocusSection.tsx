import { engineeringFocus } from "../../content/portfolio.ts";
import { PageContainer } from "../layout/PageContainer.tsx";
import { SectionHeading } from "../ui/SectionHeading.tsx";

export function EngineeringFocusSection() {
    return (
        <section className="border-t border-line" aria-labelledby="engineering-focus-heading">
            <PageContainer>
                <div className="py-16 sm:py-24">
                    <SectionHeading id="engineering-focus-heading" eyebrow="Focus" title="Engineering focus" />
                    <div className="mt-10 grid gap-5 sm:grid-cols-2">
                        {engineeringFocus.map(function renderFocus(item) {
                            return (
                                <article key={item.id} className="focus-card rounded-panel border border-line bg-canvas-raised p-6">
                                    <span className="text-sm font-semibold text-accent">0{engineeringFocus.indexOf(item) + 1}</span>
                                    <h3 className="mt-5 font-serif text-2xl text-ink">{item.title}</h3>
                                    <p className="mt-3 leading-relaxed text-muted">{item.description}</p>
                                </article>
                            );
                        })}
                    </div>
                </div>
            </PageContainer>
        </section>
    );
}
