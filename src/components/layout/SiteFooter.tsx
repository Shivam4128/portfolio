import { footerSocialLinks, profile, profileLinks } from "../../content/portfolio.ts";
import { SocialLinks } from "../ui/SocialLinks.tsx";
import { PageContainer } from "./PageContainer.tsx";

const copyrightYear = new Date().getFullYear();

export function SiteFooter() {

    return (
        <footer className="site-footer bg-inverse text-inverse-ink">
            <PageContainer>
                <div className="flex flex-col gap-8 py-12 sm:flex-row sm:items-start sm:justify-between">
                    <div>
                        <p className="font-display text-2xl">{profile.name}</p>
                        <p className="mt-2 text-sm text-inverse-muted">{profile.title}</p>
                    </div>
                    <div className="space-y-4">
                        <a
                            href={profileLinks.email}
                            className="inline-flex text-sm font-semibold text-inverse-ink underline decoration-white/30 underline-offset-4"
                        >
                            {profile.email}
                        </a>
                        <SocialLinks links={footerSocialLinks} tone="inverse" />
                    </div>
                </div>
                <div className="flex flex-col gap-2 border-t border-white/15 py-6 text-sm text-inverse-muted sm:flex-row sm:items-center sm:justify-between">
                    <p>
                        © {copyrightYear} {profile.name}
                    </p>
                    <p>Built with React and TanStack Router</p>
                </div>
            </PageContainer>
        </footer>
    );
}
