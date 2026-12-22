import { useEffect, useId, useRef, useState } from "react";
import { applyTheme, setThemePreference, themeOptions } from "../../lib/theme.ts";
import type { ThemePreference } from "../../lib/theme.ts";
import { useThemePreference } from "../../hooks/useThemePreference.ts";
import { joinClasses } from "../../lib/joinClasses.ts";

export function ThemeControl() {
    const menuId = useId();
    const buttonRef = useRef<HTMLButtonElement | null>(null);
    const containerRef = useRef<HTMLDivElement | null>(null);
    const preference = useThemePreference();
    const [isOpen, setIsOpen] = useState(false);

    let selectedLabel = "Dark";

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
        setThemePreference(nextPreference);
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
                className="header-control max-sm:w-11 max-sm:px-0"
                aria-haspopup="menu"
                aria-expanded={isOpen}
                aria-controls={menuId}
                aria-label={`Theme, ${selectedLabel}`}
                onClick={toggleMenu}
            >
                <ThemeIcon />
                <span className="hidden sm:inline">{selectedLabel}</span>
                <span className="hidden sm:inline-flex">
                    <Chevron isOpen={isOpen} />
                </span>
            </button>
            {isOpen === true ? (
                <div
                    id={menuId}
                    role="menu"
                    aria-label="Theme"
                    className="frame absolute right-0 z-50 mt-3 w-64 max-w-[calc(100vw-2.5rem)] bg-canvas p-2"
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
                                    "flex w-full cursor-pointer items-start gap-3 rounded-xl border-2 px-3 py-2.5 text-left",
                                    isSelected === true
                                        ? "border-line-strong bg-accent text-accent-ink"
                                        : "border-transparent text-ink hover:bg-canvas-alt",
                                ])}
                                onClick={function selectOption() {
                                    chooseTheme(option.value);
                                }}
                            >
                                <span
                                    aria-hidden="true"
                                    className={joinClasses([
                                        "mt-1 size-3 shrink-0 rounded-full border-2",
                                        isSelected === true ? "border-accent-ink bg-accent-ink" : "border-line-strong bg-transparent",
                                    ])}
                                />
                                <span>
                                    <span className="label-plain block">{option.label}</span>
                                    <span
                                        className={joinClasses([
                                            "mt-1 block text-xs leading-relaxed",
                                            isSelected === true ? "text-accent-ink" : "text-muted",
                                        ])}
                                    >
                                        {option.description}
                                    </span>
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
                "size-3.5 flex-none",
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

function ThemeIcon() {
    return (
        <svg aria-hidden="true" viewBox="0 0 16 16" className="size-4 flex-none sm:hidden">
            <circle cx="8" cy="8" r="5.5" fill="none" stroke="currentColor" strokeWidth="2" />
            <path d="M8 2.5a5.5 5.5 0 0 1 0 11Z" fill="currentColor" />
        </svg>
    );
}
