import { useEffect, useState } from "react";
import type { RefObject } from "react";

/** Tracks an element's rendered width, so an SVG chart can draw at 1:1 scale at any size. */
export function useElementWidth(ref: RefObject<Element | null>, initialWidth: number): number {
    const [width, setWidth] = useState(initialWidth);

    useEffect(
        function observeWidth() {
            const element = ref.current;

            if (element === null || typeof ResizeObserver === "undefined") {
                return;
            }

            const observer = new ResizeObserver(function onResize(entries) {
                const entry = entries[0];

                if (entry !== undefined) {
                    setWidth(Math.round(entry.contentRect.width));
                }
            });

            observer.observe(element);

            return function disconnect() {
                observer.disconnect();
            };
        },
        [ref],
    );

    return width;
}
