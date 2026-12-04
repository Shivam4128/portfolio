import { createRootRoute } from "@tanstack/react-router";
import { NotFoundPage } from "../components/layout/NotFoundPage.tsx";
import { RootOutlet, RootShell } from "../components/layout/RootDocument.tsx";
import { pageMetadata } from "../content/portfolio.ts";
import { createPageMeta } from "../lib/metadata.ts";

export const Route = createRootRoute({
    head: function rootHead() {
        return {
            meta: createPageMeta(pageMetadata.home),
            links: [
                {
                    rel: "icon",
                    href: "/favicon.svg",
                    type: "image/svg+xml",
                },
            ],
        };
    },
    shellComponent: RootShell,
    component: RootOutlet,
    notFoundComponent: NotFoundPage,
});
