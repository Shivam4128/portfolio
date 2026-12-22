import { useEffect, useState } from "react";
import type { RefObject } from "react";

/** Becomes true the first time the element enters the viewport, then stays true. */
export function useInView(ref: RefObject<Element | null>): boolean {
    const [isInView, setIsInView] = useState(function initialValue() {
        // Without IntersectionObserver there is nothing to wait for: show content straight away.
        return typeof IntersectionObserver === "undefined";
    });

    useEffect(
        function observeElement() {
            const element = ref.current;

            if (element === null || isInView === true) {
                return;
            }

            const observer = new IntersectionObserver(
                function onIntersect(entries) {
                    for (const entry of entries) {
                        if (entry.isIntersecting === true) {
                            setIsInView(true);
                            observer.disconnect();
                        }
                    }
                },
                {
                    rootMargin: "0px 0px -8% 0px",
                },
            );

            observer.observe(element);

            return function disconnect() {
                observer.disconnect();
            };
        },
        [ref, isInView],
    );

    return isInView;
}
