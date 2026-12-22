import { beforeAfterContent } from "../../content/home.ts";
import type { BeforeAfterRow } from "../../content/home.ts";
import { PageContainer } from "../layout/PageContainer.tsx";
import { Reveal } from "../ui/Reveal.tsx";

function getSpokenValue(row: BeforeAfterRow): string {
    const after = `${row.value}${row.unit === "%" ? "" : " "}${row.unit}`;

    return row.before === null ? after : `from ${row.before} to ${after}`;
}

/** Resume figures as stat rows. Only the query time has a stated before and after. */
export function BeforeAfterSection() {
    return (
        <section id="before-after" className="border-y-2 border-line-strong bg-canvas-alt" aria-labelledby="before-after-heading">
            <PageContainer>
                <Reveal className="py-20 sm:py-24 lg:py-28">
                    <div className="ba-heading-box">
                        <h2
                            id="before-after-heading"
                            className="ba-heading font-display text-ink"
                            aria-label={`${beforeAfterContent.before} and ${beforeAfterContent.after}`}
                        >
                            <span aria-hidden="true">{beforeAfterContent.before}</span>
                            <span className="ba-amp" aria-hidden="true">
                                <span>&amp;</span>
                            </span>
                            <span aria-hidden="true">{beforeAfterContent.after}</span>
                        </h2>
                    </div>
                    <p className="label-mono mt-6">{beforeAfterContent.note}</p>
                    <hr className="rule-dashed mt-12 sm:mt-16" />
                    <dl>
                        {beforeAfterContent.rows.map(function renderRow(row) {
                            return (
                                <div key={row.id} className="ba-row">
                                    <dt className="min-w-0">
                                        <span className="label-plain block text-ink">{row.label}</span>
                                        <span className="mt-2 block max-w-md text-sm leading-relaxed text-muted">{row.note}</span>
                                    </dt>
                                    <dd className="ba-values">
                                        <span className="sr-only">{getSpokenValue(row)}</span>
                                        {row.before !== null ? (
                                            <span className="ba-before font-display" aria-hidden="true">
                                                <s>{row.before}</s>
                                                <span className="ba-arrow">→</span>
                                            </span>
                                        ) : null}
                                        <span className="ba-box font-display bg-card-lime text-accent-ink" aria-hidden="true">
                                            <span className="ba-box-value">{row.value}</span>
                                            <span className="ba-box-unit">{row.unit}</span>
                                        </span>
                                    </dd>
                                </div>
                            );
                        })}
                    </dl>
                </Reveal>
            </PageContainer>
        </section>
    );
}
