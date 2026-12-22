import { useState } from "react";
import type { ReactNode } from "react";
import { joinClasses } from "../../lib/joinClasses.ts";
import { DemoFrame } from "./DemoFrame.tsx";

/**
 * A working miniature of the idea in the case study: one dynamic route, a page config,
 * and a registry that maps block types to components. Everything here is generic and
 * written for this demo. No real page ids, schemas, or customer configuration appear.
 */
type BlockType = "summary" | "filters" | "table" | "panel";

type PageConfig = {
    pageId: string;
    title: string;
    columns: Array<string>;
    blocks: Array<{
        type: BlockType;
        enabled: boolean;
    }>;
};

const blockLabels: Record<BlockType, string> = {
    summary: "Summary tiles",
    filters: "Filter bar",
    table: "Data table",
    panel: "Detail panel",
};

const defaultConfigs: Array<PageConfig> = [
    {
        pageId: "leads",
        title: "Leads",
        columns: ["Lead", "Stage", "Owner"],
        blocks: [
            { type: "summary", enabled: true },
            { type: "filters", enabled: true },
            { type: "table", enabled: true },
            { type: "panel", enabled: false },
        ],
    },
    {
        pageId: "showrooms",
        title: "Showrooms",
        columns: ["Showroom", "City", "Status", "Updated"],
        blocks: [
            { type: "filters", enabled: true },
            { type: "table", enabled: true },
            { type: "panel", enabled: true },
            { type: "summary", enabled: false },
        ],
    },
    {
        pageId: "performance",
        title: "Performance",
        columns: ["Metric", "Value"],
        blocks: [
            { type: "summary", enabled: true },
            { type: "panel", enabled: true },
            { type: "table", enabled: true },
            { type: "filters", enabled: false },
        ],
    },
];

function Placeholder(props: {
    className: string;
}) {
    return <span className={joinClasses(["block rounded-sm bg-ink/35", props.className])} aria-hidden="true" />;
}

/** The registry: block type → renderer. Adding a block type means adding one entry here. */
const blockRegistry: Record<BlockType, (config: PageConfig) => ReactNode> = {
    summary: function renderSummary() {
        return (
            <div className="grid grid-cols-3 gap-2">
                {[0, 1, 2].map(function renderTile(tile) {
                    return (
                        <div key={tile} className="rounded-lg border-2 border-line-strong bg-canvas-raised p-3">
                            <Placeholder className="h-2 w-10" />
                            <span className="mt-2.5 block h-4 w-14 max-w-full rounded-sm border-2 border-line-strong bg-accent" aria-hidden="true" />
                        </div>
                    );
                })}
            </div>
        );
    },
    filters: function renderFilters() {
        return (
            <div className="flex flex-wrap items-center gap-2">
                <span className="h-7 w-32 rounded-full border-2 border-line-strong bg-canvas-raised" aria-hidden="true" />
                <span className="h-7 w-16 rounded-full border-2 border-line-strong bg-accent" aria-hidden="true" />
                <span className="h-7 w-20 rounded-full border-2 border-line-strong bg-canvas-raised" aria-hidden="true" />
            </div>
        );
    },
    table: function renderTable(config) {
        return (
            <div className="overflow-hidden rounded-lg border-2 border-line-strong bg-canvas-raised">
                <div className="flex gap-3 border-b-2 border-line-strong bg-canvas-alt px-3 py-2">
                    {config.columns.map(function renderColumn(column) {
                        return (
                            <span key={column} className="min-w-0 flex-1 truncate font-mono text-[0.625rem] font-bold tracking-[0.06em] text-ink uppercase">
                                {column}
                            </span>
                        );
                    })}
                </div>
                {[0, 1, 2].map(function renderRow(row) {
                    return (
                        <div key={row} className="flex gap-3 border-b border-line px-3 py-2.5 last:border-b-0">
                            {config.columns.map(function renderCell(column, cellIndex) {
                                return (
                                    <span key={column} className="flex-1">
                                        <Placeholder className={(row + cellIndex) % 2 === 0 ? "h-2 w-4/5" : "h-2 w-3/5"} />
                                    </span>
                                );
                            })}
                        </div>
                    );
                })}
            </div>
        );
    },
    panel: function renderPanel() {
        return (
            <div className="rounded-lg border-2 border-dashed border-line-strong bg-canvas-raised p-3">
                <span className="block h-3 w-16 rounded-sm border-2 border-line-strong bg-accent" aria-hidden="true" />
                <Placeholder className="mt-3 h-2 w-full" />
                <Placeholder className="mt-2 h-2 w-4/5" />
                <Placeholder className="mt-2 h-2 w-2/3" />
            </div>
        );
    },
};

export default function ConfigDrivenDemo() {
    const [configs, setConfigs] = useState(defaultConfigs);
    const [pageId, setPageId] = useState(defaultConfigs[0]?.pageId ?? "");
    const config = configs.find(function findConfig(candidate) {
        return candidate.pageId === pageId;
    });

    if (config === undefined) {
        return null;
    }

    function updateBlocks(update: (blocks: PageConfig["blocks"]) => PageConfig["blocks"]) {
        setConfigs(function updateConfigs(current) {
            return current.map(function updateConfig(candidate) {
                return candidate.pageId === pageId ? { ...candidate, blocks: update(candidate.blocks) } : candidate;
            });
        });
    }

    function toggleBlock(type: BlockType) {
        updateBlocks(function toggle(blocks) {
            return blocks.map(function toggleOne(block) {
                return block.type === type ? { ...block, enabled: block.enabled === false } : block;
            });
        });
    }

    function moveBlock(index: number, offset: number) {
        updateBlocks(function move(blocks) {
            const target = index + offset;
            const next = [...blocks];
            const moved = next[index];
            const swapped = next[target];

            if (moved === undefined || swapped === undefined) {
                return blocks;
            }

            next[index] = swapped;
            next[target] = moved;

            return next;
        });
    }

    const enabledBlocks = config.blocks.filter(function keepEnabled(block) {
        return block.enabled === true;
    });

    return (
        <DemoFrame
            title="Config-driven page"
            badge="Live demo"
            note="A miniature written for this site to show the idea. Generic page names and placeholder content only."
        >
            <div className="grid gap-6 lg:grid-cols-[18rem_minmax(0,1fr)]">
                <div className="min-w-0">
                    <p className="demo-step">1 · Pick a pageId</p>
                    <div className="mt-3 flex flex-wrap gap-1.5" role="group" aria-label="Page">
                        {configs.map(function renderPageButton(candidate) {
                            const isActive = candidate.pageId === pageId;

                            return (
                                <button
                                    key={candidate.pageId}
                                    type="button"
                                    aria-pressed={isActive}
                                    className="demo-pill normal-case"
                                    onClick={function choosePage() {
                                        setPageId(candidate.pageId);
                                    }}
                                >
                                    {candidate.pageId}
                                </button>
                            );
                        })}
                    </div>
                    <p className="mt-6 font-mono text-[0.6875rem] tracking-[0.08em] text-muted uppercase">2 · Edit its config</p>
                    <ul className="mt-3 space-y-2">
                        {config.blocks.map(function renderBlockControl(block, index) {
                            return (
                                <li
                                    key={block.type}
                                    className="demo-tile flex items-center gap-2 py-1.5 pr-2 pl-3"
                                >
                                    <label className="flex min-h-8 min-w-0 flex-1 cursor-pointer items-center gap-2.5 text-xs font-semibold text-ink">
                                        <input
                                            type="checkbox"
                                            className="demo-check"
                                            checked={block.enabled}
                                            onChange={function onToggle() {
                                                toggleBlock(block.type);
                                            }}
                                        />
                                        {blockLabels[block.type]}
                                    </label>
                                    <button
                                        type="button"
                                        className="demo-icon-button"
                                        aria-label={`Move ${blockLabels[block.type]} up`}
                                        disabled={index === 0}
                                        onClick={function moveUp() {
                                            moveBlock(index, -1);
                                        }}
                                    >
                                        ↑
                                    </button>
                                    <button
                                        type="button"
                                        className="demo-icon-button"
                                        aria-label={`Move ${blockLabels[block.type]} down`}
                                        disabled={index === config.blocks.length - 1}
                                        onClick={function moveDown() {
                                            moveBlock(index, 1);
                                        }}
                                    >
                                        ↓
                                    </button>
                                </li>
                            );
                        })}
                    </ul>
                    <button
                        type="button"
                        className="text-action mt-3"
                        onClick={function resetConfigs() {
                            setConfigs(defaultConfigs);
                        }}
                    >
                        Reset all pages
                    </button>
                </div>
                <div className="grid min-w-0 gap-4 xl:grid-cols-[minmax(0,1fr)_15rem]">
                    <div className="min-w-0">
                        <p className="demo-step">3 · The same route renders it</p>
                        <div className="mt-3 overflow-hidden rounded-[0.875rem] border-2 border-line-strong">
                            <div className="flex items-center gap-2 border-b-2 border-line-strong bg-canvas-alt px-3 py-2">
                                <span className="size-2.5 shrink-0 rounded-full border-2 border-line-strong bg-accent" aria-hidden="true" />
                                <span className="size-2.5 shrink-0 rounded-full border-2 border-line-strong" aria-hidden="true" />
                                <p className="ml-2 truncate font-mono text-xs text-muted">
                                    /workspace/<span className="font-bold text-ink">{config.pageId}</span>
                                    <span className="ml-3 opacity-70">route: /workspace/$pageId</span>
                                </p>
                            </div>
                            <div className="min-h-64 space-y-3 p-3 sm:p-4">
                                <p className="font-display text-3xl text-ink">{config.title}</p>
                                {enabledBlocks.map(function renderBlock(block) {
                                    return (
                                        <div key={`${config.pageId}-${block.type}`} className="demo-block">
                                            {blockRegistry[block.type](config)}
                                        </div>
                                    );
                                })}
                                {enabledBlocks.length === 0 ? (
                                    <p className="py-10 text-center text-sm text-muted">Every block is switched off.</p>
                                ) : null}
                            </div>
                        </div>
                    </div>
                    <div className="min-w-0">
                        <p className="demo-step">Config</p>
                        <pre className="demo-tile mt-3 max-h-80 overflow-auto p-3 font-mono text-[0.6875rem] leading-relaxed text-ink">
                            {JSON.stringify(
                                {
                                    pageId: config.pageId,
                                    blocks: enabledBlocks.map(function getType(block) {
                                        return block.type;
                                    }),
                                },
                                null,
                                2,
                            )}
                        </pre>
                    </div>
                </div>
            </div>
        </DemoFrame>
    );
}
