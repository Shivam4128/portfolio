import { Button } from "../ui/Button.tsx";
import { PageContainer } from "./PageContainer.tsx";

export function NotFoundPage() {
    return (
        <PageContainer>
            <section className="py-20 sm:py-28">
                <div className="flex items-baseline justify-between gap-6">
                    <p className="label-plain text-ink">(404)</p>
                    <p className="label-mono">Page not found</p>
                </div>
                <hr className="rule-dashed mt-5" />
                <p aria-hidden="true" className="not-found-numeral mt-10 font-display text-ink">
                    4<span className="mark-block bg-accent">0</span>4
                </p>
                <h1 className="mt-10 max-w-3xl font-display text-4xl text-balance text-ink sm:text-6xl">
                    This page does not exist.
                </h1>
                <p className="mt-5 max-w-xl leading-relaxed text-muted">
                    The address may be mistyped, or the page may have been removed.
                </p>
                <div className="mt-10">
                    <Button to="/" variant="primary">
                        Back to home
                        <span aria-hidden="true">→</span>
                    </Button>
                </div>
            </section>
        </PageContainer>
    );
}
