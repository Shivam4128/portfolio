import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { joinClasses } from "../../lib/joinClasses.ts";

type InternalPath = "/" | "/projects" | "/about";

export function Button(props: {
    children: ReactNode;
    variant: "primary" | "secondary";
    to?: InternalPath;
    hash?: string;
    href?: string;
    openInNewTab?: boolean;
    disabled?: boolean;
    type?: "button" | "submit";
    onClick?: () => void;
}) {
    const className = joinClasses([
        "inline-flex min-h-12 shrink-0 cursor-pointer whitespace-nowrap items-center justify-center gap-3 rounded-full border-2 border-line-strong px-7 font-mono text-[0.8125rem] font-bold tracking-[0.1em] uppercase transition-colors",
        props.variant === "primary"
            ? "bg-accent text-accent-ink hover:bg-accent-strong"
            : "bg-canvas text-ink hover:bg-canvas-alt",
        props.disabled === true ? "cursor-not-allowed opacity-60" : false,
    ]);

    if (props.disabled === true) {
        return (
            <button type={props.type ?? "button"} className={className} disabled>
                {props.children}
            </button>
        );
    }

    if (props.href !== undefined) {
        const opensInNewTab = props.openInNewTab === true;

        return (
            <a
                href={props.href}
                className={className}
                target={opensInNewTab === true ? "_blank" : undefined}
                rel={opensInNewTab === true ? "noreferrer noopener" : undefined}
                onClick={props.onClick}
            >
                {props.children}
                {opensInNewTab === true ? <span className="sr-only"> (opens in a new tab)</span> : null}
            </a>
        );
    }

    if (props.to !== undefined) {
        if (props.hash !== undefined) {
            return (
                <Link to={props.to} hash={props.hash} className={className} onClick={props.onClick}>
                    {props.children}
                </Link>
            );
        }

        return (
            <Link to={props.to} className={className} onClick={props.onClick}>
                {props.children}
            </Link>
        );
    }

    return (
        <button type={props.type ?? "button"} className={className} onClick={props.onClick}>
            {props.children}
        </button>
    );
}
