import { useState } from "react";
import { joinClasses } from "../../lib/joinClasses.ts";
import { DemoFrame } from "./DemoFrame.tsx";

/**
 * A miniature of the help desk: each workspace has its own approval chain, a ticket moves
 * through it one step at a time, and what you can do depends on the role you act as.
 * Written for this site with made-up workspaces and tickets. It shows no real ticket,
 * customer, or screen from the product.
 */
type RoleId = "requester" | "reviewer" | "manager" | "client" | "admin";
type WorkspaceId = "internal" | "client";

type Step = { id: string; label: string; role: RoleId; optional: boolean };
type Ticket = {
    id: string;
    workspaceId: WorkspaceId;
    title: string;
    done: Array<string>;
    sentBack: boolean;
};

const roles: Array<{ id: RoleId; label: string }> = [
    { id: "requester", label: "Requester" },
    { id: "reviewer", label: "Reviewer" },
    { id: "manager", label: "Manager" },
    { id: "client", label: "Client approver" },
    { id: "admin", label: "Workspace admin" },
];

const workspaces: Array<{ id: WorkspaceId; label: string; prefix: string; steps: Array<Step> }> = [
    {
        id: "internal",
        label: "Internal ops",
        prefix: "OPS",
        steps: [
            { id: "review", label: "Team review", role: "reviewer", optional: true },
            { id: "manager", label: "Manager approval", role: "manager", optional: false },
        ],
    },
    {
        id: "client",
        label: "Client delivery",
        prefix: "CLI",
        steps: [
            { id: "review", label: "Internal review", role: "reviewer", optional: false },
            { id: "manager", label: "Manager approval", role: "manager", optional: true },
            { id: "client", label: "Client sign-off", role: "client", optional: false },
        ],
    },
];

const initialTickets: Array<Ticket> = [
    { id: "OPS-1", workspaceId: "internal", title: "Sample request: laptop replacement", done: [], sentBack: false },
    { id: "OPS-2", workspaceId: "internal", title: "Sample request: access to staging", done: ["review"], sentBack: false },
    { id: "OPS-3", workspaceId: "internal", title: "Sample request: new mailing list", done: ["review", "manager"], sentBack: false },
    { id: "CLI-1", workspaceId: "client", title: "Sample change: homepage banner copy", done: [], sentBack: false },
    { id: "CLI-2", workspaceId: "client", title: "Sample change: pricing table update", done: ["review", "manager"], sentBack: false },
    { id: "CLI-3", workspaceId: "client", title: "Sample change: footer links", done: ["review"], sentBack: true },
];

const newTicketTitles = ["Sample request: extra monitor", "Sample change: contact page form", "Sample request: VPN access"];
const initialDisabledSteps: Record<WorkspaceId, Array<string>> = { internal: [], client: [] };

function roleLabel(roleId: RoleId): string {
    const role = roles.find(function byId(candidate) {
        return candidate.id === roleId;
    });

    return role === undefined ? roleId : role.label;
}

function StatusGlyph(props: { state: "waiting" | "approved" | "sentBack"; progress: number }) {
    const circumference = 2 * Math.PI * 3;

    return (
        <svg viewBox="0 0 16 16" className="size-4 shrink-0 text-ink" aria-hidden="true">
            <circle
                cx="8"
                cy="8"
                r="6.5"
                fill={props.state === "approved" ? "currentColor" : "none"}
                stroke="currentColor"
                strokeWidth="1.5"
                strokeDasharray={props.state === "sentBack" ? "2.5 2" : undefined}
            />
            {props.state === "waiting" && props.progress > 0 ? (
                <circle
                    cx="8"
                    cy="8"
                    r="3"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="6"
                    strokeDasharray={`${circumference * props.progress} ${circumference}`}
                    transform="rotate(-90 8 8)"
                />
            ) : null}
            {props.state === "approved" ? (
                <path d="M5 8.2l2 2 4-4.4" fill="none" stroke="var(--color-canvas-raised)" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
            ) : null}
        </svg>
    );
}

export default function HelpDeskDemo() {
    const [workspaceId, setWorkspaceId] = useState<WorkspaceId>("client");
    const [roleId, setRoleId] = useState<RoleId>("reviewer");
    const [tickets, setTickets] = useState(initialTickets);
    const [selectedId, setSelectedId] = useState("CLI-1");
    const [disabledSteps, setDisabledSteps] = useState(initialDisabledSteps);

    const workspace = workspaces.find(function byId(candidate) {
        return candidate.id === workspaceId;
    }) ?? workspaces[0];

    if (workspace === undefined) {
        return null;
    }

    const activeSteps = workspace.steps.filter(function isEnabled(step) {
        return disabledSteps[workspace.id].includes(step.id) === false;
    });
    const visibleTickets = tickets.filter(function inWorkspace(ticket) {
        return ticket.workspaceId === workspace.id;
    });
    const selected = visibleTickets.find(function byId(ticket) {
        return ticket.id === selectedId;
    }) ?? visibleTickets[0];

    function nextStep(ticket: Ticket): Step | undefined {
        return activeSteps.find(function notDone(step) {
            return ticket.done.includes(step.id) === false;
        });
    }

    function describe(ticket: Ticket): { state: "waiting" | "approved" | "sentBack"; label: string; progress: number } {
        const step = nextStep(ticket);

        if (ticket.sentBack === true) {
            return { state: "sentBack", label: "Sent back", progress: 0 };
        }

        if (step === undefined) {
            return { state: "approved", label: "Approved", progress: 1 };
        }

        return { state: "waiting", label: step.label, progress: activeSteps.indexOf(step) / activeSteps.length };
    }

    function updateTicket(ticketId: string, change: Partial<Ticket>) {
        setTickets(tickets.map(function applyChange(ticket) {
            return ticket.id === ticketId ? { ...ticket, ...change } : ticket;
        }));
    }

    function switchWorkspace(nextId: WorkspaceId) {
        const first = tickets.find(function inWorkspace(ticket) {
            return ticket.workspaceId === nextId;
        });

        setWorkspaceId(nextId);
        setSelectedId(first === undefined ? "" : first.id);
    }

    function createTicket() {
        const count = visibleTickets.length;
        const id = `${workspace?.prefix ?? "T"}-${count + 1}`;
        const title = newTicketTitles[count % newTicketTitles.length] ?? "Sample request";

        setTickets([...tickets, { id, workspaceId, title, done: [], sentBack: false }]);
        setSelectedId(id);
    }

    function toggleStep(stepId: string) {
        const current = disabledSteps[workspaceId];

        setDisabledSteps({
            ...disabledSteps,
            [workspaceId]: current.includes(stepId) === true
                ? current.filter(function keepOthers(id) {
                    return id !== stepId;
                })
                : [...current, stepId],
        });
    }

    function reset() {
        setTickets(initialTickets);
        setDisabledSteps(initialDisabledSteps);
        setSelectedId(workspaceId === "client" ? "CLI-1" : "OPS-1");
    }

    const selectedStep = selected === undefined ? undefined : nextStep(selected);
    const selectedStatus = selected === undefined ? undefined : describe(selected);
    const canAct = selected !== undefined && selected.sentBack === false && selectedStep !== undefined && selectedStep.role === roleId;
    const canResubmit = selected !== undefined && selected.sentBack === true && roleId === "requester";
    const canCreate = roleId === "requester";
    const isAdmin = roleId === "admin";

    let permissionNote = "";

    if (selected === undefined || selectedStatus === undefined) {
        permissionNote = "No ticket selected.";
    } else if (selectedStatus.state === "approved") {
        permissionNote = "Every step in this workspace's chain is complete.";
    } else if (selectedStatus.state === "sentBack") {
        permissionNote = canResubmit === true ? "You raised this ticket, so you can resubmit it." : "Only the requester can resubmit a ticket that was sent back.";
    } else if (selectedStep !== undefined) {
        permissionNote = canAct === true
            ? `This step belongs to your role, so you can approve it or send it back.`
            : `This step belongs to the ${roleLabel(selectedStep.role)} role. As ${roleLabel(roleId)} you can read the ticket but not act on it.`;
    }

    return (
        <DemoFrame
            title="Help desk"
            badge="Live demo"
            note="A miniature written for this site. Made-up workspaces and sample tickets; no real ticket, customer, or product screen."
        >
            <div className="flex flex-wrap items-end justify-between gap-4">
                <div>
                    <p className="demo-step">1 · Workspace</p>
                    <div className="mt-2 flex flex-wrap gap-2">
                        {workspaces.map(function renderWorkspace(candidate) {
                            return (
                                <button
                                    key={candidate.id}
                                    type="button"
                                    className="demo-pill"
                                    aria-pressed={candidate.id === workspaceId}
                                    onClick={function onPick() {
                                        switchWorkspace(candidate.id);
                                    }}
                                >
                                    {candidate.label}
                                </button>
                            );
                        })}
                    </div>
                </div>
                <label className="block">
                    <span className="demo-step">2 · Act as</span>
                    <select
                        className="demo-select mt-2 block"
                        value={roleId}
                        onChange={function onRoleChange(event) {
                            const next = roles.find(function byId(role) {
                                return role.id === event.target.value;
                            });

                            if (next !== undefined) {
                                setRoleId(next.id);
                            }
                        }}
                    >
                        {roles.map(function renderRole(role) {
                            return (
                                <option key={role.id} value={role.id}>
                                    {role.label}
                                </option>
                            );
                        })}
                    </select>
                </label>
            </div>

            <div className="mt-6 grid gap-5 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
                <div className="demo-tile overflow-hidden">
                    <div className="flex min-h-11 items-center justify-between gap-3 border-b-2 border-line-strong px-3">
                        <p className="demo-step">
                            {workspace.label} · {visibleTickets.length} tickets
                        </p>
                        <button type="button" className="demo-pill" disabled={canCreate === false} onClick={createTicket} title={canCreate === true ? undefined : "Only requesters raise tickets"}>
                            + New
                        </button>
                    </div>
                    <ul>
                        {visibleTickets.map(function renderTicket(ticket) {
                            const status = describe(ticket);
                            const isSelected = selected !== undefined && ticket.id === selected.id;

                            return (
                                <li key={ticket.id} className="border-b border-dashed border-rule last:border-b-0">
                                    <button
                                        type="button"
                                        aria-pressed={isSelected}
                                        onClick={function onSelect() {
                                            setSelectedId(ticket.id);
                                        }}
                                        className={joinClasses([
                                            "flex min-h-11 w-full cursor-pointer items-center gap-2.5 px-3 py-2 text-left transition-colors",
                                            isSelected === true ? "bg-canvas-alt" : "hover:bg-canvas-alt",
                                        ])}
                                    >
                                        <StatusGlyph state={status.state} progress={status.progress} />
                                        <span className="w-11 shrink-0 font-mono text-[0.6875rem] font-semibold text-muted">{ticket.id}</span>
                                        <span className="min-w-0 flex-1 truncate text-xs font-semibold text-ink">{ticket.title}</span>
                                        <span className={joinClasses(["demo-tag hidden sm:inline-flex", status.state === "approved" ? "demo-tag-on" : "", status.state === "sentBack" ? "demo-tag-quiet" : ""])}>
                                            {status.label}
                                        </span>
                                    </button>
                                </li>
                            );
                        })}
                    </ul>
                </div>

                <div className="demo-tile p-4 sm:p-5">
                    {selected === undefined || selectedStatus === undefined ? (
                        <p className="text-xs text-muted">No tickets in this workspace.</p>
                    ) : (
                        <>
                            <div className="flex flex-wrap items-center gap-2">
                                <span className="font-mono text-[0.6875rem] font-semibold text-muted">{selected.id}</span>
                                <span className={joinClasses(["demo-tag", selectedStatus.state === "approved" ? "demo-tag-on" : "", selectedStatus.state === "sentBack" ? "demo-tag-quiet" : ""])}>
                                    {selectedStatus.label}
                                </span>
                            </div>
                            <p className="mt-2 text-sm font-bold text-ink">{selected.title}</p>

                            <p className="demo-step mt-5">Approval chain</p>
                            <ol className="mt-2">
                                {activeSteps.map(function renderStep(step, position) {
                                    const isDone = selected.done.includes(step.id) === true && selected.sentBack === false;
                                    const isCurrent = selected.sentBack === false && selectedStep !== undefined && selectedStep.id === step.id;

                                    return (
                                        <li key={step.id} className="flex items-center gap-3 border-b border-dashed border-rule py-2.5 last:border-b-0">
                                            <span
                                                className={joinClasses([
                                                    "flex size-6 shrink-0 items-center justify-center rounded-full border-2 border-line-strong font-mono text-[0.625rem] font-bold",
                                                    isDone === true ? "bg-inverse text-inverse-ink" : "",
                                                    isCurrent === true ? "bg-accent text-accent-ink" : "",
                                                    isDone === false && isCurrent === false ? "text-muted" : "",
                                                ])}
                                                aria-hidden="true"
                                            >
                                                {isDone === true ? "✓" : position + 1}
                                            </span>
                                            <span className="min-w-0 flex-1">
                                                <span className="block text-xs font-bold text-ink">{step.label}</span>
                                                <span className="block text-[0.6875rem] text-muted">{roleLabel(step.role)}</span>
                                            </span>
                                            <span className="font-mono text-[0.625rem] font-bold tracking-[0.08em] text-muted uppercase">
                                                {isDone === true ? "Done" : isCurrent === true ? "Waiting" : "Up next"}
                                            </span>
                                        </li>
                                    );
                                })}
                            </ol>

                            <div className="mt-4 flex flex-wrap gap-2">
                                <button
                                    type="button"
                                    className="demo-pill demo-pill-primary"
                                    disabled={canAct === false}
                                    onClick={function onApprove() {
                                        if (selectedStep !== undefined) {
                                            updateTicket(selected.id, { done: [...selected.done, selectedStep.id] });
                                        }
                                    }}
                                >
                                    Approve step
                                </button>
                                <button
                                    type="button"
                                    className="demo-pill"
                                    disabled={canAct === false}
                                    onClick={function onSendBack() {
                                        updateTicket(selected.id, { sentBack: true, done: [] });
                                    }}
                                >
                                    Send back
                                </button>
                                <button
                                    type="button"
                                    className="demo-pill"
                                    disabled={canResubmit === false}
                                    onClick={function onResubmit() {
                                        updateTicket(selected.id, { sentBack: false, done: [] });
                                    }}
                                >
                                    Resubmit
                                </button>
                            </div>
                        </>
                    )}
                    <p className="mt-3 text-[0.6875rem] leading-relaxed text-muted" aria-live="polite">
                        {permissionNote}
                    </p>
                </div>
            </div>

            <div className="demo-tile mt-5 p-4 sm:p-5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                    <p className="demo-step">3 · Workspace settings · {workspace.label}</p>
                    <button type="button" className="demo-pill" onClick={reset}>
                        Reset demo
                    </button>
                </div>
                <ul className="mt-3 grid gap-2 sm:grid-cols-3">
                    {workspace.steps.map(function renderSetting(step) {
                        const isLocked = step.optional === false || isAdmin === false;

                        return (
                            <li key={step.id}>
                                <label className={joinClasses(["flex min-h-11 items-center gap-2.5 rounded-[0.875rem] border-2 border-line-strong px-3 py-2", isLocked === true ? "border-dashed" : "cursor-pointer hover:bg-canvas-alt"])}>
                                    <input
                                        type="checkbox"
                                        className="demo-check"
                                        checked={disabledSteps[workspace.id].includes(step.id) === false}
                                        disabled={isLocked}
                                        onChange={function onToggle() {
                                            toggleStep(step.id);
                                        }}
                                    />
                                    <span>
                                        <span className="block text-xs font-bold text-ink">{step.label}</span>
                                        <span className="block text-[0.6875rem] text-muted">{step.optional === true ? "Optional step" : "Always required"}</span>
                                    </span>
                                </label>
                            </li>
                        );
                    })}
                </ul>
                <p className="mt-3 text-[0.6875rem] leading-relaxed text-muted">
                    {isAdmin === true
                        ? "As workspace admin you can switch optional steps on or off. Tickets follow the new chain straight away."
                        : "Only a workspace admin can change the approval chain. Switch “Act as” to Workspace admin to try it."}
                </p>
            </div>
        </DemoFrame>
    );
}
