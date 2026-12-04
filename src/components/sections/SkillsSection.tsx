import { skillGroups } from "../../content/skills.ts";
import { SectionHeading } from "../ui/SectionHeading.tsx";
import { TagList } from "../ui/TagList.tsx";

export function SkillsSection() {
    return (
        <section className="mt-20" aria-labelledby="skills-heading">
            <SectionHeading
                id="skills-heading"
                eyebrow="Skills"
                title="Tools and foundations"
                description="A working list, not a claim of equal depth in every technology."
            />
            <div className="mt-8 grid gap-8 sm:grid-cols-2">
                {skillGroups.map(function renderGroup(group) {
                    return (
                        <section key={group.id} aria-labelledby={`${group.id}-heading`}>
                            <h3 id={`${group.id}-heading`} className="text-base font-semibold text-ink">
                                {group.title}
                            </h3>
                            {group.note !== null ? <p className="mt-1 text-sm text-muted">{group.note}</p> : null}
                            <div className="mt-3">
                                <TagList labels={group.skills} />
                            </div>
                        </section>
                    );
                })}
            </div>
        </section>
    );
}
