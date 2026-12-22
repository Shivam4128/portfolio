import { joinClasses } from "../../lib/joinClasses.ts";

export function SocialLinks(props: {
    links: Array<{
        label: string;
        href: string;
    }>;
    tone?: "default" | "inverse";
}) {
    const tone = props.tone === "inverse" ? "inverse" : "default";

    return (
        <ul className="flex flex-wrap items-center gap-x-6 gap-y-1">
            {props.links.map(function renderLink(link) {
                return (
                    <li key={link.href}>
                        <a
                            href={link.href}
                            className={joinClasses([
                                "label-plain inline-flex min-h-11 items-center gap-1.5 underline decoration-2 underline-offset-[6px]",
                                tone === "inverse"
                                    ? "text-inverse-ink decoration-inverse-muted hover:decoration-accent"
                                    : "text-ink decoration-rule hover:decoration-line-strong",
                            ])}
                            target="_blank"
                            rel="noreferrer noopener"
                        >
                            {link.label}
                            <span aria-hidden="true">↗</span>
                            <span className="sr-only"> (opens in a new tab)</span>
                        </a>
                    </li>
                );
            })}
        </ul>
    );
}
