import { useEffect } from "react";
import type { ReactNode } from "react";
import { HeadContent, Outlet } from "@tanstack/react-router";
import { SiteFooter } from "./SiteFooter.tsx";
import { SiteHeader } from "./SiteHeader.tsx";
import { CommandPalette } from "../ui/CommandPalette.tsx";

export function RootShell(props: {
    children: ReactNode;
}) {
    useEffect(function trackSpotlight() {
        // Cards with `.spotlight` read these variables to place a highlight under the pointer.
        function onPointerMove(event: PointerEvent) {
            if (event.target instanceof Element === false) {
                return;
            }

            const card = event.target.closest<HTMLElement>(".spotlight");

            if (card === null) {
                return;
            }

            const bounds = card.getBoundingClientRect();
            card.style.setProperty("--spot-x", `${event.clientX - bounds.left}px`);
            card.style.setProperty("--spot-y", `${event.clientY - bounds.top}px`);
        }

        document.addEventListener("pointermove", onPointerMove, {
            passive: true,
        });

        return function removeListener() {
            document.removeEventListener("pointermove", onPointerMove);
        };
    }, []);

    return (
        <>
            <HeadContent />
            <a
                href="#main-content"
                className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-canvas-raised focus:px-4 focus:py-2"
            >
                Skip to content
            </a>
            <SiteHeader />
            <main id="main-content">{props.children}</main>
            <SiteFooter />
            <CommandPalette />
        </>
    );
}

export function RootOutlet() {
    return <Outlet />;
}
