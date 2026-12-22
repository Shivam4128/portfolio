import { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import type { ThreeEvent } from "@react-three/fiber";
import { BoxGeometry, EdgesGeometry, MathUtils, Object3D } from "three";
import type { Group, InstancedMesh } from "three";
import { architectureLayers } from "../../content/architecture.ts";
import type { ResolvedTheme } from "../../lib/theme.ts";

/**
 * The hero scene: the four architecture layers as a stack of glass slabs, with data
 * particles falling through them from Controller (top) to Wrapper (bottom).
 * Loaded lazily, so three.js never blocks first paint.
 */

const slabSize = 3;
const slabHeight = 0.09;
const particleCount = 44;

type Palette = {
    accent: string;
    slab: string;
    detail: string;
};

const palettes: Record<ResolvedTheme, Palette> = {
    dark: {
        accent: "#c4f24a",
        slab: "#aab4c8",
        detail: "#f1f3f7",
    },
    light: {
        accent: "#3a6500",
        slab: "#5b6472",
        detail: "#0c0f12",
    },
};

/** Small blocks drawn on each slab: [x, z, width, depth]. Each layout hints at the layer's job. */
const slabDetails: Record<string, Array<[number, number, number, number]>> = {
    // Requests going out.
    controller: [
        [-0.9, -0.8, 0.5, 0.5],
        [0, -0.8, 0.5, 0.5],
        [0.9, -0.8, 0.5, 0.5],
        [0, 0.55, 2.3, 0.2],
    ],
    // Rows being reshaped.
    transformer: [
        [-0.45, -0.9, 1.4, 0.16],
        [0.2, -0.3, 2.1, 0.16],
        [-0.2, 0.3, 1.7, 0.16],
        [0.35, 0.9, 1.2, 0.16],
    ],
    // A page layout.
    builder: [
        [0, -1.05, 2.4, 0.3],
        [-0.95, 0.25, 0.5, 1.9],
        [0.3, -0.25, 1.6, 0.9],
        [-0.15, 0.8, 0.7, 0.7],
        [0.75, 0.8, 0.7, 0.7],
    ],
    // The frame that joins the two ends.
    wrapper: [
        [0, -1.15, 2.5, 0.12],
        [0, 1.15, 2.5, 0.12],
        [-1.19, 0, 0.12, 2.18],
        [1.19, 0, 0.12, 2.18],
    ],
};

type Interaction = {
    dragRotation: number;
    pointerX: number;
    pointerY: number;
    isPointerInside: boolean;
};

function Slab(props: {
    layerId: string;
    index: number;
    isActive: boolean;
    palette: Palette;
    interaction: React.RefObject<Interaction>;
    animate: boolean;
    onHover: (layerId: string | null) => void;
    onSelect: (layerId: string) => void;
}) {
    const groupRef = useRef<Group | null>(null);
    const edges = useMemo(function createEdges() {
        return new EdgesGeometry(new BoxGeometry(slabSize, slabHeight, slabSize));
    }, []);
    const centeredIndex = (architectureLayers.length - 1) / 2 - props.index;

    useFrame(function spreadLayers(_state, delta) {
        const group = groupRef.current;

        if (group === null) {
            return;
        }

        // The stack opens up while the pointer is over the scene.
        const gap = props.interaction.current.isPointerInside === true ? 1.02 : 0.74;
        const targetY = centeredIndex * gap;
        group.position.y = props.animate === true ? MathUtils.damp(group.position.y, targetY, 6, delta) : targetY;
    });

    function onPointerOver(event: ThreeEvent<PointerEvent>) {
        event.stopPropagation();
        props.onHover(props.layerId);
    }

    function onPointerOut() {
        props.onHover(null);
    }

    function onClick(event: ThreeEvent<MouseEvent>) {
        event.stopPropagation();
        props.onSelect(props.layerId);
    }

    return (
        <group ref={groupRef} position={[0, centeredIndex * 0.74, 0]}>
            <mesh onPointerOver={onPointerOver} onPointerOut={onPointerOut} onClick={onClick}>
                <boxGeometry args={[slabSize, slabHeight, slabSize]} />
                <meshStandardMaterial
                    color={props.isActive === true ? props.palette.accent : props.palette.slab}
                    transparent
                    opacity={props.isActive === true ? 0.3 : 0.13}
                    roughness={0.35}
                    depthWrite={false}
                />
            </mesh>
            <lineSegments geometry={edges}>
                <lineBasicMaterial
                    color={props.isActive === true ? props.palette.accent : props.palette.slab}
                    transparent
                    opacity={props.isActive === true ? 1 : 0.55}
                />
            </lineSegments>
            {(slabDetails[props.layerId] ?? []).map(function renderDetail(detail, detailIndex) {
                return (
                    <mesh key={detailIndex} position={[detail[0], slabHeight / 2 + 0.025, detail[1]]}>
                        <boxGeometry args={[detail[2], 0.05, detail[3]]} />
                        <meshStandardMaterial
                            color={props.isActive === true ? props.palette.accent : props.palette.detail}
                            transparent
                            opacity={props.isActive === true ? 0.95 : 0.5}
                            roughness={0.5}
                        />
                    </mesh>
                );
            })}
        </group>
    );
}

function Particles(props: {
    palette: Palette;
    animate: boolean;
}) {
    const meshRef = useRef<InstancedMesh | null>(null);
    const helper = useMemo(function createHelper() {
        return new Object3D();
    }, []);
    const seeds = useMemo(function createSeeds() {
        const result: Array<{ x: number; z: number; offset: number; speed: number }> = [];

        // Deterministic pseudo-random spread, so the scene looks the same on every load.
        for (let index = 0; index < particleCount; index += 1) {
            const a = Math.sin(index * 12.9898) * 43758.5453;
            const b = Math.sin(index * 78.233) * 12543.1337;
            const c = Math.sin(index * 39.425) * 9631.7711;
            result.push({
                x: ((a - Math.floor(a)) - 0.5) * 2.5,
                z: ((b - Math.floor(b)) - 0.5) * 2.5,
                offset: c - Math.floor(c),
                speed: 0.1 + (a - Math.floor(a)) * 0.1,
            });
        }

        return result;
    }, []);

    useFrame(function moveParticles(state) {
        const mesh = meshRef.current;

        if (mesh === null) {
            return;
        }

        const time = props.animate === true ? state.clock.elapsedTime : 0;
        const travel = 4.6;

        seeds.forEach(function placeParticle(seed, index) {
            const progress = (seed.offset + time * seed.speed) % 1;
            // Fade in and out at the ends by scaling.
            const scale = Math.sin(progress * Math.PI);
            helper.position.set(seed.x, travel / 2 - progress * travel, seed.z);
            helper.scale.setScalar(0.4 + scale * 0.9);
            helper.updateMatrix();
            mesh.setMatrixAt(index, helper.matrix);
        });

        mesh.instanceMatrix.needsUpdate = true;
    });

    return (
        <instancedMesh ref={meshRef} args={[undefined, undefined, particleCount]}>
            <boxGeometry args={[0.045, 0.16, 0.045]} />
            <meshBasicMaterial color={props.palette.accent} transparent opacity={0.85} />
        </instancedMesh>
    );
}

function Stack(props: {
    activeLayerId: string | null;
    palette: Palette;
    interaction: React.RefObject<Interaction>;
    animate: boolean;
    onHover: (layerId: string | null) => void;
    onSelect: (layerId: string) => void;
}) {
    const groupRef = useRef<Group | null>(null);

    useFrame(function rotateStack(state, delta) {
        const group = groupRef.current;

        if (group === null) {
            return;
        }

        const interaction = props.interaction.current;
        const idle = props.animate === true ? Math.sin(state.clock.elapsedTime * 0.35) * 0.22 : 0;
        const targetY = interaction.dragRotation + idle + interaction.pointerX * 0.25;
        const targetX = interaction.pointerY * 0.12;

        if (props.animate === false) {
            group.rotation.set(targetX, targetY, 0);
            return;
        }

        group.rotation.y = MathUtils.damp(group.rotation.y, targetY, 5, delta);
        group.rotation.x = MathUtils.damp(group.rotation.x, targetX, 5, delta);
    });

    return (
        <group ref={groupRef}>
            {architectureLayers.map(function renderSlab(layer, index) {
                return (
                    <Slab
                        key={layer.id}
                        layerId={layer.id}
                        index={index}
                        isActive={layer.id === props.activeLayerId}
                        palette={props.palette}
                        interaction={props.interaction}
                        animate={props.animate}
                        onHover={props.onHover}
                        onSelect={props.onSelect}
                    />
                );
            })}
            <Particles palette={props.palette} animate={props.animate} />
        </group>
    );
}

export default function LayerStackScene(props: {
    theme: ResolvedTheme;
    activeLayerId: string | null;
    reducedMotion: boolean;
    onHover: (layerId: string | null) => void;
    onSelect: (layerId: string) => void;
}) {
    const interaction = useRef<Interaction>({
        dragRotation: 0,
        pointerX: 0,
        pointerY: 0,
        isPointerInside: false,
    });
    const drag = useRef<{ pointerId: number; lastX: number } | null>(null);
    const palette = palettes[props.theme];
    const animate = props.reducedMotion === false;

    function onPointerDown(event: React.PointerEvent<HTMLDivElement>) {
        drag.current = {
            pointerId: event.pointerId,
            lastX: event.clientX,
        };
        event.currentTarget.setPointerCapture(event.pointerId);
    }

    function onPointerMove(event: React.PointerEvent<HTMLDivElement>) {
        const bounds = event.currentTarget.getBoundingClientRect();
        interaction.current.pointerX = ((event.clientX - bounds.left) / bounds.width - 0.5) * 2;
        interaction.current.pointerY = ((event.clientY - bounds.top) / bounds.height - 0.5) * 2;

        if (drag.current !== null && drag.current.pointerId === event.pointerId) {
            interaction.current.dragRotation += (event.clientX - drag.current.lastX) * 0.012;
            drag.current.lastX = event.clientX;
        }
    }

    function onPointerUp() {
        drag.current = null;
    }

    function onPointerEnter() {
        interaction.current.isPointerInside = true;
    }

    function onPointerLeave() {
        interaction.current.isPointerInside = false;
        interaction.current.pointerX = 0;
        interaction.current.pointerY = 0;
        drag.current = null;
    }

    return (
        <div
            className="h-full w-full cursor-grab touch-pan-y active:cursor-grabbing"
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={onPointerUp}
            onPointerCancel={onPointerUp}
            onPointerEnter={onPointerEnter}
            onPointerLeave={onPointerLeave}
        >
            <Canvas
                dpr={[1, 2]}
                camera={{
                    position: [5.9, 4.3, 5.9],
                    fov: 34,
                }}
                gl={{
                    antialias: true,
                    alpha: true,
                }}
                // Interaction is the only thing that changes a reduced-motion scene, and each
                // interaction re-renders React, which invalidates a demand-driven frame loop.
                frameloop={animate === true ? "always" : "demand"}
            >
                <ambientLight intensity={1.6} />
                <directionalLight position={[4, 8, 3]} intensity={2.2} />
                <Stack
                    activeLayerId={props.activeLayerId}
                    palette={palette}
                    interaction={interaction}
                    animate={animate}
                    onHover={props.onHover}
                    onSelect={props.onSelect}
                />
            </Canvas>
        </div>
    );
}
