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
                className="palette-hint group inline-flex min-h-11 cursor-pointer items-center gap-3 rounded-full text-left text-sm text-muted hover:text-ink"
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
            className="header-control is-icon"
            aria-label="Open quick navigation"
            aria-keyshortcuts="Meta+K Control+K"
            title={`Search (${shortcut})`}
            onClick={openCommandPalette}
        >
            <SearchIcon />
        </button>
    );
}
