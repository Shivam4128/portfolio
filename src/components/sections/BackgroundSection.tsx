import { engineeringInterests, profile } from "../../content/portfolio.ts";
import { education, mentoring, publicExperience } from "../../content/experience.ts";

export function BackgroundSection() {
    return (
        <div className="mt-10 max-w-3xl">
            <p className="text-lg leading-relaxed text-ink">{profile.shortIntroduction}</p>
            <p className="mt-4 leading-relaxed text-muted">{profile.about}</p>
            <section className="mt-12" aria-labelledby="interests-heading">
                <h2 id="interests-heading" className="font-display text-3xl text-ink">
                    Engineering interests
                </h2>
                <ul className="mt-4 list-disc space-y-2 pl-5 leading-relaxed text-muted">
                    {engineeringInterests.map(function renderInterest(interest) {
                        return <li key={interest}>{interest}</li>;
                    })}
                </ul>
            </section>
            <section className="mt-12" aria-labelledby="about-experience-heading">
                <h2 id="about-experience-heading" className="font-display text-3xl text-ink">
                    Experience
                </h2>
                <h3 className="mt-4 text-xl font-semibold text-ink">{publicExperience.title}</h3>
                <p className="mt-1 text-muted">{publicExperience.employer}</p>
                <p className="mt-4 leading-relaxed text-muted">{publicExperience.summary}</p>
            </section>
            <section className="mt-12" aria-labelledby="education-heading">
                <h2 id="education-heading" className="font-display text-3xl text-ink">
                    Education
                </h2>
                <h3 className="mt-4 text-xl font-semibold text-ink">{education.institution}</h3>
                <p className="mt-2 leading-relaxed text-muted">
                    {education.degree}, {education.discipline}
                </p>
                <p className="mt-1 text-muted">
                    {education.dates}
                    <span aria-hidden="true"> · </span>
                    {education.location}
                </p>
                <p className="mt-1 text-muted">CGPA {education.cgpa}</p>
            </section>
            <section className="mt-12" aria-labelledby="mentoring-heading">
                <h2 id="mentoring-heading" className="font-display text-3xl text-ink">
                    Mentoring
                </h2>
                <p className="mt-4 leading-relaxed text-muted">{mentoring.statement}</p>
            </section>
        </div>
    );
}
