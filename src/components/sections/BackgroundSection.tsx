import { engineeringInterests, profile } from "../../content/portfolio.ts";
import { awards, education, mentoring } from "../../content/experience.ts";

export function IntroductionSection() {
    return (
        <div className="mt-10 grid gap-10 lg:grid-cols-[minmax(0,1fr)_22rem] lg:gap-16">
            <div className="max-w-3xl">
                <p className="text-xl leading-relaxed text-ink">{profile.shortIntroduction}</p>
                <p className="mt-4 leading-relaxed text-muted">{profile.about}</p>
            </div>
            <section aria-labelledby="interests-heading">
                <h2 id="interests-heading" className="label-mono">
                    Engineering interests
                </h2>
                <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-muted">
                    {engineeringInterests.map(function renderInterest(interest) {
                        return (
                            <li key={interest} className="border-b border-line pb-2.5">
                                {interest}
                            </li>
                        );
                    })}
                </ul>
            </section>
        </div>
    );
}

export function CredentialsSection() {
    return (
        <div className="mt-20 grid gap-4 md:grid-cols-3">
            <section className="rounded-panel border border-line bg-canvas-raised p-6" aria-labelledby="education-heading">
                <h2 id="education-heading" className="label-mono">
                    Education
                </h2>
                <h3 className="mt-4 font-display text-xl text-ink">{education.institution}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                    {education.degree}, {education.discipline}
                </p>
                <p className="mt-3 font-mono text-xs text-muted">
                    {education.dates}
                    <span aria-hidden="true"> · </span>
                    CGPA {education.cgpa}
                </p>
            </section>
            {awards.map(function renderAward(award) {
                return (
                    <section key={award.id} className="rounded-panel border border-line bg-canvas-raised p-6" aria-labelledby={`${award.id}-heading`}>
                        <h2 id={`${award.id}-heading`} className="label-mono">
                            Award
                        </h2>
                        <h3 className="mt-4 font-display text-xl text-ink">{award.title}</h3>
                        <p className="mt-2 text-sm leading-relaxed text-muted">{award.description}</p>
                    </section>
                );
            })}
            <section className="rounded-panel border border-line bg-canvas-raised p-6" aria-labelledby="mentoring-heading">
                <h2 id="mentoring-heading" className="label-mono">
                    Mentoring
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-muted">{mentoring.statement}</p>
            </section>
        </div>
    );
}
