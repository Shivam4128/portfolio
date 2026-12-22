import { useEffect, useRef, useState } from "react";
import { useElementWidth } from "../../hooks/useElementWidth.ts";
import { usePrefersReducedMotion } from "../../hooks/usePrefersReducedMotion.ts";
import { joinClasses } from "../../lib/joinClasses.ts";
import { DemoFrame } from "./DemoFrame.tsx";

/**
 * A simulated latency view in the shape described in the case study: P50 / P95 / P99 per
 * interval, and 5xx responses. All values are generated in the browser. No real service
 * names, streams, or production numbers are used.
 */
type Sample = {
    p50: number;
    p95: number;
    p99: number;
    serverErrors: number;
};

const services = [
    { id: "a", name: "Sample service A", baseline: 70 },
    { id: "b", name: "Sample service B", baseline: 130 },
    { id: "c", name: "Sample service C", baseline: 210 },
];

const series: Array<{ key: "p50" | "p95" | "p99"; label: string; color: string }> = [
    { key: "p50", label: "P50", color: "var(--color-viz-1)" },
    { key: "p95", label: "P95", color: "var(--color-viz-2)" },
    { key: "p99", label: "P99", color: "var(--color-viz-3)" },
];

const historyLength = 40;
const incidentLength = 9;
const chartHeight = 210;
const plot = { left: 40, right: 74, top: 16, bottom: 8 };
const plotHeight = chartHeight - plot.top - plot.bottom;
const errorChartHeight = 54;

function createSample(baseline: number, incidentStrength: number): Sample {
    const p50 = baseline * (0.94 + Math.random() * 0.12) * (1 + incidentStrength * 0.9);
    const p95 = p50 * (1.9 + Math.random() * 0.35) * (1 + incidentStrength * 0.6);
    const p99 = p95 * (1.35 + Math.random() * 0.3) * (1 + incidentStrength * 0.5);

    return {
        p50: Math.round(p50),
        p95: Math.round(p95),
        p99: Math.round(p99),
        serverErrors: incidentStrength > 0.15 ? Math.round(incidentStrength * (5 + Math.random() * 5)) : Math.random() > 0.92 ? 1 : 0,
    };
}

function createHistory(baseline: number): Array<Sample> {
    return Array.from({ length: historyLength }, function create() {
        return createSample(baseline, 0);
    });
}

export default function ObservabilityDemo() {
    const reducedMotion = usePrefersReducedMotion();
    const [serviceId, setServiceId] = useState(services[0]?.id ?? "");
    const service = services.find(function findService(candidate) {
        return candidate.id === serviceId;
    }) ?? services[0];
    const baseline = service?.baseline ?? 100;
    const [samples, setSamples] = useState(function initialSamples() {
        return createHistory(baseline);
    });
    // Ticks left in the simulated incident. A ref, because only the interval reads it.
    const incidentTicks = useRef(0);
    const [isRunning, setIsRunning] = useState(reducedMotion === false);
    const [hoverIndex, setHoverIndex] = useState<number | null>(null);
    // The chart is drawn at the container's pixel width, so text stays the same size on any screen.
    const chartRef = useRef<HTMLDivElement | null>(null);
    const chartWidth = Math.max(280, useElementWidth(chartRef, 640));
    const plotWidth = chartWidth - plot.left - plot.right;

    function getX(index: number): number {
        return plot.left + (index / (historyLength - 1)) * plotWidth;
    }

    useEffect(
        function runSimulation() {
            if (isRunning === false) {
                return;
            }

            const interval = window.setInterval(function tick() {
                const sample = createSample(baseline, incidentTicks.current / incidentLength);
                incidentTicks.current = Math.max(0, incidentTicks.current - 1);
                setSamples(function append(history) {
                    return [...history.slice(1), sample];
                });
            }, 1000);

            return function stop() {
                window.clearInterval(interval);
            };
        },
        [isRunning, baseline],
    );

    function chooseService(nextServiceId: string) {
        const nextService = services.find(function findService(candidate) {
            return candidate.id === nextServiceId;
        });

        if (nextService === undefined) {
            return;
        }

        setServiceId(nextServiceId);
        setSamples(createHistory(nextService.baseline));
        incidentTicks.current = 0;
        setHoverIndex(null);
    }

    function injectIncident() {
        if (isRunning === true) {
            incidentTicks.current = incidentLength;
            return;
        }

        // When paused (or under reduced motion) show the effect immediately instead of waiting for ticks.
        const incident = Array.from({ length: incidentLength }, function create(_value, index) {
            return createSample(baseline, 1 - index / incidentLength);
        });
        setSamples(function appendIncident(history) {
            return [...history.slice(incidentLength), ...incident];
        });
    }

    const highest = Math.max(...samples.map(function getP99(sample) {
        return sample.p99;
    }));
    const step = highest > 1200 ? 500 : highest > 500 ? 250 : 100;
    const yMax = Math.ceil((highest * 1.08) / step) * step;
    const gridValues: Array<number> = [];

    for (let value = 0; value <= yMax; value += step) {
        gridValues.push(value);
    }

    function getY(value: number): number {
        return plot.top + plotHeight - (value / yMax) * plotHeight;
    }

    const latest = samples[samples.length - 1];
    const hovered = hoverIndex === null ? undefined : samples[hoverIndex];
    const highestErrors = Math.max(4, ...samples.map(function getErrors(sample) {
        return sample.serverErrors;
    }));
    const barWidth = plotWidth / historyLength;

    // End labels: keep at least 13px between them so they never overlap.
    const endLabels = series.map(function createLabel(item) {
        return { ...item, y: latest === undefined ? 0 : getY(latest[item.key]) };
    }).sort(function byY(a, b) {
        return a.y - b.y;
    });

    for (let index = 1; index < endLabels.length; index += 1) {
        const previous = endLabels[index - 1];
        const current = endLabels[index];

        if (previous !== undefined && current !== undefined && current.y - previous.y < 13) {
            current.y = previous.y + 13;
        }
    }

    function onPointerMove(event: React.PointerEvent<SVGSVGElement>) {
        const bounds = event.currentTarget.getBoundingClientRect();
        const x = ((event.clientX - bounds.left) / bounds.width) * chartWidth;
        const index = Math.round(((x - plot.left) / plotWidth) * (historyLength - 1));
        setHoverIndex(Math.min(historyLength - 1, Math.max(0, index)));
    }

    return (
        <DemoFrame
            title="Latency percentiles"
            badge="Simulated data"
            note="Generated in your browser to show the kind of view built in this initiative. Not real services or production numbers."
        >
            <div className="flex flex-wrap items-center gap-2">
                <div className="flex flex-wrap gap-1.5" role="group" aria-label="Sample service">
                    {services.map(function renderService(candidate) {
                        const isActive = candidate.id === serviceId;

                        return (
                            <button
                                key={candidate.id}
                                type="button"
                                aria-pressed={isActive}
                                className={joinClasses([
                                    "min-h-9 cursor-pointer rounded-full border px-3 text-xs font-semibold transition-colors",
                                    isActive === true
                                        ? "border-accent bg-accent text-canvas"
                                        : "border-line text-muted hover:border-line-strong hover:text-ink",
                                ])}
                                onClick={function onChoose() {
                                    chooseService(candidate.id);
                                }}
                            >
                                {candidate.name}
                            </button>
                        );
                    })}
                </div>
                <div className="ml-auto flex gap-1.5">
                    <button
                        type="button"
                        className="min-h-9 cursor-pointer rounded-full border border-line-strong px-3 text-xs font-semibold text-ink"
                        onClick={function toggleRunning() {
                            setIsRunning(isRunning === false);
                        }}
                    >
                        {isRunning === true ? "Pause" : "Resume"}
                    </button>
                    <button
                        type="button"
                        className="min-h-9 cursor-pointer rounded-full border border-accent px-3 text-xs font-semibold text-accent transition-colors hover:bg-accent hover:text-canvas"
                        onClick={injectIncident}
                    >
                        Simulate a slow dependency
                    </button>
                </div>
            </div>
            <ul className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
                {series.map(function renderStat(item) {
                    return (
                        <li key={item.key} className="rounded-xl border border-line bg-canvas-raised p-3">
                            <p className="flex items-center gap-2 text-xs text-muted">
                                <span className="h-0.5 w-4 rounded-full" style={{ background: item.color }} aria-hidden="true" />
                                {item.label} latency
                            </p>
                            <p className="mt-1 font-mono text-xl font-medium text-ink tabular-nums">
                                {latest === undefined ? "–" : latest[item.key]}
                                <span className="ml-1 text-xs text-muted">ms</span>
                            </p>
                        </li>
                    );
                })}
                <li className="rounded-xl border border-line bg-canvas-raised p-3">
                    <p className="flex items-center gap-2 text-xs text-muted">
                        <span className="size-2 rounded-xs" style={{ background: "var(--color-viz-error)" }} aria-hidden="true" />
                        5xx this interval
                    </p>
                    <p className="mt-1 font-mono text-xl font-medium text-ink tabular-nums">
                        {latest === undefined ? "–" : latest.serverErrors}
                    </p>
                </li>
            </ul>
            <div ref={chartRef} className="relative mt-4">
                <svg
                    viewBox={`0 0 ${chartWidth} ${chartHeight + errorChartHeight + 30}`}
                    className="block w-full touch-pan-y"
                    role="img"
                    aria-label={`Simulated latency for ${service?.name ?? "a sample service"}: P50, P95, and P99 over the last ${historyLength} intervals, with 5xx responses underneath. Current values are listed above.`}
                    onPointerMove={onPointerMove}
                    onPointerLeave={function clearHover() {
                        setHoverIndex(null);
                    }}
                >
                    {gridValues.map(function renderGridLine(value) {
                        return (
                            <g key={value}>
                                <line x1={plot.left} x2={plot.left + plotWidth} y1={getY(value)} y2={getY(value)} stroke="var(--color-line)" strokeWidth="1" />
                                <text x={plot.left - 8} y={getY(value) + 3.5} textAnchor="end" fontSize="10" fill="var(--color-muted)" fontFamily="var(--font-mono)">
                                    {value}
                                </text>
                            </g>
                        );
                    })}
                    <text x={plot.left} y={plot.top - 3} fontSize="9" fill="var(--color-muted)" fontFamily="var(--font-mono)" letterSpacing="1">
                        MS · SIMULATED
                    </text>
                    {series.map(function renderLine(item) {
                        const points = samples.map(function toPoint(sample, index) {
                            return `${getX(index).toFixed(1)},${getY(sample[item.key]).toFixed(1)}`;
                        }).join(" ");

                        return <polyline key={item.key} points={points} fill="none" stroke={item.color} strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" />;
                    })}
                    {endLabels.map(function renderEndLabel(item) {
                        return (
                            <text key={item.key} x={plot.left + plotWidth + 8} y={item.y + 3.5} fontSize="10.5" fill="var(--color-ink)" fontFamily="var(--font-mono)">
                                {item.label} {latest === undefined ? "" : latest[item.key]}
                            </text>
                        );
                    })}
                    <text x={plot.left} y={chartHeight + 16} fontSize="9" fill="var(--color-muted)" fontFamily="var(--font-mono)" letterSpacing="1">
                        5XX RESPONSES PER INTERVAL · SIMULATED
                    </text>
                    <line x1={plot.left} x2={plot.left + plotWidth} y1={chartHeight + 24 + errorChartHeight} y2={chartHeight + 24 + errorChartHeight} stroke="var(--color-line-strong)" strokeWidth="1" />
                    {samples.map(function renderErrorBar(sample, index) {
                        if (sample.serverErrors === 0) {
                            return null;
                        }

                        const height = (sample.serverErrors / highestErrors) * (errorChartHeight - 4);

                        return (
                            <rect
                                key={index}
                                x={plot.left + index * barWidth + 1 + Math.max(0, (barWidth - 2 - 14) / 2)}
                                y={chartHeight + 24 + errorChartHeight - height}
                                width={Math.min(14, barWidth - 2)}
                                height={height}
                                rx="2"
                                fill="var(--color-viz-error)"
                            />
                        );
                    })}
                    {hoverIndex !== null && hovered !== undefined ? (
                        <g>
                            <line x1={getX(hoverIndex)} x2={getX(hoverIndex)} y1={plot.top} y2={chartHeight + 24 + errorChartHeight} stroke="var(--color-line-strong)" strokeWidth="1" />
                            {series.map(function renderMarker(item) {
                                return <circle key={item.key} cx={getX(hoverIndex)} cy={getY(hovered[item.key])} r="4" fill={item.color} stroke="var(--color-canvas)" strokeWidth="2" />;
                            })}
                        </g>
                    ) : null}
                </svg>
                {hoverIndex !== null && hovered !== undefined ? (
                    <div
                        className="pointer-events-none absolute top-2 z-10 w-40 rounded-lg border border-line-strong bg-canvas-raised p-2.5 shadow-lg"
                        style={hoverIndex > historyLength / 2 ? { left: `calc(${(getX(hoverIndex) / chartWidth) * 100}% - 10.75rem)` } : { left: `calc(${(getX(hoverIndex) / chartWidth) * 100}% + 0.75rem)` }}
                    >
                        <p className="font-mono text-[0.625rem] tracking-[0.06em] text-muted uppercase">
                            {historyLength - 1 - hoverIndex === 0 ? "Latest interval" : `${historyLength - 1 - hoverIndex} intervals ago`}
                        </p>
                        {series.map(function renderRow(item) {
                            return (
                                <p key={item.key} className="mt-1 flex items-center justify-between gap-3 text-xs">
                                    <span className="flex items-center gap-2 text-muted">
                                        <span className="h-0.5 w-3 rounded-full" style={{ background: item.color }} aria-hidden="true" />
                                        {item.label}
                                    </span>
                                    <span className="font-mono font-medium text-ink tabular-nums">{hovered[item.key]} ms</span>
                                </p>
                            );
                        })}
                        <p className="mt-1 flex items-center justify-between gap-3 text-xs">
                            <span className="text-muted">5xx</span>
                            <span className="font-mono font-medium text-ink tabular-nums">{hovered.serverErrors}</span>
                        </p>
                    </div>
                ) : null}
            </div>
        </DemoFrame>
    );
}
