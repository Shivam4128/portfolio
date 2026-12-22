import { architectureLayers, architecturePrinciple } from "../../content/architecture.ts";
import { processContent } from "../../content/home.ts";
import { PageContainer } from "../layout/PageContainer.tsx";
import { Button } from "../ui/Button.tsx";
import { Reveal } from "../ui/Reveal.tsx";
import { SectionHeading } from "../ui/SectionHeading.tsx";

/** (03) How I build: the four architecture layers as numbered circles on one dashed line. */
export function ProcessSection() {
    return (
        <section id="process" aria-labelledby="process-heading">
            <PageContainer>
                <Reveal className="py-20 sm:py-24 lg:py-28">
                    <SectionHeading
                        id="process-heading"
                        index={processContent.index}
                        title={processContent.title}
                        eyebrow={processContent.note}
                        description={architecturePrinciple.description}
                    />
                    <ol className="process-grid mt-14 sm:mt-16">
                        {architectureLayers.map(function renderLayer(layer, index) {
                            return (
                                <li key={layer.id} className="process-step">
                                    <span className="process-circle font-display bg-canvas text-ink" aria-hidden="true">
                                        0{index + 1}
                                    </span>
                                    <div className="process-text">
                                        <h3 className="font-display text-2xl text-ink sm:text-[1.75rem]">{layer.name}</h3>
                                        <p className="label-mono mt-2">{layer.role}</p>
                                        <p className="mt-3 text-sm leading-relaxed text-muted">{layer.statement}</p>
                                    </div>
                                </li>
                            );
                        })}
                    </ol>
                    <div className="mt-14 flex justify-start sm:mt-16 lg:justify-center">
                        <Button to="/projects" hash={architecturePrinciple.caseStudyProjectId} variant="secondary">
                            {processContent.caseStudyAction} <span aria-hidden="true">→</span>
                        </Button>
                    </div>
                </Reveal>
            </PageContainer>
        </section>
    );
}
