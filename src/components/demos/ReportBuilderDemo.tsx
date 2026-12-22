import { useState } from "react";
import type { ReactNode } from "react";
import { joinClasses } from "../../lib/joinClasses.ts";
import { DemoFrame } from "./DemoFrame.tsx";

/**
 * A miniature of the report canvas: a widget library, a canvas, and shared canvas controls
 * that every widget reads. Written for this site with generated sample numbers. It contains
 * no real report, query, or client data.
 */
type WidgetType = "number" | "bar" | "line" | "donut" | "table";

type CanvasWidget = {
    id: number;
    type: WidgetType;
};

const widgetLibrary: Array<{ type: WidgetType; label: string }> = [
    { type: "number", label: "Number tile" },
    { type: "bar", label: "Bar chart" },
    { type: "line", label: "Line chart" },
    { type: "donut", label: "Donut chart" },
    { type: "table", label: "Table" },
];

const ranges = [
    { id: 7, label: "Last 7 days" },
    { id: 30, label: "Last 30 days" },
    { id: 90, label: "Last 90 days" },
];

const granularities = [
    { id: "day", label: "Day", points: 12 },
    { id: "week", label: "Week", points: 6 },
];

const initialWidgets: Array<CanvasWidget> = [
    { id: 1, type: "number" },
    { id: 2, type: "line" },
    { id: 3, type: "bar" },
    { id: 4, type: "donut" },
];

const maximumWidgets = 6;

/** Deterministic sample values: the same controls always produce the same picture. */
function createSeries(seed: number, points: number, range: number): Array<number> {
    return Array.from({ length: points }, function createPoint(_value, index) {
        const wave = Math.sin((index + 1) * (seed * 0.7 + 1.3)) * 0.5 + 0.5;
        const trend = index / points;

        return Math.round((30 + wave * 55 + trend * 25) * (range / 30 + 0.6));
    });
}

function WidgetBody(props: {
    widget: CanvasWidget;
    range: number;
    points: number;
}): ReactNode {
    const series = createSeries(props.widget.id, props.points, props.range);
    const highest = Math.max(...series);
    const total = series.reduce(function add(sum, value) {
        return sum + value;
    }, 0);

    if (props.widget.type === "number") {
        return (
            <div className="flex h-full flex-col justify-center">
                <p className="font-display text-5xl text-ink tabular-nums">{total.toLocaleString("en-US")}</p>
                <p className="mt-2 text-xs leading-relaxed text-muted">Sample total for the selected range</p>
            </div>
        );
    }

    if (props.widget.type === "bar") {
        return (
            <div className="flex h-full items-end gap-1 border-b-2 border-line-strong" aria-hidden="true">
                {series.map(function renderBar(value, index) {
                    return (
                        <span
                            key={index}
                            className="chart-column flex-1 rounded-t-sm border-2 border-b-0 border-line-strong bg-accent"
                            style={{
                                height: `${(value / highest) * 100}%`,
                            }}
                        />
                    );
                })}
            </div>
        );
    }

    if (props.widget.type === "line") {
        const points = series.map(function toPoint(value, index) {
            return `${(index / (series.length - 1)) * 100},${40 - (value / highest) * 36}`;
        }).join(" ");

        return (
            <svg viewBox="0 0 100 40" preserveAspectRatio="none" className="h-full w-full" aria-hidden="true">
                <polyline points={points} fill="none" stroke="var(--color-ink)" strokeWidth="2.5" vectorEffect="non-scaling-stroke" strokeLinejoin="round" />
            </svg>
        );
    }

    if (props.widget.type === "donut") {
        const share = (series[0] ?? 0) / ((series[0] ?? 0) + (series[1] ?? 1));
        const circumference = 2 * Math.PI * 15;

        return (
            <div className="flex h-full items-center gap-4">
                <svg viewBox="0 0 40 40" className="h-full max-h-24 -rotate-90" aria-hidden="true">
                    <circle cx="20" cy="20" r="15" fill="none" stroke="var(--color-viz-2)" strokeWidth="6" />
                    <circle
                        className="chart-ring"
                        cx="20"
                        cy="20"
                        r="15"
                        fill="none"
                        stroke="var(--color-viz-1)"
                        strokeWidth="6"
                        strokeDasharray={circumference}
                        strokeDashoffset={circumference * (1 - share)}
                    />
                </svg>
                <ul className="space-y-1.5 text-xs font-semibold text-ink">
                    <li className="flex items-center gap-2">
                        <span className="size-2.5 rounded-xs bg-(--color-viz-1)" aria-hidden="true" />
                        Segment A
                    </li>
                    <li className="flex items-center gap-2">
                        <span className="size-2.5 rounded-xs bg-(--color-viz-2)" aria-hidden="true" />
                        Segment B
                    </li>
                </ul>
            </div>
        );
    }

    return (
        <table className="w-full text-left text-xs">
            <thead>
                <tr className="font-mono text-[0.625rem] tracking-[0.08em] text-ink uppercase">
                    <th className="pb-1.5 font-bold">Row</th>
                    <th className="pb-1.5 text-right font-bold">Value</th>
                </tr>
            </thead>
            <tbody>
                {series.slice(0, 4).map(function renderRow(value, index) {
                    return (
                        <tr key={index} className="border-t border-dashed border-rule">
                            <td className="py-1.5 text-muted">Sample row {index + 1}</td>
                            <td className="py-1.5 text-right font-mono font-bold text-ink tabular-nums">{value}</td>
                        </tr>
                    );
                })}
            </tbody>
        </table>
    );
}

export default function ReportBuilderDemo() {
    const [widgets, setWidgets] = useState(initialWidgets);
    const [nextId, setNextId] = useState(initialWidgets.length + 1);
    const [isEditing, setIsEditing] = useState(true);
    const [range, setRange] = useState(30);
    const [granularityId, setGranularityId] = useState("day");
    const points = granularities.find(function findGranularity(candidate) {
        return candidate.id === granularityId;
    })?.points ?? 12;

    function addWidget(type: WidgetType) {
        if (widgets.length >= maximumWidgets) {
            return;
        }

        setWidgets([...widgets, { id: nextId, type: type }]);
        setNextId(nextId + 1);
    }

    function removeWidget(widgetId: number) {
        setWidgets(widgets.filter(function keepOthers(widget) {
            return widget.id !== widgetId;
        }));
    }

    function moveWidget(index: number, offset: number) {
        const target = index + offset;
        const next = [...widgets];
        const moved = next[index];
        const swapped = next[target];

        if (moved === undefined || swapped === undefined) {
            return;
        }

        next[index] = swapped;
        next[target] = moved;
        setWidgets(next);
    }

    return (
        <DemoFrame
            title="Report canvas"
            badge="Live demo"
            note="A miniature written for this site. Numbers are generated sample values, not a real report."
        >
            <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
                <div className="flex gap-1.5" role="group" aria-label="Mode">
                    {[true, false].map(function renderMode(editing) {
                        return (
                            <button
                                key={String(editing)}
                                type="button"
                                aria-pressed={isEditing === editing}
                                className="demo-pill"
                                onClick={function chooseMode() {
                                    setIsEditing(editing);
                                }}
                            >
                                {editing === true ? "Edit" : "View"}
                            </button>
                        );
                    })}
                </div>
                <label className="demo-step flex items-center gap-2">
                    Date range
                    <select
                        className="demo-select"
                        value={range}
                        onChange={function onRangeChange(event) {
                            setRange(Number(event.target.value));
                        }}
                    >
                        {ranges.map(function renderRange(candidate) {
                            return (
                                <option key={candidate.id} value={candidate.id}>
                                    {candidate.label}
                                </option>
                            );
                        })}
                    </select>
                </label>
                <label className="demo-step flex items-center gap-2">
                    Granularity
                    <select
                        className="demo-select"
                        value={granularityId}
                        onChange={function onGranularityChange(event) {
                            setGranularityId(event.target.value);
                        }}
                    >
                        {granularities.map(function renderGranularity(candidate) {
                            return (
                                <option key={candidate.id} value={candidate.id}>
                                    {candidate.label}
                                </option>
                            );
                        })}
                    </select>
                </label>
                <p className="text-xs text-muted">Canvas controls apply to every widget.</p>
            </div>
            <div className={joinClasses(["mt-5 grid gap-5", isEditing === true ? "lg:grid-cols-[12rem_minmax(0,1fr)]" : false])}>
                {isEditing === true ? (
                    <div>
                        <p className="demo-step">Widget library</p>
                        <ul className="mt-3 grid grid-cols-2 gap-2 lg:grid-cols-1">
                            {widgetLibrary.map(function renderLibraryItem(item) {
                                return (
                                    <li key={item.type}>
                                        <button
                                            type="button"
                                            className="demo-pill w-full justify-between text-left"
                                            disabled={widgets.length >= maximumWidgets}
                                            onClick={function onAdd() {
                                                addWidget(item.type);
                                            }}
                                        >
                                            {item.label}
                                            <span className="text-sm" aria-hidden="true">
                                                +
                                            </span>
                                        </button>
                                    </li>
                                );
                            })}
                        </ul>
                        <p className="mt-3 text-xs text-muted">
                            {widgets.length} of {maximumWidgets} widgets on the canvas
                        </p>
                    </div>
                ) : null}
                <ul className="grid auto-rows-[11.5rem] gap-3 sm:grid-cols-2">
                    {widgets.map(function renderWidget(widget, index) {
                        const label = widgetLibrary.find(function findLabel(item) {
                            return item.type === widget.type;
                        })?.label ?? widget.type;

                        return (
                            <li key={widget.id} className="demo-block demo-tile flex flex-col p-3.5">
                                <div className="flex items-center justify-between gap-2">
                                    <p className="demo-step min-w-0 truncate">{label}</p>
                                    {isEditing === true ? (
                                        <div className="flex gap-1">
                                            <button
                                                type="button"
                                                className="demo-icon-button demo-icon-button-small"
                                                aria-label={`Move ${label} earlier`}
                                                disabled={index === 0}
                                                onClick={function moveEarlier() {
                                                    moveWidget(index, -1);
                                                }}
                                            >
                                                ←
                                            </button>
                                            <button
                                                type="button"
                                                className="demo-icon-button demo-icon-button-small"
                                                aria-label={`Move ${label} later`}
                                                disabled={index === widgets.length - 1}
                                                onClick={function moveLater() {
                                                    moveWidget(index, 1);
                                                }}
                                            >
                                                →
                                            </button>
                                            <button
                                                type="button"
                                                className="demo-icon-button demo-icon-button-small"
                                                aria-label={`Remove ${label}`}
                                                onClick={function onRemove() {
                                                    removeWidget(widget.id);
                                                }}
                                            >
                                                ×
                                            </button>
                                        </div>
                                    ) : null}
                                </div>
                                <div className="mt-3 min-h-0 flex-1">
                                    <WidgetBody widget={widget} range={range} points={points} />
                                </div>
                            </li>
                        );
                    })}
                    {widgets.length === 0 ? (
                        <li className="flex items-center justify-center rounded-[0.875rem] border-2 border-dashed border-line-strong px-4 text-center text-xs text-muted sm:col-span-2">
                            The canvas is empty. Add a widget from the library.
                        </li>
                    ) : null}
                </ul>
            </div>
        </DemoFrame>
    );
}
