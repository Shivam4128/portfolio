import { Button } from "../ui/Button.tsx";
import { PageContainer } from "./PageContainer.tsx";

export function NotFoundPage() {
    return (
        <PageContainer>
            <section className="py-24 sm:py-32">
                <p className="text-sm font-semibold text-accent">404</p>
                <h1 className="mt-3 max-w-xl font-serif text-4xl text-balance text-ink sm:text-5xl">
                    This page does not exist.
                </h1>
                <p className="mt-4 max-w-xl leading-relaxed text-muted">
                    The address may be mistyped, or the page may have been removed.
                </p>
                <div className="mt-8">
                    <Button to="/" variant="primary">
                        Back to home
                    </Button>
                </div>
            </section>
        </PageContainer>
    );
}
