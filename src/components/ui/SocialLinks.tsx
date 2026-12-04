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
        <ul className="flex flex-wrap gap-x-5 gap-y-2">
            {props.links.map(function renderLink(link) {
                return (
                    <li key={link.href}>
                        <a
                            href={link.href}
                            className={joinClasses([
                                "text-sm font-semibold underline decoration-line underline-offset-4",
                                tone === "inverse"
                                    ? "text-inverse-ink decoration-white/30 hover:decoration-inverse-ink"
                                    : "text-ink decoration-line hover:text-accent",
                            ])}
                            target="_blank"
                            rel="noreferrer noopener"
                        >
                            {link.label}
                            <span className="sr-only"> (opens in a new tab)</span>
                        </a>
                    </li>
                );
            })}
        </ul>
    );
}
