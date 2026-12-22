import { z } from "zod";

export const themeStorageKey = "portfolio-theme";

const themePreferenceSchema = z.enum(["light", "dark", "system"]);

export type ThemePreference = z.infer<typeof themePreferenceSchema>;

export type ResolvedTheme = "light" | "dark";

// The site is designed light-first (cream paper). Visitors can still choose Light or System; the choice is stored.
// Keep this in step with the inline script in index.html.
const defaultThemePreference: ThemePreference = "light";

export const themeOptions: Array<{
    value: ThemePreference;
    label: string;
    description: string;
}> = [
    {
        value: "light",
        label: "Light",
        description: "Always use the light theme",
    },
    {
        value: "dark",
        label: "Dark",
        description: "Always use the dark theme",
    },
    {
        value: "system",
        label: "System",
        description: "Match your device",
    },
];

export function readThemePreference(): ThemePreference {
    try {
        const storedValue = window.localStorage.getItem(themeStorageKey);
        const parsed = themePreferenceSchema.safeParse(storedValue);

        if (parsed.success === true) {
            return parsed.data;
        }
    } catch {
        return defaultThemePreference;
    }

    return defaultThemePreference;
}

export function resolveTheme(preference: ThemePreference): ResolvedTheme {
    if (preference === "light" || preference === "dark") {
        return preference;
    }

    if (window.matchMedia("(prefers-color-scheme: dark)").matches === true) {
        return "dark";
    }

    return "light";
}

export function applyTheme(preference: ThemePreference): ResolvedTheme {
    const resolvedTheme = resolveTheme(preference);
    const root = document.documentElement;
    root.setAttribute("data-theme", resolvedTheme);
    root.setAttribute("data-theme-preference", preference);
    root.style.colorScheme = resolvedTheme;

    const themeColor = resolvedTheme === "dark" ? "#14160d" : "#fff4ec";
    let themeColorMeta = document.querySelector('meta[name="theme-color"]');

    if (themeColorMeta === null) {
        themeColorMeta = document.createElement("meta");
        themeColorMeta.setAttribute("name", "theme-color");
        document.head.appendChild(themeColorMeta);
    }

    themeColorMeta.setAttribute("content", themeColor);

    return resolvedTheme;
}

export function storeThemePreference(preference: ThemePreference): void {
    try {
        window.localStorage.setItem(themeStorageKey, preference);
    } catch {
        applyTheme(preference);
        return;
    }

    applyTheme(preference);
}

// Shared preference state, so the header control and the command palette stay in step.
const preferenceListeners = new Set<() => void>();
let currentPreference: ThemePreference | null = null;

export function getThemePreference(): ThemePreference {
    if (currentPreference === null) {
        currentPreference = readThemePreference();
    }

    return currentPreference;
}

export function setThemePreference(preference: ThemePreference): void {
    currentPreference = preference;
    storeThemePreference(preference);

    for (const listener of preferenceListeners) {
        listener();
    }
}

export function subscribeToThemePreference(listener: () => void): () => void {
    preferenceListeners.add(listener);

    return function unsubscribe() {
        preferenceListeners.delete(listener);
    };
}
