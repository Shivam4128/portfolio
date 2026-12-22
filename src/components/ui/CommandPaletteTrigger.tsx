import { getCommandPaletteShortcutLabel, openCommandPalette } from "../../lib/commandPalette.ts";
import { SearchIcon } from "./CommandPalette.tsx";

export function CommandPaletteTrigger(props: {
    variant: "header" | "hero";
}) {
    const shortcut = getCommandPaletteShortcutLabel();

    if (props.variant === "hero") {
        return (
            <button
                type="button"
                className="group inline-flex min-h-11 cursor-pointer items-center gap-3 rounded-full text-sm text-muted hover:text-ink"
                onClick={openCommandPalette}
            >
                <kbd className="kbd">{shortcut}</kbd>
                <span>
                    or <kbd className="kbd">/</kbd> to jump to any project or page
                </span>
            </button>
        );
    }

    return (
        <button
            type="button"
            className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full border border-line bg-canvas-raised px-3 text-sm text-muted hover:border-line-strong hover:text-ink"
            aria-label="Open quick navigation"
            aria-keyshortcuts="Meta+K Control+K"
            onClick={openCommandPalette}
        >
            <SearchIcon />
            <span className="hidden lg:inline">Search</span>
            <kbd className="kbd hidden lg:inline-flex">{shortcut}</kbd>
        </button>
    );
}
