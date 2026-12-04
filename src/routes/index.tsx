import { createFileRoute } from "@tanstack/react-router";
import { HomePage } from "../components/pages/HomePage.tsx";
import { pageMetadata } from "../content/portfolio.ts";
import { createPageMeta } from "../lib/metadata.ts";

export const Route = createFileRoute("/")({
    head: function homeHead() {
        return {
            meta: createPageMeta(pageMetadata.home),
        };
    },
    component: HomePage,
});
