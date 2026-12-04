import { createFileRoute } from "@tanstack/react-router";
import { NotFoundPage } from "../components/layout/NotFoundPage.tsx";
import { pageMetadata } from "../content/portfolio.ts";
import { createPageMeta } from "../lib/metadata.ts";

export const Route = createFileRoute("/$")({
    head: function notFoundHead() {
        return {
            meta: createPageMeta(pageMetadata.notFound),
        };
    },
    component: NotFoundPage,
});
