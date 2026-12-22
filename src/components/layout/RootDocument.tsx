import type { ReactNode } from "react";
import { HeadContent, Outlet } from "@tanstack/react-router";
import { Marquee } from "./Marquee.tsx";
import { SiteFooter } from "./SiteFooter.tsx";
import { SiteHeader } from "./SiteHeader.tsx";
import { CommandPalette } from "../ui/CommandPalette.tsx";

export function RootShell(props: {
    children: ReactNode;
}) {
    return (
        <>
            <HeadContent />
            <a
                href="#main-content"
                className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:border-2 focus:border-line-strong focus:bg-accent focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:font-bold focus:tracking-widest focus:text-accent-ink focus:uppercase"
            >
                Skip to content
            </a>
            <Marquee />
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
