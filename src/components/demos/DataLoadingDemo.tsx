import { useEffect, useState } from "react";
import { usePrefersReducedMotion } from "../../hooks/usePrefersReducedMotion.ts";
import { joinClasses } from "../../lib/joinClasses.ts";
import { DemoFrame } from "./DemoFrame.tsx";

/**
 * A conceptual picture of the two data-loading shapes compared in the investigation.
 * Bar lengths are arbitrary units chosen to make the structure visible. They are not
 * measurements, and no before-and-after improvement is claimed (see data.md).
 */
type Request = {
    id: string;
    label: string;
    start: number;
    end: number;
    kind: "blocking" | "deferred" | "cached";
};

type Strategy = {
    id: string;
    name: string;
    description: string;
    visibleAt: number;
    requests: Array<Request>;
};

const timelineLength = 10;
const playDurationInMs = 4200;

const strategies: Array<Strategy> = [
    {
        id: "loader",
        name: "Everything in the route loader",
        description: "Every request blocks navigation, so the page waits for the slowest one.",
        visibleAt: 7,
        requests: [
            { id: "route", label: "Route-critical data", start: 0, end: 3, kind: "blocking" },
            { id: "shared", label: "Shared business data", start: 0, end: 5, kind: "blocking" },
            { id: "feature", label: "Feature panel data", start: 0, end: 7, kind: "blocking" },
            { id: "secondary", label: "Secondary list", start: 0, end: 6, kind: "blocking" },
        ],
    },
    {
        id: "split",
        name: "Route-critical first, the rest deferred",
        description: "Only route-critical data blocks. Shared data is reused from the query cache; feature data loads after the page is visible.",
        visibleAt: 3,
        requests: [
            { id: "route", label: "Route-critical data", start: 0, end: 3, kind: "blocking" },
            { id: "shared", label: "Shared business data", start: 0, end: 0.35, kind: "cached" },
            { id: "feature", label: "Feature panel data", start: 3, end: 10, kind: "deferred" },
            { id: "secondary", label: "Secondary list", start: 3, end: 9, kind: "deferred" },
        ],
    },
];

const kindLabels: Record<Request["kind"], string> = {
    blocking: "Blocks navigation",
    deferred: "Deferred",
    cached: "Cache hit",
};

function toPercent(value: number): string {
    return `${(value / timelineLength) * 100}%`;
}

export default function DataLoadingDemo() {
    const reducedMotion = usePrefersReducedMotion();
    const [playhead, setPlayhead] = useState(timelineLength);
    const [isPlaying, setIsPlaying] = useState(false);

    useEffect(
        function animatePlayhead() {
            if (isPlaying === false) {
                return;
            }

            let frame = 0;
            let startTime: number | null = null;

            function step(time: number) {
                if (startTime === null) {
                    startTime = time;
                }

                const progress = Math.min(1, (time - startTime) / playDurationInMs);
                setPlayhead(progress * timelineLength);

                if (progress < 1) {
                    frame = window.requestAnimationFrame(step);
                    return;
                }

                setIsPlaying(false);
            }

            frame = window.requestAnimationFrame(step);

            return function cancel() {
                window.cancelAnimationFrame(frame);
            };
        },
        [isPlaying],
    );

    function play() {
        if (reducedMotion === true) {
            setPlayhead(timelineLength);
            return;
        }

        setPlayhead(0);
        setIsPlaying(true);
    }

    return (
        <DemoFrame
            title="Two ways to load a route"
            badge="Conceptual"
            note="Bar lengths are arbitrary units that show structure, not measurements. No measured improvement is claimed."
        >
            <div className="flex flex-wrap items-center justify-between gap-3">
                <ul className="flex flex-wrap gap-x-5 gap-y-2 text-xs text-muted">
                    <li className="flex items-center gap-2">
                        <span className="h-3.5 w-6 rounded-full border-2 border-line-strong bg-accent" aria-hidden="true" />
                        Blocks navigation
                    </li>
                    <li className="flex items-center gap-2">
                        <span className="demo-fill-hatched h-3.5 w-6 rounded-full border-2 border-line-strong" aria-hidden="true" />
                        Deferred
                    </li>
                    <li className="flex items-center gap-2">
                        <span className="h-3.5 w-2 rounded-full bg-ink" aria-hidden="true" />
                        Cache hit
                    </li>
                </ul>
                {reducedMotion === false ? (
                    <button
                        type="button"
                        className="demo-pill demo-pill-primary"
                        disabled={isPlaying}
                        onClick={play}
                    >
                        {isPlaying === true ? "Navigating…" : "▶ Play a navigation"}
                    </button>
                ) : null}
            </div>
            <div className="mt-5 grid gap-4 lg:grid-cols-2">
                {strategies.map(function renderStrategy(strategy) {
                    const isVisible = playhead >= strategy.visibleAt;

                    return (
                        <div key={strategy.id} className="demo-tile p-3.5 sm:p-5">
                            <div className="flex flex-wrap items-start justify-between gap-2">
                                <p className="min-w-0 flex-1 basis-48 font-display text-2xl text-ink">{strategy.name}</p>
                                <p
                                    className={joinClasses([
                                        "demo-tag",
                                        isVisible === true ? "demo-tag-on" : "demo-tag-quiet",
                                    ])}
                                >
                                    {isVisible === true ? "Page visible" : "Waiting"}
                                </p>
                            </div>
                            <p className="mt-3 min-h-10 text-xs leading-relaxed text-muted">{strategy.description}</p>
                            <div className="relative mt-4">
                                <ul className="space-y-3">
                                    {strategy.requests.map(function renderRequest(request) {
                                        const visibleEnd = Math.min(request.end, Math.max(request.start, playhead));
                                        const hasStarted = playhead > request.start || playhead >= timelineLength;

                                        return (
                                            <li key={request.id}>
                                                <p className="relative z-10 flex items-end justify-between gap-1 text-[0.6875rem] sm:text-xs">
                                                    <span className="bg-canvas-raised pr-1 font-semibold text-ink">{request.label}</span>
                                                    <span className="shrink-0 bg-canvas-raised pl-1 whitespace-nowrap text-muted">{kindLabels[request.kind]}</span>
                                                </p>
                                                <div className="relative mt-1.5 h-3.5 rounded-full bg-line" aria-hidden="true">
                                                    {hasStarted === true ? (
                                                        <div
                                                            className={joinClasses([
                                                                "absolute inset-y-0 rounded-full",
                                                                request.kind === "blocking" ? "border-2 border-line-strong bg-accent" : false,
                                                                request.kind === "deferred" ? "demo-fill-hatched border-2 border-line-strong bg-canvas-raised" : false,
                                                                request.kind === "cached" ? "bg-ink" : false,
                                                            ])}
                                                            style={{
                                                                left: toPercent(request.start),
                                                                width: toPercent(visibleEnd - request.start),
                                                            }}
                                                        />
                                                    ) : null}
                                                </div>
                                            </li>
                                        );
                                    })}
                                </ul>
                                {/* Over the bars, under the labels (the labels are raised with z-10). */}
                                <div
                                    className="pointer-events-none absolute -top-1 -bottom-1 border-l-2 border-dashed border-ink"
                                    style={{
                                        left: toPercent(strategy.visibleAt),
                                    }}
                                    aria-hidden="true"
                                />
                            </div>
                            <p className="mt-3 text-xs text-muted">
                                <span className="mr-2 inline-block h-3 border-l-2 border-dashed border-ink align-middle" aria-hidden="true" />
                                Dashed line: the page becomes visible.
                            </p>
                        </div>
                    );
                })}
            </div>
        </DemoFrame>
    );
}
