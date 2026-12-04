import { useEffect, useId, useRef, useState } from "react";
import { applyTheme, readThemePreference, storeThemePreference, themeOptions } from "../../lib/theme.ts";
import type { ThemePreference } from "../../lib/theme.ts";
import { joinClasses } from "../../lib/joinClasses.ts";

export function ThemeControl() {
    const menuId = useId();
    const buttonRef = useRef<HTMLButtonElement | null>(null);
    const containerRef = useRef<HTMLDivElement | null>(null);
    const [preference, setPreference] = useState<ThemePreference>(readThemePreference);
    const [isOpen, setIsOpen] = useState(false);

    let selectedLabel = "System";

    for (const option of themeOptions) {
        if (option.value === preference) {
            selectedLabel = option.label;
        }
    }

    useEffect(
        function syncTheme() {
            applyTheme(preference);

            if (preference !== "system") {
                return;
            }

            const media = window.matchMedia("(prefers-color-scheme: dark)");

            function onChange() {
                applyTheme("system");
            }

            media.addEventListener("change", onChange);

            return function removeListener() {
                media.removeEventListener("change", onChange);
            };
        },
        [preference],
    );

    useEffect(
        function closeOnOutsidePointer() {
            if (isOpen === false) {
                return;
            }

            function onPointerDown(event: PointerEvent) {
                const container = containerRef.current;

                if (container === null) {
                    return;
                }

                if (event.target instanceof Node && container.contains(event.target) === true) {
                    return;
                }

                setIsOpen(false);
            }

            function onKeyDown(event: KeyboardEvent) {
                if (event.key !== "Escape") {
                    return;
                }

                setIsOpen(false);
                const button = buttonRef.current;

                if (button !== null) {
                    button.focus();
                }
            }

            document.addEventListener("pointerdown", onPointerDown);
            document.addEventListener("keydown", onKeyDown);

            return function removeListeners() {
                document.removeEventListener("pointerdown", onPointerDown);
                document.removeEventListener("keydown", onKeyDown);
            };
        },
        [isOpen],
    );

    function toggleMenu() {
        setIsOpen(function updateMenu(currentValue) {
            return currentValue === false;
        });
    }

    function chooseTheme(nextPreference: ThemePreference) {
        storeThemePreference(nextPreference);
        setPreference(nextPreference);
        setIsOpen(false);
        const button = buttonRef.current;

        if (button !== null) {
            button.focus();
        }
    }

    return (
        <div ref={containerRef} className="relative">
            <button
                ref={buttonRef}
                type="button"
                className="inline-flex min-h-11 items-center gap-2 rounded-full border border-line bg-canvas-raised px-3 text-sm font-semibold text-ink"
                aria-haspopup="menu"
                aria-expanded={isOpen}
                aria-controls={menuId}
                aria-label={`Theme, ${selectedLabel}`}
                onClick={toggleMenu}
            >
                <span className="hidden text-muted sm:inline">Theme</span>
                <span>{selectedLabel}</span>
                <Chevron isOpen={isOpen} />
            </button>
            {isOpen === true ? (
                <div
                    id={menuId}
                    role="menu"
                    aria-label="Theme"
                    className="absolute right-0 z-50 mt-2 w-64 rounded-panel border border-line bg-canvas-raised p-1 shadow-panel"
                >
                    {themeOptions.map(function renderOption(option) {
                        const isSelected = option.value === preference;

                        return (
                            <button
                                key={option.value}
                                type="button"
                                role="menuitemradio"
                                aria-checked={isSelected}
                                className={joinClasses([
                                    "flex w-full items-start gap-3 rounded-lg px-3 py-2 text-left",
                                    isSelected === true ? "bg-canvas" : "hover:bg-canvas",
                                ])}
                                onClick={function selectOption() {
                                    chooseTheme(option.value);
                                }}
                            >
                                <span
                                    aria-hidden="true"
                                    className={joinClasses([
                                        "mt-1 size-2.5 shrink-0 rounded-full border",
                                        isSelected === true ? "border-accent bg-accent" : "border-line-strong bg-transparent",
                                    ])}
                                />
                                <span>
                                    <span className="block text-sm font-semibold text-ink">{option.label}</span>
                                    <span className="mt-0.5 block text-sm text-muted">{option.description}</span>
                                </span>
                            </button>
                        );
                    })}
                </div>
            ) : null}
        </div>
    );
}

function Chevron(props: {
    isOpen: boolean;
}) {
    return (
        <svg
            aria-hidden="true"
            viewBox="0 0 16 16"
            className={joinClasses([
                "size-3.5 text-muted",
                props.isOpen === true ? "rotate-180" : false,
            ])}
        >
            <path
                d="M4 6.5 8 10.5 12 6.5"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
        </svg>
    );
}
