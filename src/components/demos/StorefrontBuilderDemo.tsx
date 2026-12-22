import { useState } from "react";
import { joinClasses } from "../../lib/joinClasses.ts";
import { DemoFrame } from "./DemoFrame.tsx";

/**
 * A miniature of capability-based storefronts: switch capabilities on and the preview is
 * composed from them. Written for this site with placeholder products. It shows no real
 * store, brand, or catalogue.
 */
type CapabilityId = "collections" | "coupons" | "wishlist" | "reviews" | "signIn" | "storeLocator" | "blog";

const capabilities: Array<{ id: CapabilityId; label: string; hint: string }> = [
    { id: "collections", label: "Collections", hint: "Group products for browsing" },
    { id: "coupons", label: "Coupons", hint: "Promotional banner and codes" },
    { id: "wishlist", label: "Wishlist", hint: "Save products for later" },
    { id: "reviews", label: "Reviews", hint: "Ratings on product cards" },
    { id: "signIn", label: "Customer sign-in", hint: "One-time password login" },
    { id: "storeLocator", label: "Store pages", hint: "Pages for retail locations" },
    { id: "blog", label: "CMS content", hint: "Articles from the headless CMS" },
];

const accents = [
    { id: "lime", label: "Lime", value: "#7fb800" },
    { id: "blue", label: "Blue", value: "#257de0" },
    { id: "orange", label: "Orange", value: "#f47230" },
    { id: "violet", label: "Violet", value: "#6a4ce2" },
];

const defaultEnabled: Array<CapabilityId> = ["collections", "wishlist", "signIn"];
const sampleProducts = ["Sample product A", "Sample product B", "Sample product C", "Sample product D"];

export default function StorefrontBuilderDemo() {
    const [enabled, setEnabled] = useState(defaultEnabled);
    const [accent, setAccent] = useState(accents[0]?.value ?? "#7fb800");
    const [device, setDevice] = useState<"desktop" | "mobile">("desktop");

    function has(capabilityId: CapabilityId): boolean {
        return enabled.includes(capabilityId);
    }

    function toggle(capabilityId: CapabilityId) {
        setEnabled(has(capabilityId) === true
            ? enabled.filter(function keepOthers(id) {
                return id !== capabilityId;
            })
            : [...enabled, capabilityId]);
    }

    const isMobile = device === "mobile";

    return (
        <DemoFrame
            title="Storefront builder"
            badge="Live demo"
            note="A miniature written for this site. Placeholder products and a made-up store; no real brand or catalogue."
        >
            <div className="grid gap-6 lg:grid-cols-[17rem_minmax(0,1fr)]">
                <div>
                    <p className="font-mono text-[0.6875rem] tracking-[0.08em] text-muted uppercase">1 · Capabilities</p>
                    <ul className="mt-2 space-y-1.5">
                        <li className="flex min-h-11 items-center gap-2.5 rounded-lg border border-line bg-canvas-raised px-3 text-sm text-muted">
                            <input type="checkbox" className="size-4 accent-(--color-accent)" checked disabled aria-label="Product catalogue, always on" />
                            Product catalogue
                            <span className="ml-auto font-mono text-[0.625rem] uppercase">Core</span>
                        </li>
                        {capabilities.map(function renderCapability(capability) {
                            return (
                                <li key={capability.id}>
                                    <label className="flex min-h-11 cursor-pointer items-center gap-2.5 rounded-lg border border-line bg-canvas-raised px-3 py-1.5 transition-colors hover:border-line-strong">
                                        <input
                                            type="checkbox"
                                            className="size-4 shrink-0 accent-(--color-accent)"
                                            checked={has(capability.id)}
                                            onChange={function onToggle() {
                                                toggle(capability.id);
                                            }}
                                        />
                                        <span>
                                            <span className="block text-sm text-ink">{capability.label}</span>
                                            <span className="block text-xs text-muted">{capability.hint}</span>
                                        </span>
                                    </label>
                                </li>
                            );
                        })}
                    </ul>
                    <p className="mt-5 font-mono text-[0.6875rem] tracking-[0.08em] text-muted uppercase">2 · Brand colour</p>
                    <div className="mt-2 flex gap-2" role="group" aria-label="Brand colour">
                        {accents.map(function renderAccent(candidate) {
                            return (
                                <button
                                    key={candidate.id}
                                    type="button"
                                    aria-pressed={accent === candidate.value}
                                    aria-label={candidate.label}
                                    className={joinClasses([
                                        "size-9 cursor-pointer rounded-full border-2",
                                        accent === candidate.value ? "border-ink" : "border-transparent",
                                    ])}
                                    style={{
                                        background: candidate.value,
                                    }}
                                    onClick={function chooseAccent() {
                                        setAccent(candidate.value);
                                    }}
                                />
                            );
                        })}
                    </div>
                </div>
                <div className="min-w-0">
                    <div className="flex items-center justify-between gap-3">
                        <p className="font-mono text-[0.6875rem] tracking-[0.08em] text-muted uppercase">3 · The storefront it composes</p>
                        <div className="flex rounded-full border border-line p-0.5" role="group" aria-label="Preview size">
                            {(["desktop", "mobile"] as const).map(function renderDevice(candidate) {
                                return (
                                    <button
                                        key={candidate}
                                        type="button"
                                        aria-pressed={device === candidate}
                                        className={joinClasses([
                                            "min-h-8 cursor-pointer rounded-full px-3 text-xs font-semibold capitalize transition-colors",
                                            device === candidate ? "bg-accent text-canvas" : "text-muted hover:text-ink",
                                        ])}
                                        onClick={function chooseDevice() {
                                            setDevice(candidate);
                                        }}
                                    >
                                        {candidate}
                                    </button>
                                );
                            })}
                        </div>
                    </div>
                    {/* The preview is a light-themed store on purpose: it is the customer's site, not this one. */}
                    <div
                        className={joinClasses([
                            "storefront-preview mx-auto mt-2 overflow-hidden rounded-xl border border-line-strong bg-white text-[#14171c] transition-[max-width] duration-300",
                            isMobile === true ? "max-w-[19rem]" : "max-w-full",
                        ])}
                    >
                        {has("coupons") === true ? (
                            <p className="demo-block px-3 py-1.5 text-center text-[0.6875rem] font-semibold text-white" style={{ background: accent }}>
                                Sample offer: use code SAMPLE10 at checkout
                            </p>
                        ) : null}
                        <div className="flex items-center justify-between gap-3 border-b border-[#e6e8ec] px-4 py-3">
                            <p className="text-sm font-bold">Sample Store</p>
                            <div className="flex items-center gap-3 text-[0.6875rem] font-medium text-[#5a6270]">
                                {has("collections") === true && isMobile === false ? <span className="demo-block">Collections</span> : null}
                                {has("storeLocator") === true && isMobile === false ? <span className="demo-block">Find a store</span> : null}
                                {has("blog") === true && isMobile === false ? <span className="demo-block">Guides</span> : null}
                                {has("wishlist") === true ? <span className="demo-block">♡ 2</span> : null}
                                {has("signIn") === true ? (
                                    <span className="demo-block rounded-full px-2.5 py-1 text-white" style={{ background: accent }}>
                                        Sign in
                                    </span>
                                ) : null}
                                <span>Cart</span>
                            </div>
                        </div>
                        <div className="space-y-4 p-4">
                            {has("collections") === true ? (
                                <div className="demo-block flex gap-2 overflow-hidden">
                                    {["New", "Popular", "Essentials"].map(function renderCollection(collection, index) {
                                        return (
                                            <span
                                                key={collection}
                                                className="rounded-full border px-3 py-1 text-[0.6875rem] font-semibold"
                                                style={index === 0 ? { background: accent, borderColor: accent, color: "#ffffff" } : { borderColor: "#d5d9e0" }}
                                            >
                                                {collection}
                                            </span>
                                        );
                                    })}
                                </div>
                            ) : null}
                            <ul className={joinClasses(["grid gap-3", isMobile === true ? "grid-cols-2" : "grid-cols-2 sm:grid-cols-4"])}>
                                {sampleProducts.map(function renderProduct(product, index) {
                                    return (
                                        <li key={product} className="relative rounded-lg border border-[#e6e8ec] p-2">
                                            <div className="aspect-square rounded-md bg-[#eef0f3]" aria-hidden="true" />
                                            {has("wishlist") === true ? (
                                                <span className="demo-block absolute top-3 right-3 text-xs" style={{ color: accent }} aria-hidden="true">
                                                    {index < 2 ? "♥" : "♡"}
                                                </span>
                                            ) : null}
                                            <p className="mt-2 truncate text-[0.6875rem] font-semibold">{product}</p>
                                            {has("reviews") === true ? (
                                                <p className="demo-block text-[0.625rem] text-[#5a6270]">★★★★☆ sample rating</p>
                                            ) : null}
                                            <span className="mt-1.5 block h-1.5 w-10 rounded-full bg-[#d5d9e0]" aria-hidden="true" />
                                        </li>
                                    );
                                })}
                            </ul>
                            {has("storeLocator") === true || has("blog") === true ? (
                                <div className={joinClasses(["grid gap-3", isMobile === true ? "grid-cols-1" : "sm:grid-cols-2"])}>
                                    {has("storeLocator") === true ? (
                                        <div className="demo-block rounded-lg border border-[#e6e8ec] p-3">
                                            <p className="text-[0.6875rem] font-bold">Stores near you</p>
                                            <p className="mt-1 text-[0.625rem] text-[#5a6270]">Sample location 1 · Sample location 2</p>
                                        </div>
                                    ) : null}
                                    {has("blog") === true ? (
                                        <div className="demo-block rounded-lg border border-[#e6e8ec] p-3">
                                            <p className="text-[0.6875rem] font-bold">From the guides</p>
                                            <p className="mt-1 text-[0.625rem] text-[#5a6270]">Sample article managed in the CMS</p>
                                        </div>
                                    ) : null}
                                </div>
                            ) : null}
                        </div>
                    </div>
                    <p className="mt-3 truncate font-mono text-[0.6875rem] text-muted">
                        capabilities: [{["catalogue", ...enabled].join(", ")}]
                    </p>
                </div>
            </div>
        </DemoFrame>
    );
}
