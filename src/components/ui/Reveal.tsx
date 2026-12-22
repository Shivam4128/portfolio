import { useRef } from "react";
import type { ReactNode } from "react";
import { useInView } from "../../hooks/useInView.ts";
import { joinClasses } from "../../lib/joinClasses.ts";

/** Fades content in the first time it scrolls into view. The CSS is a no-op under reduced motion. */
export function Reveal(props: {
    children: ReactNode;
    className?: string;
}) {
    const ref = useRef<HTMLDivElement | null>(null);
    const isInView = useInView(ref);

    return (
        <div ref={ref} className={joinClasses(["reveal", isInView === true ? "is-visible" : false, props.className])}>
            {props.children}
        </div>
    );
}
