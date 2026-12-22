export function TagList(props: {
    labels: Array<string>;
}) {
    if (props.labels.length === 0) {
        return null;
    }

    return (
        <ul className="flex flex-wrap gap-2">
            {props.labels.map(function renderLabel(label) {
                return (
                    <li
                        key={label}
                        className="pill bg-canvas text-ink"
                    >
                        {label}
                    </li>
                );
            })}
        </ul>
    );
}
