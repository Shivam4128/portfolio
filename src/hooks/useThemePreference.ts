import { useSyncExternalStore } from "react";
import { getThemePreference, subscribeToThemePreference } from "../lib/theme.ts";
import type { ThemePreference } from "../lib/theme.ts";

export function useThemePreference(): ThemePreference {
    return useSyncExternalStore(subscribeToThemePreference, getThemePreference);
}
