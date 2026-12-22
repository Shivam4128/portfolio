import { useMemo, useState } from "react";
import { countryCodes } from "../../content/countryCodes.ts";
import { profileLinks } from "../../content/portfolio.ts";
import { getContactSubmissionSchema, getPhoneMaxLength, sendContactEmails, submitContactSubmission, type ContactSubmission } from "../../lib/contact.ts";
import { PageContainer } from "../layout/PageContainer.tsx";
import { Button } from "../ui/Button.tsx";
import { CopyEmailButton } from "../ui/CopyEmailButton.tsx";

export function ContactSection(props: {
    variant: "invitation" | "form";
}) {
    const isForm = props.variant === "form";
    const headingId = isForm === true ? "contact-heading" : "contact-invitation-heading";

    return (
        <section
            id={isForm === true ? "contact" : undefined}
            className="border-t border-line"
            aria-labelledby={headingId}
        >
            <PageContainer>
                <div className="py-16 sm:py-24">
                    <p className="label-mono">Contact</p>
                    <h2 id={headingId} className="mt-2 max-w-2xl font-display text-3xl text-balance text-ink sm:text-4xl">
                        {isForm === true ? "Send a note" : "Get in touch"}
                    </h2>
                    <p className="mt-3 max-w-xl leading-relaxed text-muted">
                        For a role, freelance work, collaboration, or a technical question.
                    </p>
                    {isForm === true ? (
                        <ContactForm />
                    ) : (
                        <div className="mt-8 flex flex-wrap gap-3">
                            <Button to="/about" hash="contact" variant="primary">
                                Contact
                            </Button>
                            <Button href={profileLinks.email} variant="secondary">
                                Email
                            </Button>
                            <CopyEmailButton />
                        </div>
                    )}
                </div>
            </PageContainer>
        </section>
    );
}

const defaultCountryCode = countryCodes.some(function isIndia(country) { return country.code === "+91"; }) === true ? "+91" : countryCodes[0]?.code ?? "";

function ContactForm() {
    const [form, setForm] = useState<ContactSubmission>({ name: "", email: "", countryCode: defaultCountryCode, contactNumber: "", note: "" });
    const [errors, setErrors] = useState<Record<string, string>>({});
    const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
    const [statusMessage, setStatusMessage] = useState("");
    const [isCountryMenuOpen, setIsCountryMenuOpen] = useState(false);
    const [countrySearch, setCountrySearch] = useState("");

    function updateField(field: keyof ContactSubmission, value: string) {
        setForm(function update(current) { return { ...current, [field]: value }; });
        setErrors(function clear(current) { const next = { ...current }; delete next[field]; return next; });
        setStatus("idle");
    }

    const selectedCountry = countryCodes.find(function findSelectedCountry(country) { return country.code === form.countryCode; });
    const filteredCountryCodes = useMemo(function filterCountryCodes() {
        const query = countrySearch.trim().toLowerCase();
        if (query.length === 0) return countryCodes;
        return countryCodes.filter(function matchCountry(country) {
            return country.name.toLowerCase().includes(query) || country.code.includes(query);
        });
    }, [countrySearch]);

    async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
        event.preventDefault();
        const parsed = getContactSubmissionSchema(countryCodes).safeParse(form);
        if (!parsed.success) {
            const nextErrors: Record<string, string> = {};
            for (const issue of parsed.error.issues) nextErrors[String(issue.path[0] ?? "form")] = issue.message;
            setErrors(nextErrors);
            return;
        }
        setStatus("sending");
        // Two independent channels: the note is stored, and it is emailed. The enquiry counts
        // as delivered if either one reached the site owner, so one outage does not lose it.
        const [saved, emails] = await Promise.all([submitContactSubmission(parsed.data), sendContactEmails(parsed.data)]);
        if (saved.success === false && emails.ownerNotified === false) {
            setStatus("error");
            setStatusMessage(saved.message);
            return;
        }
        setStatus("success");
        setStatusMessage(emails.visitorConfirmed === true ? `Thanks — your note has been sent. A confirmation is on its way to ${parsed.data.email}.` : "Thanks — your note has been sent.");
        setForm({ name: "", email: "", countryCode: defaultCountryCode, contactNumber: "", note: "" });
    }

    return (
        <form className="contact-form mt-8 max-w-2xl" onSubmit={handleSubmit} noValidate>
            <div className="grid gap-5 sm:grid-cols-2">
                <FormField label="Name" id="contact-name" value={form.name} error={errors.name} required onChange={(value) => updateField("name", value.replace(/[^\p{L}\p{M}\s'.-]/gu, ""))} />
                <FormField label="Email" id="contact-email" type="email" value={form.email} error={errors.email} required onChange={(value) => updateField("email", value)} />
            </div>
            <div className="mt-5">
                <label className="block text-sm font-semibold text-ink" htmlFor="contact-number">Contact number <span className="text-muted">(optional)</span></label>
                <div className="mt-2 flex gap-2">
                    <div className="relative w-52 shrink-0">
                        <button type="button" className="flex h-12 w-full items-center justify-between rounded-xl border border-line-strong bg-canvas-raised px-3 text-left text-sm text-ink disabled:cursor-not-allowed disabled:opacity-60" onClick={() => setIsCountryMenuOpen((current) => !current)} aria-haspopup="listbox" aria-expanded={isCountryMenuOpen} disabled={countryCodes.length === 0}>
                            <span className="truncate">{selectedCountry === undefined ? "Loading codes…" : `${selectedCountry.name} (${selectedCountry.code})`}</span>
                            <span className="ml-2 text-muted" aria-hidden="true">⌄</span>
                        </button>
                        {isCountryMenuOpen ? <div className="absolute left-0 top-14 z-20 w-full rounded-xl border border-line bg-canvas-raised p-2 shadow-lg">
                            <input autoFocus type="search" className="h-10 w-full rounded-lg border border-line px-3 text-sm text-ink" placeholder="Search country or code" value={countrySearch} onChange={(event) => setCountrySearch(event.target.value)} aria-label="Search country codes" />
                            <div className="mt-2 max-h-80 overflow-y-auto" role="listbox" aria-label="Country codes">
                                {filteredCountryCodes.map((country) => <button type="button" role="option" aria-selected={country.code === form.countryCode} key={country.code} className="flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-sm text-ink hover:bg-canvas" onClick={() => { updateField("countryCode", country.code); setIsCountryMenuOpen(false); setCountrySearch(""); }}><span className="truncate">{country.name}</span><span className="ml-3 text-muted">{country.code}</span></button>)}
                                {filteredCountryCodes.length === 0 ? <p className="px-3 py-3 text-sm text-muted">No country found.</p> : null}
                            </div>
                        </div> : null}
                    </div>
                    <input id="contact-number" type="tel" inputMode="numeric" pattern="[0-9]*" maxLength={selectedCountry === undefined ? undefined : getPhoneMaxLength(selectedCountry.phoneRegex)} readOnly={countryCodes.length === 0} className={joinFormControlClasses("h-12 w-full px-4", errors.contactNumber !== undefined)} placeholder={selectedCountry?.placeholder ?? "Loading codes…"} value={form.contactNumber} onChange={(event) => updateField("contactNumber", event.target.value.replace(/\D/g, ""))} aria-invalid={errors.contactNumber !== undefined} aria-describedby={errors.contactNumber !== undefined ? "contact-number-error" : undefined} aria-readonly={countryCodes.length === 0} />
                </div>
                {errors.contactNumber !== undefined ? <p id="contact-number-error" className="mt-2 text-sm font-semibold text-red-700" role="alert">{errors.contactNumber}</p> : null}
                <p className="mt-2 text-xs text-muted">Choose a country code and enter digits only. This field is optional.</p>
            </div>
            <div className="mt-5">
                <label className="block text-sm font-semibold text-ink" htmlFor="contact-note">Note <span className="text-accent">*</span></label>
                <textarea id="contact-note" className={joinFormControlClasses("mt-2 min-h-40 w-full resize-y px-4 py-3", errors.note !== undefined)} value={form.note} onChange={(event) => updateField("note", event.target.value)} aria-invalid={errors.note !== undefined} aria-describedby={errors.note !== undefined ? "contact-note-error" : undefined} />
                {errors.note !== undefined ? <p id="contact-note-error" className="mt-2 text-sm font-semibold text-red-700" role="alert">{errors.note}</p> : null}
            </div>
            {errors.form !== undefined ? <p className="mt-4 text-sm text-red-700">{errors.form}</p> : null}
            <div className="mt-6 flex flex-wrap items-center gap-4">
                <Button type="submit" variant="primary" disabled={status === "sending"}>{status === "sending" ? "Sending…" : "Send note"}</Button>
                <p className={status === "success" ? "text-sm text-green-700" : "text-sm text-muted"} role="status">{statusMessage}</p>
            </div>
        </form>
    );
}

function FormField(props: { label: string; id: string; type?: string; value: string; error?: string; required?: boolean; onChange: (value: string) => void }) {
    const errorId = `${props.id}-error`;

    return <div>
        <label className="block text-sm font-semibold text-ink" htmlFor={props.id}>{props.label} {props.required === true ? <span className="text-accent">*</span> : null}</label>
        <input id={props.id} type={props.type ?? "text"} className={joinFormControlClasses("mt-2 h-12 w-full px-4", props.error !== undefined)} value={props.value} onChange={(event) => props.onChange(event.target.value)} aria-invalid={props.error !== undefined} aria-describedby={props.error !== undefined ? errorId : undefined} />
        {props.error !== undefined ? <p id={errorId} className="mt-2 text-sm font-semibold text-red-700" role="alert">{props.error}</p> : null}
    </div>;
}

function joinFormControlClasses(sizeClasses: string, hasError: boolean) {
    return `rounded-xl border ${hasError ? "form-control-error" : "border-line-strong"} bg-canvas-raised text-ink placeholder:text-muted/70 transition-colors focus:border-accent focus:outline-none focus:ring-4 focus:ring-accent/10 ${sizeClasses}`;
}
