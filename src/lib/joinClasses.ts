export function joinClasses(classes: Array<string | false | null | undefined>): string {
    const resolved: Array<string> = [];

    for (const className of classes) {
        if (typeof className === "string" && className.length > 0) {
            resolved.push(className);
        }
    }

    return resolved.join(" ");
}
