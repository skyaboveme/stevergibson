import React, { useState } from 'react';

const TASKS = [
    {
        id: 'billing',
        label: 'Invoice & Tax Math',
        ambiguity: 14,
        tolerance: 22,
        zone: 'Deterministic Code',
        color: '#64748b',
        why: 'Zero ambiguity, zero tolerance for error. Never ask an LLM to do accounting math—call deterministic code.',
    },
    {
        id: 'permissions',
        label: 'Auth & Spend Caps',
        ambiguity: 30,
        tolerance: 34,
        zone: 'Deterministic Code',
        color: '#64748b',
        why: 'Access control and budget ceilings must be hard-enforced in software, never left to prompt instructions.',
    },
    {
        id: 'schema',
        label: 'Feed Normalization',
        ambiguity: 56,
        tolerance: 24,
        zone: 'Hybrid Guardrailed AI',
        color: '#3b82f6',
        why: 'Use an LLM to clean messy merchant titles, then validate every output field with strict deterministic schema code.',
    },
    {
        id: 'lead-triage',
        label: 'CRM Lead Triage',
        ambiguity: 72,
        tolerance: 38,
        zone: 'Hybrid Guardrailed AI',
        color: '#3b82f6',
        why: 'Probabilistic reasoning parses free-text notes and urgency; deterministic rules handle CRM routing and SLAs.',
    },
    {
        id: 'calls',
        label: 'Sales Call Synthesis',
        ambiguity: 74,
        tolerance: 60,
        zone: 'Probabilistic AI Strength',
        color: '#06b6d4',
        why: 'Unstructured audio and nuanced objections are where modern reasoning models crush traditional software.',
    },
    {
        id: 'creative',
        label: 'Messaging & Ideation',
        ambiguity: 88,
        tolerance: 74,
        zone: 'Probabilistic AI Strength',
        color: '#06b6d4',
        why: 'High ambiguity and high upside from creative variance—ideal for rapid exploration paired with human taste.',
    },
    {
        id: 'anomaly',
        label: 'CPA Root-Cause Investigation',
        ambiguity: 78,
        tolerance: 52,
        zone: 'Hybrid Guardrailed AI',
        color: '#8b5cf6',
        why: 'Agentic reasoning navigates multi-tool diagnostics while deterministic SQL/API queries supply exact metrics.',
    },
];

export default function ProbabilisticMatrixChart() {
    const [selectedId, setSelectedId] = useState('lead-triage');
    const selected = TASKS.find((t) => t.id === selectedId) || TASKS[0];

    const w = 680;
    const h = 340;
    const padL = 56;
    const padR = 26;
    const padT = 26;
    const padB = 46;
    const cw = w - padL - padR;
    const ch = h - padT - padB;

    const toX = (amb) => padL + (amb / 100) * cw;
    const toY = (tol) => padT + ch - (tol / 100) * ch;

    return (
        <div className="not-prose my-10 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/90 shadow-xl overflow-hidden">
            <div className="px-5 py-3.5 bg-slate-100 dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-2">
                <div>
                    <div className="text-[11px] font-mono font-bold uppercase tracking-wider text-blue-600 dark:text-cyan-400">
                        Interactive Decision Matrix
                    </div>
                    <h4 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white">
                        Where to Use Deterministic Code vs. Hybrid AI vs. Pure Reasoning
                    </h4>
                </div>
                <span className="text-xs font-mono text-slate-500">Click any workload dot</span>
            </div>

            <div className="p-4 sm:p-6">
                <svg viewBox={`0 0 ${w} ${h}`} className="w-full h-auto" role="img" aria-label="Deterministic vs Probabilistic Decision Matrix">
                    {/* Quadrant background tints */}
                    <rect x={padL} y={padT + ch / 2} width={cw / 2} height={ch / 2} fill="#64748b" fillOpacity="0.10" />
                    <rect x={padL + cw / 2} y={padT + ch / 2} width={cw / 2} height={ch / 2} fill="#3b82f6" fillOpacity="0.10" />
                    <rect x={padL + cw / 2} y={padT} width={cw / 2} height={ch / 2} fill="#06b6d4" fillOpacity="0.12" />
                    <rect x={padL} y={padT} width={cw / 2} height={ch / 2} fill="#8b5cf6" fillOpacity="0.06" />

                    {/* Center divider lines */}
                    <line x1={padL + cw / 2} y1={padT} x2={padL + cw / 2} y2={padT + ch} className="stroke-slate-300 dark:stroke-slate-700" strokeDasharray="4 4" />
                    <line x1={padL} y1={padT + ch / 2} x2={padL + cw} y2={padT + ch / 2} className="stroke-slate-300 dark:stroke-slate-700" strokeDasharray="4 4" />

                    {/* Border axes */}
                    <rect x={padL} y={padT} width={cw} height={ch} fill="none" className="stroke-slate-300 dark:stroke-slate-700" strokeWidth="1.5" />

                    {/* Quadrant Labels */}
                    <text x={padL + 12} y={padT + ch - 12} className="fill-slate-500 dark:fill-slate-400 text-[10px] font-mono font-bold uppercase">
                        Pure Deterministic Code
                    </text>
                    <text x={padL + cw - 12} y={padT + ch - 12} textAnchor="end" className="fill-blue-600 dark:fill-blue-400 text-[10px] font-mono font-bold uppercase">
                        Hybrid AI + Strict Guardrails
                    </text>
                    <text x={padL + cw - 12} y={padT + 20} textAnchor="end" className="fill-cyan-600 dark:fill-cyan-400 text-[10px] font-mono font-bold uppercase">
                        Probabilistic AI Sweet Spot
                    </text>
                    <text x={padL + 12} y={padT + 20} className="fill-slate-400 dark:fill-slate-500 text-[10px] font-mono uppercase">
                        Simple Templates / Scripts
                    </text>

                    {/* Axis Titles */}
                    <text x={padL + cw / 2} y={h - 12} textAnchor="middle" className="fill-slate-600 dark:fill-slate-400 text-[11px] font-mono font-bold">
                        Input Ambiguity (Structured → Messy &amp; Unstructured) →
                    </text>
                    <text
                        x={18}
                        y={padT + ch / 2}
                        textAnchor="middle"
                        transform={`rotate(-90 18 ${padT + ch / 2})`}
                        className="fill-slate-600 dark:fill-slate-400 text-[11px] font-mono font-bold"
                    >
                        Tolerance for Variance →
                    </text>

                    {/* Workload Points */}
                    {TASKS.map((t) => {
                        const cx = toX(t.ambiguity);
                        const cy = toY(t.tolerance);
                        const isSel = t.id === selectedId;
                        return (
                            <g
                                key={t.id}
                                onClick={() => setSelectedId(t.id)}
                                onMouseEnter={() => setSelectedId(t.id)}
                                className="cursor-pointer"
                            >
                                {isSel && <circle cx={cx} cy={cy} r="16" fill={t.color} fillOpacity="0.25" />}
                                <circle
                                    cx={cx}
                                    cy={cy}
                                    r={isSel ? 8 : 6}
                                    fill={t.color}
                                    className="stroke-white dark:stroke-slate-950"
                                    strokeWidth="2"
                                />
                                <text
                                    x={cx}
                                    y={cy - 12}
                                    textAnchor={t.ambiguity > 80 ? 'end' : t.ambiguity < 20 ? 'start' : 'middle'}
                                    className={`text-[10.5px] font-semibold ${
                                        isSel ? 'fill-slate-900 dark:fill-white font-bold' : 'fill-slate-600 dark:fill-slate-400'
                                    }`}
                                >
                                    {t.label}
                                </text>
                            </g>
                        );
                    })}
                </svg>

                {/* Active Workload Explanation */}
                <div className="mt-4 p-4 rounded-xl bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div>
                        <div className="flex items-center gap-2 flex-wrap">
                            <span className="font-bold text-slate-900 dark:text-white text-sm sm:text-base">{selected.label}</span>
                            <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono font-bold bg-blue-500/15 text-blue-700 dark:text-cyan-300 border border-blue-500/30">
                                {selected.zone}
                            </span>
                        </div>
                        <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-1.5 leading-relaxed">
                            {selected.why}
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}
