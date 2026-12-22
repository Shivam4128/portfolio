import { useEffect, useRef, useState } from "react";
import { useInView } from "../../hooks/useInView.ts";

const durationInMs = 900;

type ParsedValue = {
    prefix: string;
    suffix: string;
    target: number;
    decimals: number;
    useGrouping: boolean;
};

function parseValue(value: string): ParsedValue | null {
    const match = /\d[\d,]*(?:\.\d+)?/.exec(value);

    if (match === null) {
        return null;
    }

    const numberText = match[0];
    const decimalIndex = numberText.indexOf(".");

    return {
        prefix: value.slice(0, match.index),
        suffix: value.slice(match.index + numberText.length),
        target: Number(numberText.replace(/,/g, "")),
        decimals: decimalIndex === -1 ? 0 : numberText.length - decimalIndex - 1,
        useGrouping: numberText.includes(","),
    };
}

function formatValue(parsed: ParsedValue, progress: number): string {
    const current = parsed.target * progress;
    const formatted = current.toLocaleString("en-US", {
        minimumFractionDigits: parsed.decimals,
        maximumFractionDigits: parsed.decimals,
        useGrouping: parsed.useGrouping,
    });

    return `${parsed.prefix}${formatted}${parsed.suffix}`;
}

function prefersReducedMotion(): boolean {
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches === true;
}

/**
 * Counts up to the number inside `value` ("650+", "2.5 lakh+", "≈500 / day") when it scrolls
 * into view. The figure itself is never changed: assistive technology always reads `value`,
 * and reduced-motion visitors see it immediately.
 */
export function CountUp(props: {
    value: string;
}) {
    const ref = useRef<HTMLSpanElement | null>(null);
    const isInView = useInView(ref);
    const parsed = parseValue(props.value);
    const canAnimate = parsed !== null;
    const [progress, setProgress] = useState(function initialProgress() {
        return canAnimate === true && prefersReducedMotion() === false ? 0 : 1;
    });
    const isFinished = progress >= 1;

    useEffect(
        function animateWhenVisible() {
            if (isInView === false || isFinished === true) {
                return;
            }

            let frame = 0;
            let startTime: number | null = null;

            function step(time: number) {
                if (startTime === null) {
                    startTime = time;
                }

                const linear = Math.min(1, (time - startTime) / durationInMs);
                setProgress(1 - Math.pow(1 - linear, 3));

                if (linear < 1) {
                    frame = window.requestAnimationFrame(step);
                }
            }

            frame = window.requestAnimationFrame(step);

            return function cancel() {
                window.cancelAnimationFrame(frame);
            };
        },
        // `isFinished` only flips once, at the end, so the animation is not restarted mid-run.
        [isInView, isFinished],
    );

    return (
        <span ref={ref} className="tabular-nums">
            <span aria-hidden="true">
                {parsed === null || isFinished === true ? props.value : formatValue(parsed, progress)}
            </span>
            <span className="sr-only">{props.value}</span>
        </span>
    );
}
