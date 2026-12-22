import { useEffect, useState } from "react";
import { profile } from "../../content/portfolio.ts";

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
            className="inline-flex min-h-11 cursor-pointer items-center justify-center rounded-full border border-line-strong bg-canvas-raised px-5 text-sm font-semibold text-ink transition-colors hover:border-ink"
            onClick={copyEmail}
        >
            <span aria-live="polite">{label}</span>
        </button>
    );
}
