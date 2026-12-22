import { useEffect, useState } from "react";
import { profile } from "../../content/portfolio.ts";
import { joinClasses } from "../../lib/joinClasses.ts";

type CopyState = "idle" | "copied" | "failed";

export function CopyEmailButton() {
    const [state, setState] = useState<CopyState>("idle");

    useEffect(
        function resetAfterDelay() {
            if (state === "idle") {
                return;
            }

            const timeout = window.setTimeout(function reset() {
                setState("idle");
            }, 2400);

            return function clear() {
                window.clearTimeout(timeout);
            };
        },
        [state],
    );

    function copyEmail() {
        window.navigator.clipboard.writeText(profile.email).then(
            function onCopied() {
                setState("copied");
            },
            function onFailed() {
                setState("failed");
            },
        );
    }

    let label = "Copy email address";

    if (state === "copied") {
        label = "Copied ✓";
    }

    if (state === "failed") {
        label = profile.email;
    }

    return (
        <button
            type="button"
            className={joinClasses([
                "inline-flex min-h-12 max-w-full cursor-pointer items-center justify-center rounded-full border-2 border-line-strong px-7 font-mono text-[0.8125rem] font-bold tracking-[0.1em] uppercase transition-colors",
                state === "copied" ? "bg-accent text-accent-ink" : "bg-canvas text-ink hover:bg-canvas-alt",
            ])}
            onClick={copyEmail}
        >
            <span aria-live="polite" className="wrap-anywhere">{label}</span>
        </button>
    );
}
