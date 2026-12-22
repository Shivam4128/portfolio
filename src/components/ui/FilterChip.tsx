import type { ReactNode } from "react";
import { joinClasses } from "../../lib/joinClasses.ts";

export function FilterChip(props: {
    children: ReactNode;
    isActive: boolean;
    count?: number;
    onClick: () => void;
}) {
    return (
        <button
            type="button"
            aria-pressed={props.isActive}
            className={joinClasses([
                "inline-flex min-h-10 cursor-pointer items-center gap-2 rounded-full border-2 border-line-strong px-4 font-mono text-xs font-bold tracking-[0.08em] uppercase transition-colors",
                props.isActive === true
                    ? "bg-accent text-accent-ink"
                    : "bg-canvas text-ink hover:bg-canvas-alt",
            ])}
            onClick={props.onClick}
        >
            {props.children}
            {props.count !== undefined ? (
                <span className={joinClasses(["text-xs tabular-nums", props.isActive === true ? "opacity-70" : "text-muted"])}>
                    {props.count}
                </span>
            ) : null}
        </button>
    );
}
