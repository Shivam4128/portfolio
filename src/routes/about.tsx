import { createFileRoute } from "@tanstack/react-router";
import { AboutPage } from "../components/pages/AboutPage.tsx";
import { pageMetadata } from "../content/portfolio.ts";
import { createPageMeta } from "../lib/metadata.ts";

export const Route = createFileRoute("/about")({
    head: function aboutHead() {
        return {
            meta: createPageMeta(pageMetadata.about),
        };
    },
    component: AboutPage,
});
