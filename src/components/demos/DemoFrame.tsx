import type { ReactNode } from "react";

/** Shared chrome for a project demo: what it is, how real its data is, and a plain caveat. */
export function DemoFrame(props: {
    title: string;
    badge: string;
    note: string;
    children: ReactNode;
}) {
    return (
        <section className="frame flex h-full flex-col overflow-hidden bg-canvas" aria-label={props.title}>
            <header className="flex min-h-13 flex-wrap items-center justify-between gap-x-4 gap-y-2 border-b-2 border-line-strong bg-canvas-alt px-4 py-2.5 sm:px-6">
                <p className="label-plain flex items-center gap-2.5 text-ink">
                    <span className="size-2.5 rounded-full border-2 border-line-strong bg-accent" aria-hidden="true" />
                    {props.title}
                </p>
                <p className="demo-tag demo-tag-on">{props.badge}</p>
            </header>
            <div className="flex-1 p-4 sm:p-6">{props.children}</div>
            <p className="border-t-2 border-dashed border-rule px-4 py-3 text-xs leading-relaxed text-muted sm:px-6">
                <span className="font-bold text-ink" aria-hidden="true">
                    {"// "}
                </span>
                {props.note}
            </p>
        </section>
    );
}
