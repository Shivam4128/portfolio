import { impactFigures } from "../../content/experience.ts";
import { PageContainer } from "../layout/PageContainer.tsx";
import { CountUp } from "../ui/CountUp.tsx";

/** Four resume figures directly under the hero, for a reader who only skims. */
export function ImpactStrip() {
    return (
        <section className="border-t border-line bg-canvas-raised/50" aria-label="Work in numbers">
            <PageContainer>
                <ul className="grid grid-cols-2 lg:grid-cols-4">
                    {impactFigures.map(function renderFigure(figure, index) {
                        return (
                            <li
                                key={figure.id}
                                className={
                                    index === 0
                                        ? "py-7 pr-5 sm:py-9"
                                        : "border-line py-7 pr-5 sm:py-9 lg:border-l lg:pl-8 max-lg:odd:pr-5 max-lg:even:border-l max-lg:even:pl-5"
                                }
                            >
                                <p className="font-display text-4xl text-ink sm:text-5xl">
                                    <CountUp value={figure.value} />
                                </p>
                                <p className="mt-2 max-w-48 text-sm leading-snug text-muted">{figure.label}</p>
                            </li>
                        );
                    })}
                </ul>
            </PageContainer>
        </section>
    );
}
