import type { JSX } from "react";

type RouterMeta = NonNullable<JSX.IntrinsicElements["meta"]>;

type PageMetaTag =
    | {
        title: string;
    }
    | {
        name: string;
        content: string;
    }
    | {
        property: string;
        content: string;
    };

// TanStack Router still reads `title` and `property` at runtime, while the React
// meta element type only lists `name` and `content`. The assertion stays in this helper.
export function createPageMeta(input: {
    title: string;
    description: string;
}): Array<RouterMeta> {
    const tags: Array<PageMetaTag> = [
        {
            title: input.title,
        },
        {
            name: "description",
            content: input.description,
        },
        {
            property: "og:title",
            content: input.title,
        },
        {
            property: "og:description",
            content: input.description,
        },
        {
            property: "og:type",
            content: "website",
        },
        {
            name: "twitter:card",
            content: "summary",
        },
        {
            name: "twitter:title",
            content: input.title,
        },
        {
            name: "twitter:description",
            content: input.description,
        },
    ];

    return tags as unknown as Array<RouterMeta>;
}
