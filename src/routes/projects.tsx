import { createFileRoute } from "@tanstack/react-router";
import { ProjectsPage } from "../components/pages/ProjectsPage.tsx";
import { pageMetadata } from "../content/portfolio.ts";
import { createPageMeta } from "../lib/metadata.ts";

export const Route = createFileRoute("/projects")({
    head: function projectsHead() {
        return {
            meta: createPageMeta(pageMetadata.projects),
        };
    },
    component: ProjectsPage,
});
