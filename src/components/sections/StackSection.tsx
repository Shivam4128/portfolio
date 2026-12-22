import { stackContent, stackPillLimit } from "../../content/home.ts";
import { skillGroups } from "../../content/skills.ts";
import { PageContainer } from "../layout/PageContainer.tsx";
import { Reveal } from "../ui/Reveal.tsx";
import { SectionHeading } from "../ui/SectionHeading.tsx";

function getSkills(skillGroupId: string): Array<string> {
    const group = skillGroups.find(function findGroup(candidate) {
        return candidate.id === skillGroupId;
    });

    return group === undefined ? [] : group.skills.slice(0, stackPillLimit);
}

/** (01) What I work with: one row per area, with the matching skills as pills. */
export function StackSection() {
    return (
        <section id="stack" aria-labelledby="stack-heading">
            <PageContainer>
                <Reveal className="py-20 sm:py-24 lg:py-28">
                    <SectionHeading
                        id="stack-heading"
                        index={stackContent.index}
                        title={stackContent.title}
                        eyebrow={stackContent.note}
                    />
                    <ol>
                        {stackContent.rows.map(function renderRow(row, index) {
                            return (
                                <li key={row.id} className="stack-row">
                                    <span className="stack-numeral font-display" aria-hidden="true">
                                        0{index + 1}
                                    </span>
                                    <div className="min-w-0">
                                        <h3 className="font-display text-4xl text-ink sm:text-5xl lg:text-6xl">{row.title}</h3>
                                        <p className="mt-3 max-w-lg text-[0.9375rem] leading-relaxed text-muted">{row.description}</p>
                                    </div>
                                    <ul className="stack-pills">
                                        {getSkills(row.skillGroupId).map(function renderSkill(skill) {
                                            return (
                                                <li key={skill} className="pill bg-canvas text-ink">
                                                    {skill}
                                                </li>
                                            );
                                        })}
                                    </ul>
                                </li>
                            );
                        })}
                    </ol>
                </Reveal>
            </PageContainer>
        </section>
    );
}
