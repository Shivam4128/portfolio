import { createFileRoute } from "@tanstack/react-router";
import { ProjectsPage } from "../components/pages/ProjectsPage.tsx";
import { pageMetadata } from "../content/portfolio.ts";
import { createPageMeta } from "../lib/metadata.ts";
import { projectsSearchSchema } from "../lib/projectsSearch.ts";
import type { ProjectsSearch } from "../lib/projectsSearch.ts";

export const Route = createFileRoute("/projects")({
    validateSearch: function validateProjectsSearch(search: Record<string, unknown>): ProjectsSearch {
        return projectsSearchSchema.parse(search);
    },
    head: function projectsHead() {
        return {
            meta: createPageMeta(pageMetadata.projects),
        };
    },
    component: ProjectsPage,
});
