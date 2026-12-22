import { useRef, useState } from "react";
import { ampereAdoption, ampereReach, ampereVolumes } from "../../content/ampere.ts";
import { useInView } from "../../hooks/useInView.ts";
import { joinClasses } from "../../lib/joinClasses.ts";
import { CountUp } from "../ui/CountUp.tsx";

const largestVolume = Math.max(...ampereVolumes.map(function getValue(volume) {
    return volume.value;
}));

/** Horizontal bars for the four volume figures. One series, so one fill (lime inside an ink outline) and no legend. */
export function AmpereVolumeChart() {
    const ref = useRef<HTMLDivElement | null>(null);
    const isInView = useInView(ref);
    const [activeId, setActiveId] = useState<string | null>(null);
    const activeVolume = ampereVolumes.find(function findActive(volume) {
        return volume.id === activeId;
    });

    return (
        <div ref={ref}>
            <ul
                className="space-y-1"
                aria-label="Ampere volumes, historical resume figures"
                onPointerLeave={function clearActive() {
                    setActiveId(null);
                }}
            >
                {ampereVolumes.map(function renderVolume(volume) {
                    const isDimmed = activeId !== null && activeId !== volume.id;

                    return (
                        <li
                            key={volume.id}
                            tabIndex={0}
                            className={joinClasses([
                                "cursor-default rounded-lg py-2 transition-opacity",
                                isDimmed === true ? "opacity-45" : false,
                            ])}
                            onPointerEnter={function activate() {
                                setActiveId(volume.id);
                            }}
                            onFocus={function activate() {
                                setActiveId(volume.id);
                            }}
                            onBlur={function deactivate() {
                                setActiveId(null);
                            }}
                        >
                            <div className="flex items-baseline justify-between gap-4">
                                <span className="label-plain text-ink">{volume.label}</span>
                                <span className="font-display text-2xl text-ink">
                                    <CountUp value={volume.display} />
                                </span>
                            </div>
                            <div className="demo-track mt-2 h-4" aria-hidden="true">
                                <div
                                    className="chart-bar demo-fill"
                                    style={{
                                        width: isInView === true ? `${(volume.value / largestVolume) * 100}%` : "0%",
                                    }}
                                />
                            </div>
                        </li>
                    );
                })}
            </ul>
            <p className="mt-3 min-h-10 text-xs leading-relaxed text-muted" aria-live="polite">
                {activeVolume !== undefined
                    ? activeVolume.context
                    : "Each bar is a separate count, not a funnel stage. Hover or focus a bar for context."}
            </p>
        </div>
    );
}

const ringRadius = 42;
const ringCircumference = 2 * Math.PI * ringRadius;

/** Goal App adoption as a ring: 650+ of 900. No percentage is stated, by design. */
export function AmpereAdoptionRing() {
    const ref = useRef<HTMLDivElement | null>(null);
    const isInView = useInView(ref);
    const share = ampereAdoption.active / ampereAdoption.total;

    return (
        <div ref={ref} className="flex max-w-xs items-center gap-5">
            <svg viewBox="0 0 100 100" className="size-28 shrink-0 -rotate-90" aria-hidden="true">
                <circle cx="50" cy="50" r={ringRadius} fill="none" stroke="var(--color-line)" strokeWidth="8" />
                <circle
                    className="chart-ring"
                    cx="50"
                    cy="50"
                    r={ringRadius}
                    fill="none"
                    stroke="var(--color-ink)"
                    strokeWidth="8"
                    strokeDasharray={ringCircumference}
                    strokeDashoffset={isInView === true ? ringCircumference * (1 - share) : ringCircumference}
                />
            </svg>
            <div>
                <p className="font-display text-5xl text-ink">
                    <CountUp value={ampereAdoption.display} />
                </p>
                <p className="mt-2 text-xs leading-relaxed text-muted">
                    {ampereAdoption.label}, {ampereAdoption.totalLabel}
                </p>
            </div>
        </div>
    );
}

export function AmpereReachTiles() {
    return (
        <ul className="grid gap-3 sm:grid-cols-3 lg:grid-cols-1 2xl:grid-cols-3">
            {ampereReach.map(function renderTile(tile) {
                return (
                    <li key={tile.id} className="demo-tile p-4">
                        <p className="font-display text-3xl text-ink">
                            <CountUp value={tile.display} />
                        </p>
                        <p className="mt-2 text-xs leading-relaxed text-muted">{tile.label}</p>
                    </li>
                );
            })}
        </ul>
    );
}
