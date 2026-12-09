import React, { useState, useEffect } from 'react';

const SCENARIOS = [
    {
        id: 'cpa-spike',
        name: 'Paid Search CPA Spike (+42%)',
        legacyOutcome: {
            status: 'BLIND ALERT',
            summary: 'Sends Slack alert: "Campaign X CPA > $120." Pauses top-performing ad group by mistake. Human spends 55 mins digging through 4 tabs.',
            time: '55 min manual triage',
            accuracy: 'Low (false pause risk)',
        },
        agentSteps: [
            { phase: 'OBSERVE', tool: 'google_ads.query + ga4.funnel', detail: 'Isolated CPA spike to mobile Safari traffic on Landing Page B starting at 13:15 UTC.' },
            { phase: 'PLAN', tool: 'diagnostic_planner', detail: 'Check recent deploys, verify form submit endpoint, and cross-check CRM call logs to separate pixel bug vs. UX break.' },
            { phase: 'ACT', tool: 'browser.probe + crm.logs', detail: 'Confirmed mobile submit button occluded by cookie banner after 13:10 deploy. Calls still arriving normally.' },
            { phase: 'VERIFY', tool: 'approval_card.dispatch', detail: 'Kept winning campaigns live, drafted CSS hotfix PR, and routed 1-click rollback approval to engineering + marketing lead.' },
        ],
        agentTime: '48 seconds',
    },
    {
        id: 'messy-lead',
        name: 'Unstructured VIP Lead Note',
        legacyOutcome: {
            status: 'DROPPED CONTEXT',
            summary: 'Form note says "Call after Tuesday, partner handles $80k contracts." Rule ignores text, triggers generic auto-drip immediately.',
            time: 'Lost deal / annoyed prospect',
            accuracy: 'Brittle (ignores nuance)',
        },
        agentSteps: [
            { phase: 'OBSERVE', tool: 'crm.webhook + enrich.company', detail: 'Detected $80k estimated deal size + explicit timing constraint ("after Tuesday") in free-text notes.' },
            { phase: 'PLAN', tool: 'routing_policy', detail: 'Suppress generic sequence, enrich business partner contact, and schedule senior AE task for Wednesday 9:00 AM local time.' },
            { phase: 'ACT', tool: 'crm.update + calendar.hold', detail: 'Tagged Enterprise tier, paused automated drip, attached firmographic dossier + tailored call agenda.' },
            { phase: 'VERIFY', tool: 'policy_checker', detail: 'Verified zero duplicate emails queued and confirmed AE calendar availability before committing.' },
        ],
        agentTime: '14 seconds',
    },
    {
        id: 'feed-drop',
        name: 'Merchant Center Disapproval',
        legacyOutcome: {
            status: 'SILENT REVENUE LEAK',
            summary: '140 SKUs disapproved for GTIN/title policy mismatch. Weekly CSV export catches it 5 days later after $9k in lost PMax impressions.',
            time: '5 days undetected',
            accuracy: 'Reactive only',
        },
        agentSteps: [
            { phase: 'OBSERVE', tool: 'gmc.status_stream', detail: 'Flagged 140 SKUs disapproved with policy code "promotional_text_in_title" within 10 minutes of feed sync.' },
            { phase: 'PLAN', tool: 'feed_remediation_plan', detail: 'Strip prohibited promo strings, preserve top-converting search modifiers, validate against Google Merchant schema.' },
            { phase: 'ACT', tool: 'feed.transform + diff_gen', detail: 'Generated clean normalized titles for all 140 SKUs and staged a supplemental feed update.' },
            { phase: 'VERIFY', tool: 'schema_eval + slack.approve', detail: '100% of staged rows passed policy validator. Sent diff summary for 1-click publish to Merchant Center.' },
        ],
        agentTime: '62 seconds',
    },
];

const PHASES = [
    { key: 'OBSERVE', x: 140, y: 42, color: '#3b82f6' },
    { key: 'PLAN', x: 245, y: 125, color: '#8b5cf6' },
    { key: 'ACT', x: 140, y: 208, color: '#06b6d4' },
    { key: 'VERIFY', x: 35, y: 125, color: '#10b981' },
];

export default function AgentLoopSimulator() {
    const [scenarioIdx, setScenarioIdx] = useState(0);
    const [mode, setMode] = useState('agent'); // 'agent' | 'legacy'
    const [activeStep, setActiveStep] = useState(3);
    const [isRunning, setIsRunning] = useState(false);

    const scenario = SCENARIOS[scenarioIdx];

    useEffect(() => {
        if (!isRunning) return;
        setActiveStep(0);
        const timers = [1, 2, 3].map((step) =>
            setTimeout(() => {
                setActiveStep(step);
                if (step === 3) setIsRunning(false);
            }, step * 850)
        );
        return () => timers.forEach(clearTimeout);
    }, [isRunning, scenarioIdx]);

    const handleRun = () => {
        setMode('agent');
        setIsRunning(true);
    };

    return (
        <div className="not-prose my-10 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/90 shadow-xl overflow-hidden">
            {/* Header */}
            <div className="px-5 py-3.5 bg-slate-100 dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
                    <span className="text-xs font-mono font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300">
                        Live Simulator · Conveyor-Belt Rule vs. Agent Control Loop
                    </span>
                </div>
                <div className="inline-flex rounded-xl bg-white dark:bg-slate-900 p-1 border border-slate-200 dark:border-slate-800">
                    <button
                        type="button"
                        onClick={() => setMode('legacy')}
                        className={`px-3 py-1 rounded-lg text-xs font-bold cursor-pointer transition-all ${
                            mode === 'legacy'
                                ? 'bg-amber-500 text-slate-950'
                                : 'text-slate-500 hover:text-slate-900 dark:hover:text-white'
                        }`}
                    >
                        Legacy Rule
                    </button>
                    <button
                        type="button"
                        onClick={() => setMode('agent')}
                        className={`px-3 py-1 rounded-lg text-xs font-bold cursor-pointer transition-all ${
                            mode === 'agent'
                                ? 'bg-blue-600 text-white'
                                : 'text-slate-500 hover:text-slate-900 dark:hover:text-white'
                        }`}
                    >
                        Agentic Loop
                    </button>
                </div>
            </div>

            {/* Scenario Selector */}
            <div className="px-5 pt-5 flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap gap-2">
                    {SCENARIOS.map((sc, idx) => (
                        <button
                            key={sc.id}
                            type="button"
                            onClick={() => {
                                setScenarioIdx(idx);
                                setIsRunning(false);
                                setActiveStep(3);
                            }}
                            className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all cursor-pointer ${
                                idx === scenarioIdx
                                    ? 'bg-slate-900 dark:bg-white text-white dark:text-slate-950 border-slate-900 dark:border-white'
                                    : 'bg-white dark:bg-slate-950 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-800 hover:border-slate-400'
                            }`}
                        >
                            {sc.name}
                        </button>
                    ))}
                </div>
                <button
                    type="button"
                    onClick={handleRun}
                    className="px-3.5 py-1.5 rounded-lg text-xs font-bold bg-gradient-to-r from-blue-600 to-cyan-500 text-white shadow hover:opacity-95 cursor-pointer"
                >
                    {isRunning ? 'Running Loop...' : '▶ Replay Agent Loop'}
                </button>
            </div>

            <div className="p-5">
                {mode === 'legacy' ? (
                    <div className="rounded-xl bg-amber-500/10 border border-amber-500/30 p-6 space-y-4">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                            <span className="px-2.5 py-1 rounded-md bg-amber-500/20 text-amber-700 dark:text-amber-300 font-mono text-xs font-bold">
                                {scenario.legacyOutcome.status}
                            </span>
                            <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
                                Impact: {scenario.legacyOutcome.time} · {scenario.legacyOutcome.accuracy}
                            </span>
                        </div>
                        <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-slate-600 dark:text-slate-300">
                            <span className="px-2.5 py-1.5 rounded bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800">Trigger Fired</span>
                            <span>→</span>
                            <span className="px-2.5 py-1.5 rounded bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800">Static IF-THEN Rule</span>
                            <span>→</span>
                            <span className="px-2.5 py-1.5 rounded bg-rose-500/15 border border-rose-500/30 text-rose-600 dark:text-rose-300 font-bold">Edge Case Breaks Pipeline</span>
                        </div>
                        <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                            {scenario.legacyOutcome.summary}
                        </p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
                        {/* Left: Circular SVG Control Loop */}
                        <div className="lg:col-span-5 flex flex-col items-center justify-center p-4 rounded-xl bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
                            <svg viewBox="0 0 280 250" className="w-full max-w-[270px] h-auto" role="img" aria-label="Observe Plan Act Verify Loop">
                                {/* Loop Ring */}
                                <circle
                                    cx="140"
                                    cy="125"
                                    r="82"
                                    fill="none"
                                    className="stroke-slate-200 dark:stroke-slate-800"
                                    strokeWidth="3"
                                    strokeDasharray="6 6"
                                />
                                {/* Center label */}
                                <text x="140" y="121" textAnchor="middle" className="fill-slate-400 text-[9px] font-mono uppercase">
                                    Control Loop
                                </text>
                                <text x="140" y="138" textAnchor="middle" className="fill-slate-900 dark:fill-white text-[13px] font-mono font-bold">
                                    {scenario.agentTime}
                                </text>

                                {PHASES.map((p, idx) => {
                                    const isDone = idx <= activeStep;
                                    const isCurrent = idx === activeStep;
                                    return (
                                        <g
                                            key={p.key}
                                            onClick={() => {
                                                setIsRunning(false);
                                                setActiveStep(idx);
                                            }}
                                            className="cursor-pointer"
                                        >
                                            {isCurrent && <circle cx={p.x} cy={p.y} r="31" fill={p.color} fillOpacity="0.22" />}
                                            <circle
                                                cx={p.x}
                                                cy={p.y}
                                                r="24"
                                                fill={isDone ? p.color : 'transparent'}
                                                className={isDone ? '' : 'fill-slate-100 dark:fill-slate-900 stroke-slate-300 dark:stroke-slate-700'}
                                                stroke={isDone ? p.color : undefined}
                                                strokeWidth="2"
                                            />
                                            <text
                                                x={p.x}
                                                y={p.y + 3.5}
                                                textAnchor="middle"
                                                className={`text-[9px] font-mono font-bold ${isDone ? 'fill-white' : 'fill-slate-500 dark:fill-slate-400'}`}
                                            >
                                                {p.key}
                                            </text>
                                        </g>
                                    );
                                })}
                            </svg>
                            <div className="text-[11px] font-mono text-slate-500 mt-1">Click any node to inspect step</div>
                        </div>

                        {/* Right: Live Trace Log */}
                        <div className="lg:col-span-7 space-y-2.5">
                            {scenario.agentSteps.map((st, idx) => {
                                const visible = idx <= activeStep;
                                const isCurrent = idx === activeStep;
                                return (
                                    <button
                                        key={st.phase}
                                        type="button"
                                        onClick={() => {
                                            setIsRunning(false);
                                            setActiveStep(idx);
                                        }}
                                        className={`w-full text-left p-3.5 rounded-xl border transition-all cursor-pointer ${
                                            isCurrent
                                                ? 'bg-blue-500/10 border-blue-500/50 shadow-sm'
                                                : visible
                                                ? 'bg-white dark:bg-slate-950 border-slate-200 dark:border-slate-800'
                                                : 'bg-slate-100/50 dark:bg-slate-950/30 border-slate-200/50 dark:border-slate-800/50 opacity-45'
                                        }`}
                                    >
                                        <div className="flex items-center justify-between gap-2 mb-1">
                                            <span className="text-[11px] font-mono font-bold text-blue-600 dark:text-cyan-400">
                                                0{idx + 1} · {st.phase}
                                            </span>
                                            <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-900 text-slate-500 dark:text-slate-400">
                                                {st.tool}
                                            </span>
                                        </div>
                                        <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                                            {st.detail}
                                        </p>
                                    </button>
                                );
                            })}
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
