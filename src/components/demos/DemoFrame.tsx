import type { ReactNode } from "react";

/** Shared chrome for a project demo: what it is, how real its data is, and a plain caveat. */
export function DemoFrame(props: {
    title: string;
    badge: string;
    note: string;
    children: ReactNode;
}) {
    return (
        <section className="flex h-full flex-col overflow-hidden rounded-panel border border-line bg-canvas" aria-label={props.title}>
            <header className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 border-b border-line px-4 py-2.5 sm:px-5">
                <p className="flex items-center gap-2.5 font-mono text-xs tracking-[0.06em] text-ink uppercase">
                    <span className="status-dot" aria-hidden="true" />
                    {props.title}
                </p>
                <p className="rounded-full border border-line-strong px-2.5 py-0.5 font-mono text-[0.6875rem] tracking-[0.06em] text-muted uppercase">
                    {props.badge}
                </p>
            </header>
            <div className="flex-1 p-4 sm:p-6">{props.children}</div>
            <p className="border-t border-line px-4 py-2.5 text-xs leading-relaxed text-muted sm:px-5">{props.note}</p>
        </section>
    );
}
