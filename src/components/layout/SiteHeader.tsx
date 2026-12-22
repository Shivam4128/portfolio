import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { profile } from "../../content/portfolio.ts";

// Logo: a monogram badge plus the name written like a method call.
const brandMark = {
    monogram: "SG",
    first: "Shivam",
    last: "Gupta",
};
import { joinClasses } from "../../lib/joinClasses.ts";
import { Button } from "../ui/Button.tsx";
import { CommandPaletteTrigger } from "../ui/CommandPaletteTrigger.tsx";
import { ThemeControl } from "../ui/ThemeControl.tsx";
import { MainNavigation } from "../navigation/MainNavigation.tsx";
import { PageContainer } from "./PageContainer.tsx";

export function SiteHeader() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);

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

    useEffect(function trackScroll() {
        // The ticker above the header is about 40px tall; past it the header is stuck and gets its rule.
        function onScroll() {
            setIsScrolled(window.scrollY > 44);
        }

        onScroll();
        window.addEventListener("scroll", onScroll, {
            passive: true,
        });

        return function removeListener() {
            window.removeEventListener("scroll", onScroll);
        };
    }, []);

    function closeMenu() {
        setIsMenuOpen(false);
    }

    function toggleMenu() {
        setIsMenuOpen(function updateMenu(currentValue) {
            return currentValue === false;
        });
    }

    return (
        <header
            className={joinClasses([
                "site-header sticky top-0 z-40",
                isScrolled === true ? "is-scrolled" : false,
                isMenuOpen === true ? "is-menu-open" : false,
            ])}
        >
            <PageContainer>
                <div className="flex h-16 items-center justify-between gap-3 lg:grid lg:h-20 lg:grid-cols-[1fr_auto_1fr] lg:gap-6">
                    <Link
                        to="/"
                        activeOptions={{
                            exact: true,
                        }}
                        className="flex min-w-0 items-center gap-2 py-1 font-display text-lg text-ink sm:gap-2.5 sm:text-2xl lg:justify-self-start lg:text-[1.75rem]"
                        aria-label={profile.name}
                        onClick={closeMenu}
                    >
                        <span className="flex size-8 shrink-0 items-center justify-center rounded-lg border-2 border-line-strong bg-accent text-sm tracking-normal sm:size-9 sm:text-base text-accent-ink lg:size-10 lg:text-lg" aria-hidden="true">
                            {brandMark.monogram}
                        </span>
                        <span className="truncate" aria-hidden="true">
                            {brandMark.first}
                            <span className="text-accent-text">.</span>
                            {brandMark.last}
                            <span className="hidden text-muted sm:inline">()</span>
                        </span>
                    </Link>
                    <nav aria-label="Primary" className="hidden lg:block">
                        <MainNavigation direction="row" />
                    </nav>
                    <div className="flex flex-none items-center gap-2 lg:justify-self-end">
                        <CommandPaletteTrigger variant="header" />
                        <ThemeControl />
                        <div className="hidden lg:ml-1 lg:block">
                            <Button to="/about" hash="contact" variant="primary">
                                Get in touch
                                <span aria-hidden="true">→</span>
                            </Button>
                        </div>
                        <button
                            type="button"
                            className="header-control lg:hidden"
                            aria-expanded={isMenuOpen}
                            aria-controls="mobile-navigation"
                            onClick={toggleMenu}
                        >
                            {isMenuOpen === true ? "Close" : "Menu"}
                        </button>
                    </div>
                </div>
                {isMenuOpen === true ? (
                    <div id="mobile-navigation" className="pb-6 lg:hidden">
                        <nav aria-label="Mobile">
                            <MainNavigation direction="column" onNavigate={closeMenu} />
                        </nav>
                        <div className="mt-6 flex">
                            <Button to="/about" hash="contact" variant="primary" onClick={closeMenu}>
                                Get in touch
                                <span aria-hidden="true">→</span>
                            </Button>
                        </div>
                    </div>
                ) : null}
            </PageContainer>
            <div className="scroll-progress" aria-hidden="true" />
        </header>
    );
}
