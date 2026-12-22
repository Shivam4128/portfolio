import { useSyncExternalStore } from "react";
import type { ResolvedTheme } from "../lib/theme.ts";

function subscribe(listener: () => void): () => void {
    const observer = new MutationObserver(listener);
    observer.observe(document.documentElement, {
        attributes: true,
        attributeFilter: ["data-theme"],
    });

    return function disconnect() {
        observer.disconnect();
    };
}

function getSnapshot(): ResolvedTheme {
    return document.documentElement.getAttribute("data-theme") === "light" ? "light" : "dark";
}

/** The theme actually on screen, for code that cannot read CSS variables (the WebGL scene). */
export function useResolvedTheme(): ResolvedTheme {
    return useSyncExternalStore(subscribe, getSnapshot);
}
