import { skillGroups } from "../../content/skills.ts";

// The ticker shows the first few skills of the core groups, so it always follows src/content/skills.ts.
const tickerGroupIds: Array<string> = ["backend", "data", "observability", "learning", "languages", "frontend"];
const skillsPerGroup = 2;
// Each half of the track must be wider than the viewport, so the word list is repeated inside each half.
const repeatsPerHalf = 3;

function getTickerWords(): Array<string> {
    const words: Array<string> = [];

    for (const groupId of tickerGroupIds) {
        for (const group of skillGroups) {
            if (group.id === groupId) {
                words.push(...group.skills.slice(0, skillsPerGroup));
            }
        }
    }

    return words;
}

const tickerWords = getTickerWords();

function MarqueeHalf() {
    const items: Array<{
        key: string;
        word: string;
    }> = [];

    for (let repeat = 0; repeat < repeatsPerHalf; repeat += 1) {
        for (const word of tickerWords) {
            items.push({
                key: `${repeat}-${word}`,
                word,
            });
        }
    }

    return (
        <span className="marquee-half">
            {items.map(function renderItem(item) {
                return (
                    <span key={item.key} className="marquee-item">
                        {item.word}
                        <span className="marquee-glyph">✳</span>
                    </span>
                );
            })}
        </span>
    );
}

/** Decorative ticker above the header. Hidden from assistive technology. */
export function Marquee() {
    return (
        <div className="marquee" aria-hidden="true">
            <div className="marquee-track">
                <MarqueeHalf />
                <MarqueeHalf />
            </div>
        </div>
    );
}
