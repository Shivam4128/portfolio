import { useState } from "react";
import { ampereFiguresCaption } from "../../content/ampere.ts";
import { joinClasses } from "../../lib/joinClasses.ts";
import { AmpereAdoptionRing, AmpereReachTiles, AmpereVolumeChart } from "./AmpereFigures.tsx";
import { DemoFrame } from "./DemoFrame.tsx";

/**
 * The Goal App flow from data.md: lead creation and management, test-ride scheduling,
 * booking management, and sales tracking. This is an illustrative recreation with made-up
 * sample leads. It is not the production UI and shows no customer data.
 */
const stages = ["Lead", "Test ride", "Booking", "Sale"] as const;
const sampleSources = ["Enquiry page", "Showroom walk-in", "Phone enquiry"];

type SampleLead = {
    id: number;
    source: string;
    stage: number;
};

const initialLeads: Array<SampleLead> = [
    { id: 1, source: "Enquiry page", stage: 2 },
    { id: 2, source: "Showroom walk-in", stage: 1 },
    { id: 3, source: "Phone enquiry", stage: 0 },
    { id: 4, source: "Enquiry page", stage: 0 },
];

const maximumLeads = 7;

function GoalAppFlow() {
    const [leads, setLeads] = useState(initialLeads);
    const [nextId, setNextId] = useState(initialLeads.length + 1);

    function advance(leadId: number) {
        setLeads(function advanceLead(current) {
            return current.map(function updateLead(lead) {
                return lead.id === leadId && lead.stage < stages.length - 1 ? { ...lead, stage: lead.stage + 1 } : lead;
            });
        });
    }

    function addLead() {
        if (leads.length >= maximumLeads) {
            return;
        }

        setLeads([
            {
                id: nextId,
                source: sampleSources[nextId % sampleSources.length] ?? "Enquiry page",
                stage: 0,
            },
            ...leads,
        ]);
        setNextId(nextId + 1);
    }

    function reset() {
        setLeads(initialLeads);
        setNextId(initialLeads.length + 1);
    }

    return (
        <div className="mx-auto w-full max-w-[19rem] rounded-[2rem] border border-line-strong bg-canvas-raised p-3 shadow-panel">
            <div className="rounded-[1.4rem] border border-line bg-canvas p-3">
                <div className="flex items-center justify-between">
                    <p className="font-display text-base text-ink">Today</p>
                    <p className="font-mono text-[0.625rem] tracking-[0.08em] text-muted uppercase">Sample data</p>
                </div>
                <ul className="mt-3 grid grid-cols-4 gap-1.5" aria-label="Sample leads per stage">
                    {stages.map(function renderStage(stage, stageIndex) {
                        const count = leads.filter(function inStage(lead) {
                            return lead.stage === stageIndex;
                        }).length;

                        return (
                            <li key={stage} className="rounded-lg border border-line bg-canvas-raised px-1 py-2 text-center">
                                <p className="font-mono text-lg font-medium text-ink tabular-nums">{count}</p>
                                <p className="text-[0.625rem] leading-tight text-muted">{stage}</p>
                            </li>
                        );
                    })}
                </ul>
                <ul className="mt-3 max-h-64 space-y-2 overflow-y-auto pr-0.5">
                    {leads.map(function renderLead(lead) {
                        const isSold = lead.stage === stages.length - 1;
                        const nextStage = stages[lead.stage + 1];

                        return (
                            <li key={lead.id} className="rounded-xl border border-line bg-canvas-raised p-2.5">
                                <div className="flex items-center justify-between gap-2">
                                    <p className="text-sm font-semibold text-ink">Sample lead {String(lead.id).padStart(2, "0")}</p>
                                    <span
                                        className={joinClasses([
                                            "rounded-full px-2 py-0.5 font-mono text-[0.625rem] tracking-[0.04em] uppercase",
                                            isSold === true ? "bg-accent text-canvas" : "border border-line-strong text-muted",
                                        ])}
                                    >
                                        {stages[lead.stage]}
                                    </span>
                                </div>
                                <div className="mt-2 flex items-center justify-between gap-2">
                                    <p className="min-w-0 text-xs text-muted">{lead.source}</p>
                                    {isSold === true || nextStage === undefined ? (
                                        <p className="text-xs font-semibold text-accent">Sale recorded ✓</p>
                                    ) : (
                                        <button
                                            type="button"
                                            className="min-h-8 shrink-0 cursor-pointer rounded-full border border-accent px-3 text-xs whitespace-nowrap font-semibold text-accent transition-colors hover:bg-accent hover:text-canvas"
                                            onClick={function onAdvance() {
                                                advance(lead.id);
                                            }}
                                        >
                                            {lead.stage === 0 ? "Schedule test ride" : lead.stage === 1 ? "Create booking" : "Record sale"}
                                        </button>
                                    )}
                                </div>
                            </li>
                        );
                    })}
                </ul>
                <div className="mt-3 flex gap-2">
                    <button
                        type="button"
                        className="min-h-9 flex-1 cursor-pointer rounded-full bg-accent px-3 text-xs font-semibold text-canvas disabled:cursor-not-allowed disabled:opacity-50"
                        disabled={leads.length >= maximumLeads}
                        onClick={addLead}
                    >
                        + New lead
                    </button>
                    <button
                        type="button"
                        className="min-h-9 cursor-pointer rounded-full border border-line-strong px-4 text-xs font-semibold text-ink"
                        onClick={reset}
                    >
                        Reset
                    </button>
                </div>
            </div>
        </div>
    );
}

export default function AmpereDemo() {
    return (
        <div className="grid gap-4 xl:grid-cols-[minmax(0,1fr)_23rem]">
            <DemoFrame title="Platform figures" badge="Resume figures" note={ampereFiguresCaption}>
                <AmpereVolumeChart />
                <div className="mt-4 grid gap-6 border-t border-line pt-6 lg:grid-cols-[auto_minmax(0,1fr)] lg:items-center">
                    <AmpereAdoptionRing />
                    <AmpereReachTiles />
                </div>
            </DemoFrame>
            <DemoFrame
                title="Goal App flow"
                badge="Try it"
                note="Illustrative recreation with made-up sample leads. Not the production interface."
            >
                <GoalAppFlow />
            </DemoFrame>
        </div>
    );
}
