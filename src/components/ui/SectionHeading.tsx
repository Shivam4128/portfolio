import { joinClasses } from "../../lib/joinClasses.ts";

export function SectionHeading(props: {
    eyebrow?: string;
    title: string;
    description?: string;
    id?: string;
}) {
    return (
        <div className="max-w-2xl">
            {props.eyebrow !== undefined ? (
                <p className="text-sm font-semibold text-accent">{props.eyebrow}</p>
            ) : null}
            <h2
                id={props.id}
                className={joinClasses([
                    "font-serif text-3xl text-balance text-ink sm:text-4xl",
                    props.eyebrow !== undefined ? "mt-2" : false,
                ])}
            >
                {props.title}
            </h2>
            {props.description !== undefined ? (
                <p className="mt-3 text-base leading-relaxed text-muted">{props.description}</p>
            ) : null}
        </div>
    );
}
