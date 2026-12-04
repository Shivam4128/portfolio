import type { ReactNode } from "react";
import { HeadContent, Outlet } from "@tanstack/react-router";
import { SiteFooter } from "./SiteFooter.tsx";
import { SiteHeader } from "./SiteHeader.tsx";

export function RootShell(props: {
    children: ReactNode;
}) {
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
        </>
    );
}

export function RootOutlet() {
    return <Outlet />;
}
