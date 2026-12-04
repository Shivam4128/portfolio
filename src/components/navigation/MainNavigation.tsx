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

    return (
        <ul
            className={
                props.direction === "column"
                    ? "flex flex-col gap-1"
                    : "flex items-center gap-6"
            }
        >
            {navigationItems.map(function renderItem(item) {
                const isActive = pathname === item.to;

                return (
                    <li key={item.to}>
                        <Link
                            to={item.to}
                            activeOptions={{
                                exact: true,
                            }}
                            className={joinClasses([
                                "inline-flex min-h-11 items-center rounded-md text-sm font-semibold",
                                isActive === true ? "text-ink" : "text-muted hover:text-ink",
                            ])}
                            aria-current={isActive === true ? "page" : undefined}
                            onClick={props.onNavigate}
                        >
                            {isActive === true ? (
                                <span aria-hidden="true" className="mr-2 text-accent">
                                    ·
                                </span>
                            ) : null}
                            {item.label}
                        </Link>
                    </li>
                );
            })}
        </ul>
    );
}
