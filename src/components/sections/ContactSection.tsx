import { useMemo, useState } from "react";
import { countryCodes } from "../../content/countryCodes.ts";
import { profile, profileLinks } from "../../content/portfolio.ts";
import { getContactSubmissionSchema, getPhoneMaxLength, sendContactEmails, submitContactSubmission, type ContactSubmission } from "../../lib/contact.ts";
import { joinClasses } from "../../lib/joinClasses.ts";
import { PageContainer } from "../layout/PageContainer.tsx";
import { Button } from "../ui/Button.tsx";
import { CopyEmailButton } from "../ui/CopyEmailButton.tsx";

const contactPitch = "For a role, freelance work, collaboration, or a technical question.";

export function ContactSection(props: {
    variant: "invitation" | "form";
}) {
    if (props.variant === "invitation") {
        return (
            <section className="border-t-2 border-line-strong" aria-labelledby="contact-invitation-heading">
                <PageContainer>
                    <div className="py-20 sm:py-28">
                        <div className="frame grid gap-8 bg-canvas-raised p-6 sm:p-10 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end lg:gap-12 lg:p-12">
                            <div className="min-w-0">
                                <p className="label-mono">Contact</p>
                                <h2 id="contact-invitation-heading" className="mt-4 font-display text-5xl text-balance text-ink sm:text-7xl">
                                    Get in touch
                                </h2>
                                <p className="mt-5 max-w-xl text-[0.9375rem] leading-relaxed text-muted">{contactPitch}</p>
                            </div>
                            <div className="flex flex-wrap items-center gap-3">
                                <Button to="/about" hash="contact" variant="primary">
                                    Contact <span aria-hidden="true">→</span>
                                </Button>
                                <Button href={profileLinks.email} variant="secondary">
                                    Email
                                </Button>
                                <CopyEmailButton />
                            </div>
                        </div>
                    </div>
                </PageContainer>
            </section>
        );
    }

    return (
        <section id="contact" className="border-t-2 border-line-strong bg-canvas-alt" aria-labelledby="contact-heading">
            <PageContainer>
                <div className="grid gap-12 py-20 sm:py-28 lg:grid-cols-[minmax(0,1fr)_minmax(0,36rem)] lg:gap-16">
                    <div className="min-w-0">
                        <p className="label-mono">Contact</p>
                        <hr className="rule-dashed mt-5" />
                        <h2 id="contact-heading" className="contact-title mt-8 font-display text-ink">
                            Send a note
                        </h2>
                        <p className="mt-6 max-w-md text-[0.9375rem] leading-relaxed text-muted">{contactPitch}</p>
                        <p className="label-mono mt-10">Or email directly</p>
                        <a href={profileLinks.email} className="link-mono mt-2 break-all text-ink">
                            {profile.email}
                        </a>
                    </div>
                    <div className="frame min-w-0 self-start bg-canvas p-5 sm:p-8">
                        <ContactForm />
                    </div>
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
        // The database save decides the outcome. Emails are optional: they are started at the
        // same time but never awaited on the happy path, so a slow or failing email service
        // cannot delay or fail the submission. `sendContactEmails` never rejects.
        const emailsPromise = sendContactEmails(parsed.data);
        const saved = await submitContactSubmission(parsed.data);
        if (saved.success === false) {
            // Last resort: the save failed, so the note only counts if the email reached me.
            const emails = await emailsPromise;
            if (emails.ownerNotified === false) {
                setStatus("error");
                setStatusMessage(saved.message);
                return;
            }
        }
        setStatus("success");
        setStatusMessage("Thanks — your note has been sent.");
        setForm({ name: "", email: "", countryCode: defaultCountryCode, contactNumber: "", note: "" });
    }

    function toggleCountryMenu() {
        setIsCountryMenuOpen(function toggle(current) {
            return current === false;
        });
    }

    let statusClassName = "text-sm leading-relaxed text-muted";

    if (statusMessage.length > 0 && status === "success") {
        statusClassName = "frame bg-card-green px-4 py-3 text-sm leading-relaxed font-semibold text-accent-ink";
    }

    if (statusMessage.length > 0 && status === "error") {
        statusClassName = "field-error frame mt-0 border-viz-error bg-canvas-raised px-4 py-3";
    }

    return (
        <form className="contact-form" onSubmit={handleSubmit} noValidate>
            <div className="grid gap-6 sm:grid-cols-2">
                <FormField
                    label="Name"
                    id="contact-name"
                    value={form.name}
                    error={errors.name}
                    required
                    onChange={function onNameChange(value) {
                        updateField("name", value.replace(/[^\p{L}\p{M}\s'.-]/gu, ""));
                    }}
                />
                <FormField
                    label="Email"
                    id="contact-email"
                    type="email"
                    value={form.email}
                    error={errors.email}
                    required
                    onChange={function onEmailChange(value) {
                        updateField("email", value);
                    }}
                />
            </div>
            <div className="mt-6">
                <label className="field-label" htmlFor="contact-number">
                    Contact number <span className="text-muted">(optional)</span>
                </label>
                <div className="mt-2.5 flex flex-col gap-3 sm:flex-row">
                    <div className="relative w-full shrink-0 sm:w-56">
                        <button
                            type="button"
                            className="field flex h-12 w-full cursor-pointer items-center justify-between gap-2 px-4 text-left disabled:cursor-not-allowed disabled:opacity-60"
                            onClick={toggleCountryMenu}
                            aria-haspopup="listbox"
                            aria-expanded={isCountryMenuOpen}
                            disabled={countryCodes.length === 0}
                        >
                            <span className="truncate">
                                {selectedCountry === undefined ? "Loading codes…" : `${selectedCountry.name} (${selectedCountry.code})`}
                            </span>
                            <span className="shrink-0 text-xs" aria-hidden="true">
                                {isCountryMenuOpen === true ? "▲" : "▼"}
                            </span>
                        </button>
                        {isCountryMenuOpen === true ? (
                            <div className="frame absolute top-14 left-0 z-20 w-full bg-canvas p-2 sm:w-72">
                                <input
                                    autoFocus
                                    type="search"
                                    className="field h-10 w-full px-3 text-sm"
                                    placeholder="Search country or code"
                                    value={countrySearch}
                                    onChange={function onCountrySearch(event) {
                                        setCountrySearch(event.target.value);
                                    }}
                                    aria-label="Search country codes"
                                />
                                <div className="mt-2 max-h-72 overflow-y-auto" role="listbox" aria-label="Country codes">
                                    {filteredCountryCodes.map(function renderCountry(country) {
                                        const isSelected = country.code === form.countryCode;

                                        return (
                                            <button
                                                type="button"
                                                role="option"
                                                aria-selected={isSelected}
                                                key={country.code}
                                                className={joinClasses([
                                                    "flex w-full cursor-pointer items-center justify-between gap-3 rounded-lg px-3 py-2 text-left text-sm",
                                                    isSelected === true ? "bg-accent text-accent-ink" : "text-ink hover:bg-canvas-alt",
                                                ])}
                                                onClick={function chooseCountry() {
                                                    updateField("countryCode", country.code);
                                                    setIsCountryMenuOpen(false);
                                                    setCountrySearch("");
                                                }}
                                            >
                                                <span className="truncate">{country.name}</span>
                                                <span className="shrink-0 tabular-nums opacity-70">{country.code}</span>
                                            </button>
                                        );
                                    })}
                                    {filteredCountryCodes.length === 0 ? <p className="px-3 py-3 text-sm text-muted">No country found.</p> : null}
                                </div>
                            </div>
                        ) : null}
                    </div>
                    <input
                        id="contact-number"
                        type="tel"
                        inputMode="numeric"
                        pattern="[0-9]*"
                        maxLength={selectedCountry === undefined ? undefined : getPhoneMaxLength(selectedCountry.phoneRegex)}
                        readOnly={countryCodes.length === 0}
                        className="field h-12 w-full min-w-0 px-4"
                        placeholder={selectedCountry?.placeholder ?? "Loading codes…"}
                        value={form.contactNumber}
                        onChange={function onNumberChange(event) {
                            updateField("contactNumber", event.target.value.replace(/\D/g, ""));
                        }}
                        aria-invalid={errors.contactNumber !== undefined}
                        aria-describedby={errors.contactNumber !== undefined ? "contact-number-error" : undefined}
                        aria-readonly={countryCodes.length === 0}
                    />
                </div>
                {errors.contactNumber !== undefined ? (
                    <p id="contact-number-error" className="field-error" role="alert">
                        {errors.contactNumber}
                    </p>
                ) : null}
                <p className="mt-2.5 text-xs leading-relaxed text-muted">Choose a country code and enter digits only. This field is optional.</p>
            </div>
            <div className="mt-6">
                <label className="field-label" htmlFor="contact-note">
                    Note <span aria-hidden="true">*</span>
                </label>
                <textarea
                    id="contact-note"
                    className="field mt-2.5 block min-h-40 w-full resize-y px-4 py-3"
                    value={form.note}
                    onChange={function onNoteChange(event) {
                        updateField("note", event.target.value);
                    }}
                    aria-invalid={errors.note !== undefined}
                    aria-describedby={errors.note !== undefined ? "contact-note-error" : undefined}
                />
                {errors.note !== undefined ? (
                    <p id="contact-note-error" className="field-error" role="alert">
                        {errors.note}
                    </p>
                ) : null}
            </div>
            {errors.form !== undefined ? <p className="field-error mt-4">{errors.form}</p> : null}
            <div className="mt-8 flex flex-wrap items-center gap-4">
                <Button type="submit" variant="primary" disabled={status === "sending"}>
                    {status === "sending" ? "Sending…" : "Send note"}
                    {status === "sending" ? null : <span aria-hidden="true">→</span>}
                </Button>
                <p className={statusClassName} role="status">
                    {statusMessage}
                </p>
            </div>
        </form>
    );
}

function FormField(props: {
    label: string;
    id: string;
    type?: string;
    value: string;
    error?: string;
    required?: boolean;
    onChange: (value: string) => void;
}) {
    const errorId = `${props.id}-error`;

    return (
        <div className="min-w-0">
            <label className="field-label" htmlFor={props.id}>
                {props.label} {props.required === true ? <span aria-hidden="true">*</span> : null}
            </label>
            <input
                id={props.id}
                type={props.type ?? "text"}
                className="field mt-2.5 h-12 w-full px-4"
                value={props.value}
                onChange={function onChange(event) {
                    props.onChange(event.target.value);
                }}
                aria-invalid={props.error !== undefined}
                aria-describedby={props.error !== undefined ? errorId : undefined}
            />
            {props.error !== undefined ? (
                <p id={errorId} className="field-error" role="alert">
                    {props.error}
                </p>
            ) : null}
        </div>
    );
}
