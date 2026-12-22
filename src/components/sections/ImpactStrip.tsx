import { impactFigures } from "../../content/experience.ts";
import { numbersContent } from "../../content/home.ts";
import { PageContainer } from "../layout/PageContainer.tsx";
import { CountUp } from "../ui/CountUp.tsx";

/** Four resume figures as giant numerals, for a reader who only skims. */
export function ImpactStrip() {
    return (
        <section className="border-b-2 border-line-strong bg-canvas" aria-label={numbersContent.label}>
            <PageContainer>
                <ul className="numbers-grid">
                    {impactFigures.map(function renderFigure(figure) {
                        return (
                            <li key={figure.id} className="numbers-cell">
                                <p className="font-display text-[3.25rem] text-ink sm:text-7xl lg:text-[5.25rem]">
                                    <CountUp value={figure.value} />
                                </p>
                                <p className="label-plain mt-4 max-w-56 leading-relaxed font-medium text-muted">{figure.label}</p>
                            </li>
                        );
                    })}
                </ul>
            </PageContainer>
        </section>
    );
}
