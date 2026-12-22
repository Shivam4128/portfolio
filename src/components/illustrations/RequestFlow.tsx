import { useState } from "react";
import { requestFlowContent } from "../../content/home.ts";
import { usePrefersReducedMotion } from "../../hooks/usePrefersReducedMotion.ts";
import { joinClasses } from "../../lib/joinClasses.ts";

/**
 * Hero illustration: the path of one request through a backend, drawn as a small service map.
 * It is a generic picture, not a diagram of any real system. Nodes can be hovered or selected;
 * the caption below describes the active one. Dots travel along the edges unless the visitor
 * prefers reduced motion.
 */
const nodeWidth = 104;
const nodeHeight = 46;

type FlowNodeLayout = {
    x: number;
    y: number;
};

// Positions inside the 482 × 260 viewBox, keyed by node id from the content file.
const layout: Record<string, FlowNodeLayout> = {
    client: { x: 6, y: 127 },
    api: { x: 126, y: 127 },
    service: { x: 246, y: 127 },
    database: { x: 372, y: 34 },
    cache: { x: 372, y: 127 },
    traces: { x: 372, y: 220 },
};

const edges: Array<{ id: string; from: string; to: string; path: string; duration: string; delay: string }> = [
    { id: "client-api", from: "client", to: "api", path: "M110 150 H126", duration: "1.2s", delay: "0s" },
    { id: "api-service", from: "api", to: "service", path: "M230 150 H246", duration: "1.2s", delay: "0.4s" },
    { id: "service-database", from: "service", to: "database", path: "M350 140 C366 140 356 57 372 57", duration: "1.8s", delay: "0.8s" },
    { id: "service-cache", from: "service", to: "cache", path: "M350 150 H372", duration: "1.2s", delay: "1.1s" },
    { id: "service-traces", from: "service", to: "traces", path: "M350 160 C366 160 356 243 372 243", duration: "1.8s", delay: "1.4s" },
];

export function RequestFlow() {
    const reducedMotion = usePrefersReducedMotion();
    const [hoveredId, setHoveredId] = useState<string | null>(null);
    const [selectedId, setSelectedId] = useState(requestFlowContent.nodes[2]?.id ?? "");
    const activeId = hoveredId ?? selectedId;
    const activeNode = requestFlowContent.nodes.find(function findActive(node) {
        return node.id === activeId;
    });

    return (
        <figure className="hero-stack frame bg-card-lime text-accent-ink">
            <div className="flex items-baseline justify-between gap-4 px-5 pt-5">
                <p className="label-plain" aria-hidden="true">
                    {"// "}
                    {requestFlowContent.label}
                </p>
                <p className="label-plain opacity-70">{requestFlowContent.note}</p>
            </div>
            <div className="px-4 pt-6 pb-4" aria-hidden="true">
                <svg viewBox="0 20 482 260" className="request-flow block w-full">
                    {edges.map(function renderEdge(edge) {
                        const isActive = edge.from === activeId || edge.to === activeId;

                        return (
                            <g key={edge.id}>
                                <path
                                    d={edge.path}
                                    fill="none"
                                    stroke="var(--color-accent-ink)"
                                    strokeWidth={isActive === true ? 3 : 2}
                                    strokeDasharray={isActive === true ? undefined : "5 5"}
                                />
                                {reducedMotion === false ? (
                                    <circle r="4.5" fill="var(--color-accent-ink)">
                                        <animateMotion dur={edge.duration} begin={edge.delay} repeatCount="indefinite" path={edge.path} />
                                    </circle>
                                ) : null}
                            </g>
                        );
                    })}
                    {requestFlowContent.nodes.map(function renderNode(node) {
                        const position = layout[node.id];

                        if (position === undefined) {
                            return null;
                        }

                        const isActive = node.id === activeId;

                        return (
                            <g
                                key={node.id}
                                className="request-flow-node"
                                onPointerEnter={function onEnter() {
                                    setHoveredId(node.id);
                                }}
                                onPointerLeave={function onLeave() {
                                    setHoveredId(null);
                                }}
                                onClick={function onSelect() {
                                    setSelectedId(node.id);
                                }}
                            >
                                <rect
                                    x={position.x}
                                    y={position.y}
                                    width={nodeWidth}
                                    height={nodeHeight}
                                    rx="12"
                                    fill={isActive === true ? "var(--color-accent-ink)" : "#fff4ec"}
                                    stroke="var(--color-accent-ink)"
                                    strokeWidth="2.5"
                                />
                                <text
                                    x={position.x + nodeWidth / 2}
                                    y={position.y + nodeHeight / 2 + 5}
                                    textAnchor="middle"
                                    fill={isActive === true ? "var(--color-accent)" : "var(--color-accent-ink)"}
                                    fontFamily="var(--font-mono)"
                                    fontSize="14"
                                    fontWeight="700"
                                    letterSpacing="0.06em"
                                >
                                    {node.name.toUpperCase()}
                                </text>
                            </g>
                        );
                    })}
                </svg>
            </div>
            <figcaption className="mt-auto px-3 pb-3">
                <div className="grid grid-cols-3 gap-2" role="group" aria-label={requestFlowContent.groupLabel}>
                    {requestFlowContent.nodes.map(function renderNodeButton(node) {
                        return (
                            <button
                                key={node.id}
                                type="button"
                                aria-pressed={node.id === selectedId}
                                className={joinClasses(["hero-stack-pill", node.id === activeId ? "is-active" : false])}
                                onClick={function selectNode() {
                                    setSelectedId(node.id);
                                }}
                            >
                                {node.name}
                            </button>
                        );
                    })}
                </div>
                {activeNode !== undefined ? (
                    <p className="hero-stack-caption">
                        <span aria-hidden="true">{"// "}</span>
                        <span className="font-bold">{activeNode.name}.</span> {activeNode.statement}
                    </p>
                ) : null}
            </figcaption>
        </figure>
    );
}
