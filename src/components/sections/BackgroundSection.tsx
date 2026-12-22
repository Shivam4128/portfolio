import { awards, education, experienceRoles, mentoring } from "../../content/experience.ts";
import { engineeringInterests, profile } from "../../content/portfolio.ts";
import { Button } from "../ui/Button.tsx";
import { SectionHeading } from "../ui/SectionHeading.tsx";

function formatIndex(position: number): string {
    return String(position + 1).padStart(2, "0");
}

export function IntroductionSection() {
    const currentRole = experienceRoles.find(function isCurrent(role) {
        return role.isCurrent === true;
    });
    const facts: Array<{ label: string; value: string }> = [];

    if (currentRole !== undefined) {
        facts.push({ label: "Role", value: currentRole.title });
        facts.push({ label: "Company", value: currentRole.employer });
        facts.push({ label: "Location", value: `${currentRole.location}, ${profile.location}` });
    }

    facts.push({ label: "Education", value: `${education.degree}, ${education.institution}` });

    return (
        <div className="mt-10 grid gap-12 sm:mt-14 lg:grid-cols-[minmax(0,1fr)_24rem] lg:gap-16">
            <div className="min-w-0">
                <div className="max-w-2xl">
                    <p className="text-base leading-relaxed text-ink sm:text-lg">{profile.shortIntroduction}</p>
                    <p className="mt-5 text-[0.9375rem] leading-relaxed text-muted">{profile.about}</p>
                </div>
                <section className="mt-12" aria-labelledby="interests-heading">
                    <h2 id="interests-heading" className="label-mono">
                        Engineering interests
                    </h2>
                    <hr className="rule-dashed mt-4" />
                    <ol>
                        {engineeringInterests.map(function renderInterest(interest, position) {
                            return (
                                <li
                                    key={interest}
                                    className="flex items-baseline gap-5 border-b-2 border-dashed border-rule py-3.5 text-[0.9375rem] leading-relaxed text-ink"
                                >
                                    <span className="label-plain row-numeral w-6 shrink-0" aria-hidden="true">
                                        {formatIndex(position)}
                                    </span>
                                    <span className="min-w-0">{interest}</span>
                                </li>
                            );
                        })}
                    </ol>
                </section>
            </div>
            <aside className="frame self-start bg-card-lime p-6 text-accent-ink sm:p-8" aria-labelledby="facts-heading">
                <h2 id="facts-heading" className="label-mono text-accent-ink">
                    At a glance
                </h2>
                <img
                    src={profile.photo.src}
                    alt={profile.photo.alt}
                    width={600}
                    height={800}
                    loading="lazy"
                    className="mt-5 aspect-[4/5] w-full rounded-xl border-2 border-accent-ink object-cover object-top"
                />
                <p className="mt-6 font-display text-4xl sm:text-5xl">{profile.name}</p>
                <dl className="mt-6">
                    {facts.map(function renderFact(fact) {
                        return (
                            <div key={fact.label} className="border-t-2 border-dashed border-accent-ink/40 py-3.5">
                                <dt className="label-plain">{fact.label}</dt>
                                <dd className="mt-1.5 text-[0.9375rem] leading-snug">{fact.value}</dd>
                            </div>
                        );
                    })}
                </dl>
                <div className="mt-4">
                    <Button to="/about" hash="contact" variant="secondary">
                        Send a note <span aria-hidden="true">→</span>
                    </Button>
                </div>
            </aside>
        </div>
    );
}

const cardClassName = "frame flex h-full flex-col p-6 text-accent-ink sm:p-8";

export function CredentialsSection() {
    return (
        <section className="mt-24 sm:mt-32" aria-labelledby="credentials-heading">
            <SectionHeading id="credentials-heading" index="02" eyebrow="Education · Awards · Mentoring" title="Credentials" />
            <div className={awards.length === 1 ? "mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3" : "mt-10 grid gap-5 md:grid-cols-2"}>
                <article className={`${cardClassName} bg-card-lime`} aria-labelledby="education-heading">
                    <p className="label-mono text-accent-ink">Education</p>
                    <h3 id="education-heading" className="mt-5 font-display text-3xl text-balance sm:text-4xl">
                        {education.institution}
                    </h3>
                    <p className="mt-4 text-[0.9375rem] leading-relaxed">
                        {education.degree}, {education.discipline}
                    </p>
                    <div className="mt-auto pt-6">
                        <p className="label-plain flex flex-wrap gap-x-4 gap-y-1 border-t-2 border-dashed border-accent-ink/40 pt-4 leading-relaxed">
                            <span>{education.dates}</span>
                            <span>CGPA {education.cgpa}</span>
                        </p>
                    </div>
                </article>
                {awards.map(function renderAward(award) {
                    return (
                        <article key={award.id} className={`${cardClassName} bg-card-green`} aria-labelledby={`${award.id}-heading`}>
                            <p className="label-mono text-accent-ink">Award</p>
                            <h3 id={`${award.id}-heading`} className="mt-5 font-display text-3xl text-balance sm:text-4xl">
                                {award.title}
                            </h3>
                            <p className="mt-4 text-[0.9375rem] leading-relaxed">{award.description}</p>
                        </article>
                    );
                })}
                <article className={`${cardClassName} bg-card-yellow`} aria-labelledby="mentoring-heading">
                    <p className="label-mono text-accent-ink">Beyond work</p>
                    <h3 id="mentoring-heading" className="mt-5 font-display text-3xl text-balance sm:text-4xl">
                        Mentoring
                    </h3>
                    <p className="mt-4 text-[0.9375rem] leading-relaxed">{mentoring.statement}</p>
                </article>
            </div>
        </section>
    );
}
