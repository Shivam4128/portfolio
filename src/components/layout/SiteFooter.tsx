import { Link } from "@tanstack/react-router";
import { footerSocialLinks, profile, profileLinks } from "../../content/portfolio.ts";
import { PageContainer } from "./PageContainer.tsx";

const copyrightYear = new Date().getFullYear();

export function SiteFooter() {
    return (
        <footer className="site-footer band-inverse">
            <PageContainer>
                <div className="pt-20 pb-16 sm:pt-28 sm:pb-24">
                    <p className="label-mono text-inverse-muted">Have a role or a project in mind?</p>
                    <p className="mt-8 sm:mt-10">
                        <Link to="/about" hash="contact" className="footer-cta font-display">
                            <span>Let&rsquo;s talk</span>
                            <ArrowIcon />
                        </Link>
                    </p>
                </div>
                <hr className="footer-rule" />
                <ul className="flex flex-col gap-x-8 gap-y-2 py-7 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
                    <li>
                        <a href={profileLinks.email} className="footer-item wrap-anywhere">
                            {profile.email}
                        </a>
                    </li>
                    {footerSocialLinks.map(function renderLink(link) {
                        return (
                            <li key={link.href}>
                                <a
                                    href={link.href}
                                    className="footer-item"
                                    target="_blank"
                                    rel="noreferrer noopener"
                                >
                                    {link.label}
                                    <span aria-hidden="true"> ↗</span>
                                    <span className="sr-only"> (opens in a new tab)</span>
                                </a>
                            </li>
                        );
                    })}
                    <li className="footer-item">{profile.location}</li>
                    <li className="footer-item">
                        © {copyrightYear} {profile.name}
                    </li>
                </ul>
            </PageContainer>
        </footer>
    );
}

function ArrowIcon() {
    return (
        <svg aria-hidden="true" viewBox="0 0 95 62" className="footer-cta-arrow">
            <path
                d="M5 31h82M62 6l25 25-25 25"
                fill="none"
                stroke="currentColor"
                strokeWidth="10"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
        </svg>
    );
}
