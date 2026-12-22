import { Link, useRouterState } from "@tanstack/react-router";
import { navigationItems } from "../../content/portfolio.ts";
import { joinClasses } from "../../lib/joinClasses.ts";

export function MainNavigation(props: {
    direction: "row" | "column";
    onNavigate?: () => void;
}) {
    const pathname = useRouterState({
        select: function selectPathname(state) {
            return state.location.pathname;
        },
    });

    if (props.direction === "column") {
        return (
            <ul className="border-t-2 border-dashed border-rule">
                {navigationItems.map(function renderItem(item, index) {
                    const isActive = pathname === item.to;

                    return (
                        <li key={item.to} className="border-b-2 border-dashed border-rule">
                            <Link
                                to={item.to}
                                activeOptions={{
                                    exact: true,
                                }}
                                className="flex min-h-16 items-center gap-4 py-3 text-ink"
                                aria-current={isActive === true ? "page" : undefined}
                                onClick={props.onNavigate}
                            >
                                <span aria-hidden="true" className="label-plain w-8 flex-none text-muted">
                                    {String(index + 1).padStart(2, "0")}
                                </span>
                                <span
                                    className={joinClasses([
                                        "font-display text-4xl",
                                        isActive === true ? "mark-block bg-accent" : false,
                                    ])}
                                >
                                    {item.label}
                                </span>
                            </Link>
                        </li>
                    );
                })}
            </ul>
        );
    }

    return (
        <ul className="flex items-center gap-4">
            {navigationItems.map(function renderItem(item) {
                const isActive = pathname === item.to;

                return (
                    <li key={item.to}>
                        <Link
                            to={item.to}
                            activeOptions={{
                                exact: true,
                            }}
                            className="inline-flex min-h-11 items-center rounded-full"
                            aria-current={isActive === true ? "page" : undefined}
                            onClick={props.onNavigate}
                        >
                            <span className={joinClasses(["nav-pill", isActive === true ? "is-active" : false])}>
                                {item.label}
                            </span>
                        </Link>
                    </li>
                );
            })}
        </ul>
    );
}
