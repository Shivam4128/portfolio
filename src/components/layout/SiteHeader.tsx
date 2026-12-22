import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { profile } from "../../content/portfolio.ts";
import { Button } from "../ui/Button.tsx";
import { CommandPaletteTrigger } from "../ui/CommandPaletteTrigger.tsx";
import { ThemeControl } from "../ui/ThemeControl.tsx";
import { MainNavigation } from "../navigation/MainNavigation.tsx";
import { PageContainer } from "./PageContainer.tsx";

export function SiteHeader() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    useEffect(
        function closeMenuOnEscape() {
            if (isMenuOpen === false) {
                return;
            }

            function onKeyDown(event: KeyboardEvent) {
                if (event.key === "Escape") {
                    setIsMenuOpen(false);
                }
            }

            document.addEventListener("keydown", onKeyDown);

            return function removeListener() {
                document.removeEventListener("keydown", onKeyDown);
            };
        },
        [isMenuOpen],
    );

    function closeMenu() {
        setIsMenuOpen(false);
    }

    function toggleMenu() {
        setIsMenuOpen(function updateMenu(currentValue) {
            return currentValue === false;
        });
    }

    return (
        <header className="sticky top-0 z-40 border-b border-line bg-canvas/90 backdrop-blur-md">
            <PageContainer>
                <div className="flex h-16 items-center justify-between gap-4">
                    <Link
                        to="/"
                        activeOptions={{
                            exact: true,
                        }}
                        className="min-w-0 truncate font-display text-lg text-ink"
                        onClick={closeMenu}
                    >
                        {profile.name}
                    </Link>
                    <div className="flex items-center gap-2 sm:gap-3">
                        <CommandPaletteTrigger variant="header" />
                        <ThemeControl />
                        <div className="hidden items-center gap-8 md:flex">
                            <nav aria-label="Primary">
                                <MainNavigation direction="row" />
                            </nav>
                            <Button to="/about" hash="contact" variant="primary">
                                Contact
                            </Button>
                        </div>
                        <button
                            type="button"
                            className="inline-flex min-h-11 items-center rounded-full border border-line px-4 text-sm font-semibold text-ink md:hidden"
                            aria-expanded={isMenuOpen}
                            aria-controls="mobile-navigation"
                            onClick={toggleMenu}
                        >
                            {isMenuOpen === true ? "Close" : "Menu"}
                        </button>
                    </div>
                </div>
                {isMenuOpen === true ? (
                    <div id="mobile-navigation" className="border-t border-line py-4 md:hidden">
                        <nav aria-label="Mobile">
                            <MainNavigation direction="column" onNavigate={closeMenu} />
                        </nav>
                        <div className="mt-4">
                            <Button to="/about" hash="contact" variant="primary" onClick={closeMenu}>
                                Contact
                            </Button>
                        </div>
                    </div>
                ) : null}
            </PageContainer>
            <div className="scroll-progress" aria-hidden="true" />
        </header>
    );
}
