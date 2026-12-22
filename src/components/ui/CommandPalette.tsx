import { useEffect, useId, useRef, useState, useSyncExternalStore } from "react";
import { useNavigate } from "@tanstack/react-router";
import { profile, profileLinks } from "../../content/portfolio.ts";
import { projects } from "../../content/projects.ts";
import {
    closeCommandPalette,
    getIsCommandPaletteOpen,
    openCommandPalette,
    subscribeToCommandPalette,
    toggleCommandPalette,
} from "../../lib/commandPalette.ts";
import { joinClasses } from "../../lib/joinClasses.ts";
import { setThemePreference, themeOptions } from "../../lib/theme.ts";
import { useThemePreference } from "../../hooks/useThemePreference.ts";

type Command = {
    id: string;
    group: string;
    label: string;
    detail: string | null;
    keywords: string;
    keepOpen: boolean;
    run: () => void;
};

function isEditableTarget(target: EventTarget | null): boolean {
    if (target instanceof HTMLElement === false) {
        return false;
    }

    return target.isContentEditable === true || /^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName) === true;
}

function matchesQuery(command: Command, query: string): boolean {
    const haystack = `${command.label} ${command.group} ${command.keywords}`.toLowerCase();

    for (const token of query.toLowerCase().split(/\s+/)) {
        if (token.length > 0 && haystack.includes(token) === false) {
            return false;
        }
    }

    return true;
}

function openExternal(href: string): void {
    window.open(href, "_blank", "noopener,noreferrer");
}

export function CommandPalette() {
    const isOpen = useSyncExternalStore(subscribeToCommandPalette, getIsCommandPaletteOpen);
    const themePreference = useThemePreference();
    const navigate = useNavigate();
    const listId = useId();
    const dialogRef = useRef<HTMLDialogElement | null>(null);
    const inputRef = useRef<HTMLInputElement | null>(null);
    const [query, setQuery] = useState("");
    const [activeIndex, setActiveIndex] = useState(0);
    const [notice, setNotice] = useState("");

    useEffect(function listenForShortcuts() {
        function onKeyDown(event: KeyboardEvent) {
            if ((event.metaKey === true || event.ctrlKey === true) && event.key.toLowerCase() === "k") {
                event.preventDefault();
                toggleCommandPalette();
                return;
            }

            if (event.key === "/" && isEditableTarget(event.target) === false) {
                event.preventDefault();
                openCommandPalette();
            }
        }

        document.addEventListener("keydown", onKeyDown);

        return function removeListener() {
            document.removeEventListener("keydown", onKeyDown);
        };
    }, []);

    useEffect(
        function syncDialog() {
            const dialog = dialogRef.current;

            if (dialog === null) {
                return;
            }

            if (isOpen === true && dialog.open === false) {
                setQuery("");
                setActiveIndex(0);
                setNotice("");
                dialog.showModal();
                inputRef.current?.focus();
            }

            if (isOpen === false && dialog.open === true) {
                dialog.close();
            }
        },
        [isOpen],
    );

    const commands: Array<Command> = [
        {
            id: "go-home",
            group: "Go to",
            label: "Home",
            detail: null,
            keywords: "start landing",
            keepOpen: false,
            run: function goHome() {
                void navigate({ to: "/" });
            },
        },
        {
            id: "go-projects",
            group: "Go to",
            label: "Projects",
            detail: null,
            keywords: "work case studies",
            keepOpen: false,
            run: function goProjects() {
                void navigate({ to: "/projects" });
            },
        },
        {
            id: "go-about",
            group: "Go to",
            label: "About",
            detail: null,
            keywords: "background education skills experience",
            keepOpen: false,
            run: function goAbout() {
                void navigate({ to: "/about" });
            },
        },
        {
            id: "go-contact",
            group: "Go to",
            label: "Contact form",
            detail: null,
            keywords: "message note hire reach",
            keepOpen: false,
            run: function goContact() {
                void navigate({ to: "/about", hash: "contact" });
            },
        },
    ];

    for (const project of projects) {
        commands.push({
            id: `project-${project.id}`,
            group: "Projects",
            label: project.title,
            detail: project.kind,
            keywords: `${project.technologies.join(" ")} ${project.kind ?? ""}`,
            keepOpen: false,
            run: function goProject() {
                void navigate({ to: "/projects", hash: project.id });
            },
        });
    }

    commands.push(
        {
            id: "copy-email",
            group: "Contact",
            label: "Copy email address",
            detail: profile.email,
            keywords: "mail clipboard",
            keepOpen: true,
            run: function copyEmail() {
                window.navigator.clipboard.writeText(profile.email).then(
                    function onCopied() {
                        setNotice("Email address copied.");
                    },
                    function onFailed() {
                        setNotice(`Could not copy. The address is ${profile.email}`);
                    },
                );
            },
        },
        {
            id: "open-github",
            group: "Contact",
            label: "Open GitHub",
            detail: "New tab",
            keywords: "code repositories source",
            keepOpen: false,
            run: function openGitHub() {
                openExternal(profileLinks.github);
            },
        },
        {
            id: "open-linkedin",
            group: "Contact",
            label: "Open LinkedIn",
            detail: "New tab",
            keywords: "profile network",
            keepOpen: false,
            run: function openLinkedIn() {
                openExternal(profileLinks.linkedIn);
            },
        },
        {
            id: "open-leetcode",
            group: "Contact",
            label: "Open LeetCode",
            detail: "New tab",
            keywords: "problems algorithms dsa",
            keepOpen: false,
            run: function openLeetCode() {
                openExternal(profileLinks.leetCode);
            },
        },
    );

    for (const option of themeOptions) {
        commands.push({
            id: `theme-${option.value}`,
            group: "Theme",
            label: `${option.label} theme`,
            detail: option.value === themePreference ? "Current" : null,
            keywords: "appearance color mode",
            keepOpen: true,
            run: function chooseTheme() {
                setThemePreference(option.value);
                setNotice(`Theme set to ${option.label}.`);
            },
        });
    }

    const results = commands.filter(function keepMatch(command) {
        return matchesQuery(command, query);
    });
    const safeActiveIndex = results.length === 0 ? -1 : Math.min(activeIndex, results.length - 1);
    const activeCommand = safeActiveIndex === -1 ? undefined : results[safeActiveIndex];

    function getOptionId(command: Command): string {
        return `${listId}-${command.id}`;
    }

    function moveActive(nextIndex: number) {
        if (results.length === 0) {
            return;
        }

        const wrapped = (nextIndex + results.length) % results.length;
        const command = results[wrapped];
        setActiveIndex(wrapped);

        if (command !== undefined) {
            document.getElementById(getOptionId(command))?.scrollIntoView({
                block: "nearest",
            });
        }
    }

    function runCommand(command: Command) {
        command.run();

        if (command.keepOpen === false) {
            closeCommandPalette();
        }
    }

    function onInputKeyDown(event: React.KeyboardEvent<HTMLInputElement>) {
        if (event.key === "ArrowDown") {
            event.preventDefault();
            moveActive(safeActiveIndex + 1);
        }

        if (event.key === "ArrowUp") {
            event.preventDefault();
            moveActive(safeActiveIndex - 1);
        }

        if (event.key === "Home") {
            event.preventDefault();
            moveActive(0);
        }

        if (event.key === "End") {
            event.preventDefault();
            moveActive(results.length - 1);
        }

        if (event.key === "Enter" && activeCommand !== undefined) {
            event.preventDefault();
            runCommand(activeCommand);
        }
    }

    function onDialogClick(event: React.MouseEvent<HTMLDialogElement>) {
        // A click on the dialog element itself is a click on the backdrop.
        if (event.target === dialogRef.current) {
            closeCommandPalette();
        }
    }

    let previousGroup = "";

    return (
        <dialog
            ref={dialogRef}
            aria-label="Quick navigation"
            className="command-palette frame m-0 mx-auto mt-[12vh] w-[calc(100vw-2rem)] max-w-xl overflow-hidden bg-canvas p-0 text-ink"
            onClose={closeCommandPalette}
            onClick={onDialogClick}
        >
            <div className="flex items-center gap-3 border-b-2 border-line-strong px-5">
                <SearchIcon />
                <input
                    ref={inputRef}
                    type="text"
                    role="combobox"
                    aria-expanded="true"
                    aria-controls={listId}
                    aria-autocomplete="list"
                    aria-activedescendant={activeCommand === undefined ? undefined : getOptionId(activeCommand)}
                    aria-label="Search pages, projects, and actions"
                    className="h-16 w-full min-w-0 bg-transparent text-base text-ink placeholder:text-muted focus:outline-none"
                    placeholder="Search pages, projects, and actions…"
                    autoComplete="off"
                    spellCheck={false}
                    value={query}
                    onChange={function onChange(event) {
                        setQuery(event.target.value);
                        setActiveIndex(0);
                    }}
                    onKeyDown={onInputKeyDown}
                />
                <kbd className="kbd">Esc</kbd>
            </div>
            <ul id={listId} role="listbox" aria-label="Results" className="max-h-[50vh] overflow-y-auto px-3 pb-3">
                {results.map(function renderCommand(command, index) {
                    const showGroup = command.group !== previousGroup;
                    previousGroup = command.group;
                    const isActive = index === safeActiveIndex;

                    return (
                        <li key={command.id} role="presentation">
                            {showGroup === true ? (
                                <p className="label-mono px-3 pt-5 pb-2">
                                    {command.group}
                                </p>
                            ) : null}
                            <div
                                id={getOptionId(command)}
                                role="option"
                                aria-selected={isActive}
                                className={joinClasses([
                                    "palette-option flex min-h-11 cursor-pointer items-center justify-between gap-4 rounded-full border-2 px-4 py-2 text-sm",
                                    isActive === true
                                        ? "border-line-strong bg-accent text-accent-ink"
                                        : "border-transparent text-ink",
                                ])}
                                onPointerMove={function onPointerMove() {
                                    if (isActive === false) {
                                        setActiveIndex(index);
                                    }
                                }}
                                onClick={function onClick() {
                                    runCommand(command);
                                }}
                            >
                                <span className="min-w-0 truncate font-semibold">{command.label}</span>
                                {command.detail !== null ? (
                                    <span className={joinClasses([
                                            "max-w-[45%] flex-none truncate text-[0.6875rem] font-medium tracking-[0.1em] uppercase",
                                            isActive === true ? "text-accent-ink" : "text-muted",
                                        ])}>
                                        {command.detail}
                                    </span>
                                ) : null}
                            </div>
                        </li>
                    );
                })}
                {results.length === 0 ? (
                    <li role="presentation" className="px-3 py-8 text-center text-sm text-muted">
                        Nothing matches “{query}”.
                    </li>
                ) : null}
            </ul>
            <div className="flex min-h-12 items-center justify-between gap-4 border-t-2 border-line-strong px-5 py-2 text-[0.6875rem] font-medium tracking-[0.1em] text-muted uppercase">
                <p role="status">{notice}</p>
                <p className="hidden shrink-0 items-center gap-2 sm:flex" aria-hidden="true">
                    <kbd className="kbd">↑</kbd>
                    <kbd className="kbd">↓</kbd>
                    to move
                    <kbd className="kbd">↵</kbd>
                    to select
                </p>
            </div>
        </dialog>
    );
}

export function SearchIcon() {
    return (
        <svg aria-hidden="true" viewBox="0 0 16 16" className="size-4 shrink-0">
            <circle cx="7" cy="7" r="4.5" fill="none" stroke="currentColor" strokeWidth="2" />
            <path d="m10.5 10.5 3 3" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
    );
}
