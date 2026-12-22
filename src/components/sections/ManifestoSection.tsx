import { manifestoContent } from "../../content/home.ts";
import type { ManifestoTone } from "../../content/home.ts";
import { profile } from "../../content/portfolio.ts";
import { joinClasses } from "../../lib/joinClasses.ts";
import { PageContainer } from "../layout/PageContainer.tsx";
import { Reveal } from "../ui/Reveal.tsx";

const toneClasses: Record<ManifestoTone, string> = {
    lime: "bg-card-lime",
    green: "bg-card-green",
    yellow: "bg-card-yellow",
};

/** Dark band under the hero: three display lines, each ending on a coloured block. */
export function ManifestoSection() {
    return (
        <section className="band-inverse" aria-labelledby="manifesto-heading">
            <PageContainer>
                <Reveal className="py-20 sm:py-24 lg:py-28">
                    <p className="label-mono manifesto-label">{manifestoContent.label}</p>
                    <h2 id="manifesto-heading" className="manifesto-lines mt-8 font-display">
                        {manifestoContent.lines.map(function renderLine(line) {
                            return (
                                <span key={line.id} className="manifesto-line">
                                    <span className="manifesto-lead">{line.lead}</span>{" "}
                                    <span className={joinClasses(["mark-block manifesto-mark", toneClasses[line.tone]])}>
                                        {line.mark}
                                    </span>
                                </span>
                            );
                        })}
                    </h2>
                    <p className="mt-10 max-w-xl text-[0.9375rem] leading-relaxed text-inverse-ink/85 sm:mt-12">
                        {profile.shortIntroduction}
                    </p>
                </Reveal>
            </PageContainer>
        </section>
    );
}
