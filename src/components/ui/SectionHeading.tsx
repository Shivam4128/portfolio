/**
 * Section head: optional "(01)" index, a large display title, and a "// note" on the right,
 * closed by a dashed rule. `description` sits under the rule.
 */
export function SectionHeading(props: {
    eyebrow?: string;
    index?: string;
    title: string;
    description?: string;
    id?: string;
}) {
    return (
        <div>
            <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-3">
                <div className="flex items-baseline gap-4">
                    {props.index !== undefined ? <span className="label-plain shrink-0 text-ink">({props.index})</span> : null}
                    <h2 id={props.id} className="font-display text-4xl text-balance text-ink sm:text-6xl lg:text-7xl">
                        {props.title}
                    </h2>
                </div>
                {props.eyebrow !== undefined ? <p className="label-mono pb-1.5">{props.eyebrow}</p> : null}
            </div>
            <hr className="rule-dashed mt-6" />
            {props.description !== undefined ? (
                <p className="mt-6 max-w-2xl text-[0.9375rem] leading-relaxed text-muted">{props.description}</p>
            ) : null}
        </div>
    );
}
