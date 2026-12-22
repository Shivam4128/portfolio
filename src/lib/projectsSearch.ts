import { z } from "zod";

// Search params for /projects. Invalid values fall back to "no filter" instead of erroring,
// so a mistyped or stale shared link still opens the page.
export const projectsSearchSchema = z.object({
    group: z.enum(["featured", "further", "earlier"]).optional().catch(undefined),
    tech: z.string().min(1).max(60).optional().catch(undefined),
});

export type ProjectsSearch = z.infer<typeof projectsSearchSchema>;
