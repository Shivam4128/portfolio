import { z } from "zod";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export type CountryCode = { code: string; name: string; placeholder: string; phoneRegex: string; sortOrder: number };
export type ContactSubmission = { name: string; email: string; countryCode: string; contactNumber: string; note: string };

export function getPhoneMaxLength(phoneRegex: string): number {
    const alternatives = phoneRegex.replace(/^\^|\$$/g, "").split("|");
    let maximum = 0;

    for (const alternative of alternatives) {
        let length = 0;
        for (let index = 0; index < alternative.length;) {
            const character = alternative[index];
            if (character === "\\") {
                length += 1;
                index += 2;
                continue;
            }
            if (character === "[") {
                const classEnd = alternative.indexOf("]", index + 1);
                length += 1;
                index = classEnd === -1 ? alternative.length : classEnd + 1;
                continue;
            }
            if (character === "{") {
                const quantifierEnd = alternative.indexOf("}", index + 1);
                if (quantifierEnd !== -1) {
                    const quantifier = alternative.slice(index + 1, quantifierEnd).split(",");
                    length += Number(quantifier[1] ?? quantifier[0]) - 1;
                    index = quantifierEnd + 1;
                    continue;
                }
            }
            if (character === "*") {
                length = 15;
                index += 1;
                continue;
            }
            if (character === "+" || character === "?") {
                if (character === "?") length = Math.max(0, length - 1);
                index += 1;
                continue;
            }
            if (character !== "^" && character !== "$") length += 1;
            index += 1;
        }
        maximum = Math.max(maximum, length);
    }

    return maximum > 0 ? maximum : 15;
}

const contactSubmissionBaseSchema = z.object({
    name: z.string().trim().min(1, "Please enter your name.").regex(/^[\p{L}\p{M}][\p{L}\p{M}\s'.-]*$/u, "Name can only contain letters, spaces, apostrophes, periods, and hyphens."),
    email: z.string().trim().min(1, "Please enter your email address.").regex(emailPattern, "Enter a valid email address."),
    countryCode: z.string(),
    contactNumber: z.string().trim(),
    note: z.string().trim().min(1, "Please add a note.").max(5000, "Keep your note under 5000 characters."),
});

export function getContactSubmissionSchema(countryCodes: Array<CountryCode>) {
    return contactSubmissionBaseSchema.superRefine(function validatePhone(value, context) {
        if (value.contactNumber.length === 0) return;
        const country = countryCodes.find(function findCountry(item) { return item.code === value.countryCode; });
        if (country === undefined) {
            context.addIssue({ code: "custom", path: ["countryCode"], message: "Select a country code." });
            return;
        }
        try {
            const normalizedNumber = value.contactNumber.replace(/[\s()-]/g, "");
            const maxLength = getPhoneMaxLength(country.phoneRegex);
            if (normalizedNumber.length > maxLength) {
                context.addIssue({ code: "custom", path: ["contactNumber"], message: `Contact number must be at most ${maxLength} digits.` });
            } else if (new RegExp(country.phoneRegex).test(normalizedNumber) === false) {
                context.addIssue({ code: "custom", path: ["contactNumber"], message: `Enter a valid contact number for ${country.name}.` });
            }
        } catch {
            context.addIssue({ code: "custom", path: ["contactNumber"], message: "This country code has an invalid validation rule." });
        }
    });
}

export async function fetchCountryCodes(): Promise<Array<CountryCode>> {
    const supabaseUrl = import.meta.env.VITE_SUPABASE_URL?.trim();
    const key = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY?.trim();
    if (!supabaseUrl || !key) return [];
    const response = await fetch(`${supabaseUrl.replace(/\/$/, "")}/rest/v1/phone_country_codes?select=code,name,placeholder,phone_regex,sort_order&active=eq.true&order=sort_order.asc`, { headers: { apikey: key, Authorization: `Bearer ${key}` } });
    if (!response.ok) return [];
    const rows: Array<{ code: string; name: string; placeholder: string; phone_regex: string; sort_order: number }> = await response.json();
    return rows.map(function mapCountry(row) { return { code: row.code, name: row.name, placeholder: row.placeholder, phoneRegex: row.phone_regex, sortOrder: row.sort_order }; });
}

type ContactResult = { success: true } | { success: false; message: string };

export async function submitContactSubmission(value: ContactSubmission): Promise<ContactResult> {
    const supabaseUrl = import.meta.env.VITE_SUPABASE_URL?.trim();
    const key = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY?.trim();
    if (!supabaseUrl || !key) return { success: false, message: "The contact form is not configured yet. Please email me directly." };
    try {
        const response = await fetch(`${supabaseUrl.replace(/\/$/, "")}/rest/v1/contact_submissions`, { method: "POST", headers: { apikey: key, Authorization: `Bearer ${key}`, "Content-Type": "application/json", Prefer: "return=minimal" }, body: JSON.stringify({ name: value.name, email: value.email, contact_number: value.contactNumber ? `${value.countryCode} ${value.contactNumber}` : null, note: value.note }) });
        return response.ok ? { success: true } : { success: false, message: "Something went wrong while sending your note. Please try again." };
    } catch { return { success: false, message: "We could not reach the contact service. Please try again or email me directly." }; }
}
