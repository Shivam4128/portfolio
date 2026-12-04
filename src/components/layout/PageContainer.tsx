import type { ReactNode } from "react";
import { joinClasses } from "../../lib/joinClasses.ts";

export function PageContainer(props: {
    children: ReactNode;
    className?: string;
}) {
    return (
        <div className={joinClasses(["mx-auto w-full max-w-content px-5 sm:px-8", props.className])}>
            {props.children}
        </div>
    );
}
