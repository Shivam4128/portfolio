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
                "inline-flex min-h-9 cursor-pointer items-center gap-2 rounded-full border px-3.5 text-sm font-semibold transition-colors",
                props.isActive === true
                    ? "border-accent bg-accent text-canvas"
                    : "border-line bg-canvas-raised text-ink hover:border-line-strong",
            ])}
            onClick={props.onClick}
        >
            {props.children}
            {props.count !== undefined ? (
                <span className={joinClasses(["text-xs tabular-nums", props.isActive === true ? "opacity-80" : "text-muted"])}>
                    {props.count}
                </span>
            ) : null}
        </button>
    );
}
