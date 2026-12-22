import { useEffect, useState } from "react";
import { joinClasses } from "../../lib/joinClasses.ts";
import { DemoFrame } from "./DemoFrame.tsx";

/**
 * A miniature of the pipeline admin console: select several data clusters and act on them
 * at once, or resume the ones that stopped. Cluster names, sources, and states are made up.
 */
type ClusterStatus = "running" | "paused" | "failed" | "resuming";

type Cluster = {
    id: number;
    name: string;
    source: string;
    status: ClusterStatus;
};

const initialClusters: Array<Cluster> = [
    { id: 1, name: "Sample cluster 01", source: "Ads platform", status: "running" },
    { id: 2, name: "Sample cluster 02", source: "Web analytics", status: "failed" },
    { id: 3, name: "Sample cluster 03", source: "Video platform", status: "paused" },
    { id: 4, name: "Sample cluster 04", source: "Ads platform", status: "running" },
    { id: 5, name: "Sample cluster 05", source: "Social platform", status: "failed" },
    { id: 6, name: "Sample cluster 06", source: "Web analytics", status: "paused" },
];

const statusLabels: Record<ClusterStatus, string> = {
    running: "Running",
    paused: "Paused",
    failed: "Failed",
    resuming: "Resuming…",
};

const statusIcons: Record<ClusterStatus, string> = {
    running: "●",
    paused: "❙❙",
    failed: "!",
    resuming: "↻",
};

export default function PipelineConsoleDemo() {
    const [clusters, setClusters] = useState(initialClusters);
    const [selectedIds, setSelectedIds] = useState<Array<number>>([]);
    const [log, setLog] = useState("Select clusters, then run a bulk operation.");
    const hasResuming = clusters.some(function isResuming(cluster) {
        return cluster.status === "resuming";
    });

    useEffect(
        function finishResuming() {
            if (hasResuming === false) {
                return;
            }

            const timeout = window.setTimeout(function markRunning() {
                setClusters(function update(current) {
                    return current.map(function finish(cluster) {
                        return cluster.status === "resuming" ? { ...cluster, status: "running" } : cluster;
                    });
                });
            }, 1400);

            return function clear() {
                window.clearTimeout(timeout);
            };
        },
        [hasResuming],
    );

    const allSelected = selectedIds.length === clusters.length;
    const selected = clusters.filter(function isSelected(cluster) {
        return selectedIds.includes(cluster.id);
    });
    const resumable = selected.filter(function canResume(cluster) {
        return cluster.status === "paused" || cluster.status === "failed";
    });
    const pausable = selected.filter(function canPause(cluster) {
        return cluster.status === "running";
    });

    function toggleSelected(clusterId: number) {
        setSelectedIds(selectedIds.includes(clusterId) === true
            ? selectedIds.filter(function keepOthers(id) {
                return id !== clusterId;
            })
            : [...selectedIds, clusterId]);
    }

    function applyStatus(targets: Array<Cluster>, status: ClusterStatus, message: string) {
        const targetIds = targets.map(function getId(cluster) {
            return cluster.id;
        });
        setClusters(clusters.map(function update(cluster) {
            return targetIds.includes(cluster.id) === true ? { ...cluster, status: status } : cluster;
        }));
        setLog(`${message} ${targets.length} ${targets.length === 1 ? "cluster" : "clusters"}.`);
        setSelectedIds([]);
    }

    return (
        <DemoFrame
            title="Pipeline console"
            badge="Live demo"
            note="A miniature written for this site. Cluster names, sources, and states are made up."
        >
            <div className="flex flex-wrap items-center gap-2">
                <button
                    type="button"
                    className="min-h-9 cursor-pointer rounded-full bg-accent px-4 text-xs font-semibold text-canvas disabled:cursor-not-allowed disabled:opacity-40"
                    disabled={resumable.length === 0}
                    onClick={function resumeSelected() {
                        applyStatus(resumable, "resuming", "Resuming");
                    }}
                >
                    Resume {resumable.length > 0 ? `(${resumable.length})` : ""}
                </button>
                <button
                    type="button"
                    className="min-h-9 cursor-pointer rounded-full border border-line-strong px-4 text-xs font-semibold text-ink disabled:cursor-not-allowed disabled:opacity-40"
                    disabled={pausable.length === 0}
                    onClick={function pauseSelected() {
                        applyStatus(pausable, "paused", "Paused");
                    }}
                >
                    Pause {pausable.length > 0 ? `(${pausable.length})` : ""}
                </button>
                <button
                    type="button"
                    className="min-h-9 cursor-pointer text-xs font-semibold text-accent underline underline-offset-4"
                    onClick={function reset() {
                        setClusters(initialClusters);
                        setSelectedIds([]);
                        setLog("Reset to the starting state.");
                    }}
                >
                    Reset
                </button>
                <p className="ml-auto text-xs text-muted" role="status">
                    {log}
                </p>
            </div>
            <div className="mt-4 overflow-x-auto rounded-xl border border-line">
                <table className="w-full min-w-[28rem] text-left text-sm">
                    <thead>
                        <tr className="border-b border-line bg-canvas-raised font-mono text-[0.6875rem] tracking-[0.06em] text-muted uppercase">
                            <th className="w-10 px-3 py-2.5">
                                <input
                                    type="checkbox"
                                    className="size-4 cursor-pointer accent-(--color-accent)"
                                    aria-label="Select all clusters"
                                    checked={allSelected}
                                    onChange={function toggleAll() {
                                        setSelectedIds(allSelected === true ? [] : clusters.map(function getId(cluster) {
                                            return cluster.id;
                                        }));
                                    }}
                                />
                            </th>
                            <th className="px-3 py-2.5 font-medium">Data cluster</th>
                            <th className="px-3 py-2.5 font-medium">Source</th>
                            <th className="px-3 py-2.5 font-medium">Status</th>
                        </tr>
                    </thead>
                    <tbody>
                        {clusters.map(function renderCluster(cluster) {
                            const isSelected = selectedIds.includes(cluster.id);

                            return (
                                <tr
                                    key={cluster.id}
                                    className={joinClasses(["border-b border-line last:border-b-0", isSelected === true ? "bg-accent/8" : false])}
                                >
                                    <td className="px-3 py-2.5">
                                        <input
                                            type="checkbox"
                                            className="size-4 cursor-pointer accent-(--color-accent)"
                                            aria-label={`Select ${cluster.name}`}
                                            checked={isSelected}
                                            onChange={function onToggle() {
                                                toggleSelected(cluster.id);
                                            }}
                                        />
                                    </td>
                                    <td className="px-3 py-2.5 font-semibold text-ink">{cluster.name}</td>
                                    <td className="px-3 py-2.5 text-muted">{cluster.source}</td>
                                    <td className="px-3 py-2.5">
                                        <span
                                            className={joinClasses([
                                                "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[0.6875rem]",
                                                cluster.status === "running" ? "border-accent text-accent" : false,
                                                cluster.status === "resuming" ? "border-accent bg-accent text-canvas" : false,
                                                cluster.status === "paused" ? "border-line-strong text-muted" : false,
                                                cluster.status === "failed" ? "border-(--color-viz-error) text-ink" : false,
                                            ])}
                                        >
                                            <span aria-hidden="true" className={cluster.status === "failed" ? "font-bold text-(--color-viz-error)" : undefined}>
                                                {statusIcons[cluster.status]}
                                            </span>
                                            {statusLabels[cluster.status]}
                                        </span>
                                    </td>
                                </tr>
                            );
                        })}
                    </tbody>
                </table>
            </div>
        </DemoFrame>
    );
}
