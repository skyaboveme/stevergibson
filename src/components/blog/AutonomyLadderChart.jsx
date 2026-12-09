import React, { useState } from 'react';

const STAGES = [
    {
        stage: 0,
        name: 'Stage 0 · Manual',
        badge: 'Baseline',
        hoursSaved: 0,
        risk: 5,
        autonomy: 0,
        summary: 'Humans manually inspect dashboards, copy/paste between tools, and execute every change by hand.',
        guardrails: [
            { label: 'Standard RBAC & SSO', required: true },
            { label: 'Read-only API tokens', required: false },
            { label: 'Human approval gate', required: false },
            { label: 'Automated spend ceilings & kill switch', required: false },
        ],
    },
    {
        stage: 1,
        name: 'Stage 1 · Shadow Mode',
        badge: 'Start Here',
        hoursSaved: 25,
        risk: 10,
        autonomy: 30,
        summary: 'Agent reads live systems and logs what it WOULD do on every trigger, while taking zero write actions. Used to benchmark accuracy against human judgment.',
        guardrails: [
            { label: 'Standard RBAC & SSO', required: true },
            { label: 'Strict read-only API tokens', required: true },
            { label: 'Full reasoning & tool-call audit log', required: true },
            { label: 'Automated spend ceilings & kill switch', required: false },
        ],
    },
    {
        stage: 2,
        name: 'Stage 2 · Approval Mode',
        badge: 'Sweet Spot',
        hoursSaved: 70,
        risk: 22,
        autonomy: 65,
        summary: 'Agent investigates, prepares staged diffs, drafts PRs, or queues campaign changes—and pauses for 1-click human sign-off before mutating live state.',
        guardrails: [
            { label: 'Least-privilege scoped write tokens', required: true },
            { label: 'Full reasoning & tool-call audit log', required: true },
            { label: 'Mandatory human approval gate', required: true },
            { label: 'Reversible staging (PRs / drafts)', required: true },
        ],
    },
    {
        stage: 3,
        name: 'Stage 3 · Guardrailed Autonomous',
        badge: 'Proven Paths Only',
        hoursSaved: 92,
        risk: 35,
        autonomy: 95,
        summary: 'Reserved for narrow, high-frequency paths with 98%+ eval accuracy. Agent executes end-to-end inside hard-coded caps with instant rollback triggers.',
        guardrails: [
            { label: 'Least-privilege scoped write tokens', required: true },
            { label: 'Hard-coded spend, rate & retry caps', required: true },
            { label: 'Real-time anomaly alerts & kill switch', required: true },
            { label: 'Continuous eval suite & auto-rollback', required: true },
        ],
    },
];

export default function AutonomyLadderChart() {
    const [activeStage, setActiveStage] = useState(2);
    const current = STAGES[activeStage];

    return (
        <div className="not-prose my-10 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/90 shadow-xl overflow-hidden">
            <div className="px-5 py-3.5 bg-slate-100 dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-2">
                <div>
                    <div className="text-[11px] font-mono font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                        Governance &amp; Rollout Playbook
                    </div>
                    <h4 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white">
                        Staged Autonomy Ladder &amp; Required Guardrails
                    </h4>
                </div>
                <span className="text-xs font-mono text-slate-500">Select rollout stage</span>
            </div>

            <div className="p-5 sm:p-6 space-y-6">
                {/* Stage Selector Tabs */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-2.5">
                    {STAGES.map((st, idx) => {
                        const isSel = idx === activeStage;
                        return (
                            <button
                                key={st.name}
                                type="button"
                                onClick={() => setActiveStage(idx)}
                                className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                                    isSel
                                        ? 'bg-blue-600 text-white border-blue-500 shadow-lg scale-[1.02]'
                                        : 'bg-white dark:bg-slate-950 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:border-slate-400'
                                }`}
                            >
                                <div className={`text-[10px] font-mono uppercase ${isSel ? 'text-blue-100' : 'text-slate-400'}`}>
                                    {st.badge}
                                </div>
                                <div className="text-xs sm:text-sm font-bold mt-0.5">{st.name}</div>
                            </button>
                        );
                    })}
                </div>

                {/* Animated Metric Bars + Guardrails */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div className="p-5 rounded-xl bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-4">
                        <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                            {current.summary}
                        </p>

                        <div className="space-y-3 pt-2">
                            <div>
                                <div className="flex justify-between text-xs font-mono mb-1">
                                    <span className="text-slate-500">Operational Time Saved</span>
                                    <span className="font-bold text-emerald-600 dark:text-emerald-400 tabular-nums">{current.hoursSaved}%</span>
                                </div>
                                <div className="h-2.5 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
                                    <div className="h-full bg-gradient-to-r from-emerald-500 to-cyan-400 transition-all duration-500" style={{ width: `${current.hoursSaved}%` }} />
                                </div>
                            </div>

                            <div>
                                <div className="flex justify-between text-xs font-mono mb-1">
                                    <span className="text-slate-500">Execution Autonomy</span>
                                    <span className="font-bold text-blue-600 dark:text-blue-400 tabular-nums">{current.autonomy}%</span>
                                </div>
                                <div className="h-2.5 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
                                    <div className="h-full bg-gradient-to-r from-blue-600 to-violet-500 transition-all duration-500" style={{ width: `${current.autonomy}%` }} />
                                </div>
                            </div>

                            <div>
                                <div className="flex justify-between text-xs font-mono mb-1">
                                    <span className="text-slate-500">Blast Radius (With Guardrails)</span>
                                    <span className="font-bold text-amber-600 dark:text-amber-400 tabular-nums">{current.risk}%</span>
                                </div>
                                <div className="h-2.5 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
                                    <div className="h-full bg-amber-500 transition-all duration-500" style={{ width: `${current.risk}%` }} />
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="p-5 rounded-xl bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 flex flex-col justify-between">
                        <div>
                            <div className="text-xs font-mono font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-3">
                                Mandatory Production Controls
                            </div>
                            <ul className="space-y-2.5">
                                {current.guardrails.map((g) => (
                                    <li
                                        key={g.label}
                                        className={`flex items-center gap-2.5 p-2.5 rounded-lg border text-xs sm:text-sm ${
                                            g.required
                                                ? 'bg-emerald-500/10 border-emerald-500/30 text-slate-800 dark:text-slate-200 font-medium'
                                                : 'bg-slate-50 dark:bg-slate-900/50 border-slate-200/70 dark:border-slate-800 text-slate-400 line-through'
                                        }`}
                                    >
                                        <span className={g.required ? 'text-emerald-500 font-bold' : 'text-slate-400'}>
                                            {g.required ? '✓' : '·'}
                                        </span>
                                        <span>{g.label}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                        <div className="mt-4 pt-3 border-t border-slate-200 dark:border-slate-800 text-[11px] font-mono text-slate-500">
                            Rule of thumb: Never skip Shadow Mode. Earn autonomy with logged accuracy.
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
