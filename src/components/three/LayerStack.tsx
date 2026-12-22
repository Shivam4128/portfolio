import { Component, Suspense, lazy, useState } from "react";
import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { architectureLayers, architecturePrinciple } from "../../content/architecture.ts";
import { usePrefersReducedMotion } from "../../hooks/usePrefersReducedMotion.ts";
import { useResolvedTheme } from "../../hooks/useResolvedTheme.ts";
import { joinClasses } from "../../lib/joinClasses.ts";

const LayerStackScene = lazy(function loadScene() {
    return import("./LayerStackScene.tsx");
});

/** Shown while three.js loads, and permanently if WebGL is unavailable. */
function StaticStack(props: {
    activeLayerId: string | null;
}) {
    return (
        <div className="stack-fallback" aria-hidden="true">
            {architectureLayers.map(function renderLayer(layer, index) {
                return (
                    <span
                        key={layer.id}
                        className={layer.id === props.activeLayerId ? "is-active" : undefined}
                        style={{
                            "--layer-index": index,
                        } as React.CSSProperties}
                    />
                );
            })}
        </div>
    );
}

class SceneBoundary extends Component<{ fallback: ReactNode; children: ReactNode }, { hasFailed: boolean }> {
    state = {
        hasFailed: false,
    };

    static getDerivedStateFromError() {
        return {
            hasFailed: true,
        };
    }

    render() {
        return this.state.hasFailed === true ? this.props.fallback : this.props.children;
    }
}

/**
 * Hero visual: the Controller → Transformer → Builder → Wrapper separation as an interactive
 * 3D stack. The canvas is decorative for assistive technology; the layer buttons and the
 * caption underneath carry the same information and work from the keyboard.
 */
export function LayerStack() {
    const theme = useResolvedTheme();
    const reducedMotion = usePrefersReducedMotion();
    const [hoveredId, setHoveredId] = useState<string | null>(null);
    const [selectedId, setSelectedId] = useState(architectureLayers[0]?.id ?? "");
    const activeLayerId = hoveredId ?? selectedId;
    const activeLayer = architectureLayers.find(function findActive(layer) {
        return layer.id === activeLayerId;
    });
    const fallback = <StaticStack activeLayerId={activeLayerId} />;

    return (
        <figure className="relative">
            <div className="relative h-80 sm:h-[26rem] lg:h-[30rem]" aria-hidden="true">
                <SceneBoundary fallback={fallback}>
                    <Suspense fallback={fallback}>
                        <LayerStackScene
                            theme={theme}
                            activeLayerId={activeLayerId}
                            reducedMotion={reducedMotion}
                            onHover={setHoveredId}
                            onSelect={setSelectedId}
                        />
                    </Suspense>
                </SceneBoundary>
                <p className="pointer-events-none absolute top-3 right-3 font-mono text-[0.6875rem] tracking-[0.08em] text-muted uppercase">
                    Drag to rotate
                </p>
            </div>
            <figcaption className="rounded-panel border border-line bg-canvas-raised/80 p-4 backdrop-blur-sm sm:p-5">
                <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-4" role="group" aria-label="Architecture layers">
                    {architectureLayers.map(function renderLayerButton(layer, index) {
                        const isActive = layer.id === activeLayerId;

                        return (
                            <button
                                key={layer.id}
                                type="button"
                                aria-pressed={layer.id === selectedId}
                                className={joinClasses([
                                    "inline-flex min-h-9 cursor-pointer items-center justify-center gap-1.5 rounded-full border px-2 font-mono text-xs transition-colors",
                                    isActive === true
                                        ? "border-accent bg-accent text-canvas"
                                        : "border-line text-muted hover:border-line-strong hover:text-ink",
                                ])}
                                onClick={function selectLayer() {
                                    setSelectedId(layer.id);
                                }}
                            >
                                <span className="opacity-70">0{index + 1}</span>
                                {layer.name}
                            </button>
                        );
                    })}
                </div>
                {activeLayer !== undefined ? (
                    <p className="mt-3 text-sm leading-relaxed text-ink">
                        <span className="font-semibold">{activeLayer.name}.</span> {activeLayer.statement}
                    </p>
                ) : null}
                <p className="mt-2 text-xs leading-relaxed text-muted">
                    How I separate responsibilities in configuration-driven pages.{" "}
                    <Link
                        to="/projects"
                        hash={architecturePrinciple.caseStudyProjectId}
                        className="font-semibold text-accent underline underline-offset-4"
                    >
                        Read the case study
                    </Link>
                </p>
            </figcaption>
        </figure>
    );
}
