import { Component, Suspense, lazy, useState } from "react";
import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { architectureLayers, architecturePrinciple } from "../../content/architecture.ts";
import { heroContent } from "../../content/home.ts";
import { usePrefersReducedMotion } from "../../hooks/usePrefersReducedMotion.ts";
import type { ResolvedTheme } from "../../lib/theme.ts";
import { joinClasses } from "../../lib/joinClasses.ts";

/** The card behind the scene is lime in both themes, so the scene always uses its light palette. */
const sceneTheme: ResolvedTheme = "light";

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
 * 3D stack inside a framed lime card. The canvas is decorative for assistive technology; the layer buttons and the
 * caption underneath carry the same information and work from the keyboard.
 */
export function LayerStack() {
    const reducedMotion = usePrefersReducedMotion();
    const [hoveredId, setHoveredId] = useState<string | null>(null);
    const [selectedId, setSelectedId] = useState(architectureLayers[0]?.id ?? "");
    const activeLayerId = hoveredId ?? selectedId;
    const activeLayer = architectureLayers.find(function findActive(layer) {
        return layer.id === activeLayerId;
    });
    const fallback = <StaticStack activeLayerId={activeLayerId} />;

    return (
        <figure className="hero-stack frame bg-card-lime text-accent-ink">
            <div className="flex items-baseline justify-between gap-4 px-5 pt-5">
                <p className="label-plain" aria-hidden="true">
                    {"// "}
                    {heroContent.stackHint}
                </p>
                <Link to="/projects" hash={architecturePrinciple.caseStudyProjectId} className="hero-stack-link label-plain">
                    {heroContent.caseStudyLabel} <span aria-hidden="true">→</span>
                </Link>
            </div>
            <div className="hero-stack-scene" aria-hidden="true">
                <SceneBoundary fallback={fallback}>
                    <Suspense fallback={fallback}>
                        <LayerStackScene
                            theme={sceneTheme}
                            activeLayerId={activeLayerId}
                            reducedMotion={reducedMotion}
                            onHover={setHoveredId}
                            onSelect={setSelectedId}
                        />
                    </Suspense>
                </SceneBoundary>
            </div>
            <figcaption className="px-3 pb-3">
                <div className="grid grid-cols-2 gap-2" role="group" aria-label="Architecture layers">
                    {architectureLayers.map(function renderLayerButton(layer, index) {
                        const isActive = layer.id === activeLayerId;

                        return (
                            <button
                                key={layer.id}
                                type="button"
                                aria-pressed={layer.id === selectedId}
                                className={joinClasses(["hero-stack-pill", isActive === true ? "is-active" : false])}
                                onClick={function selectLayer() {
                                    setSelectedId(layer.id);
                                }}
                            >
                                <span className="opacity-60">0{index + 1}</span>
                                {layer.name}
                            </button>
                        );
                    })}
                </div>
                {activeLayer !== undefined ? (
                    <p className="hero-stack-caption">
                        <span aria-hidden="true">{"// "}</span>
                        <span className="font-bold">{activeLayer.name}.</span> {activeLayer.statement}
                    </p>
                ) : null}
            </figcaption>
        </figure>
    );
}
