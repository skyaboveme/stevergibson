import React, { useState } from 'react';

const CHECKS = [
    {
        id: 'schema',
        label: 'Machine-Readable Schema (JSON-LD + llms.txt)',
        boost: 22,
        passLog: 'Parsed product specs, integrations & SOC 2 claim in 140ms.',
        failLog: 'Specs trapped inside marketing hero graphics — skipped.',
    },
    {
        id: 'pricing',
        label: 'Transparent Pricing & Tier API',
        boost: 26,
        passLog: 'Verified $380/mo team tier fits buyer budget cap ($500/mo).',
        failLog: 'Hit "Book a Demo for Pricing" wall — filtered out of shortlist.',
    },
    {
        id: 'proof',
        label: 'Verified First-Party Benchmarks & Case Data',
        boost: 20,
        passLog: 'Cross-referenced verified customer outcome metrics (+17% efficiency).',
        failLog: 'Only generic marketing slogans found — low trust score.',
    },
    {
        id: 'mcp',
        label: 'Live MCP / Agent Sandbox Endpoint',
        boost: 20,
        passLog: 'Executed sandbox quote handshake & reserved human alignment slot.',
        failLog: 'No programmatic quote/sandbox endpoint available.',
    },
];

export default function AgentEconomySim() {
    const [enabled, setEnabled] = useState({
        schema: true,
        pricing: true,
        proof: true,
        mcp: false,
    });

    const toggle = (id) => setEnabled((prev) => ({ ...prev, [id]: !prev[id] }));

    const score = 10 + CHECKS.reduce((acc, c) => acc + (enabled[c.id] ? c.boost : 0), 0);
    const status =
        score >= 82
            ? { label: 'SHORTLISTED & NEGOTIATING', color: 'text-emerald-600 dark:text-emerald-400', bg: 'bg-emerald-500' }
            : score >= 52
            ? { label: 'PARTIAL VISIBILITY (AT RISK)', color: 'text-amber-600 dark:text-amber-400', bg: 'bg-amber-500' }
            : { label: 'FILTERED OUT BY BUYER AGENT', color: 'text-rose-600 dark:text-rose-400', bg: 'bg-rose-500' };

    return (
        <div className="not-prose my-10 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/90 shadow-xl overflow-hidden">
            <div className="px-5 py-3.5 bg-slate-100 dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-violet-400 animate-pulse" />
                    <span className="text-xs font-mono font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300">
                        Agent-to-Agent Economy Simulator · Will a Buyer Agent Shortlist You?
                    </span>
                </div>
                <span className="text-xs font-mono text-slate-500">Toggle your readiness switches</span>
            </div>

            <div className="p-5 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
                {/* Left: Your Storefront Readiness Toggles */}
                <div className="lg:col-span-6 space-y-3">
                    <div className="text-xs font-mono uppercase tracking-wider text-slate-500 font-bold">
                        Your Digital Storefront Capabilities
                    </div>
                    {CHECKS.map((chk) => {
                        const isOn = enabled[chk.id];
                        return (
                            <button
                                key={chk.id}
                                type="button"
                                onClick={() => toggle(chk.id)}
                                className={`w-full text-left p-3.5 rounded-xl border transition-all cursor-pointer flex items-start justify-between gap-3 ${
                                    isOn
                                        ? 'bg-white dark:bg-slate-950 border-blue-500/50 shadow-sm'
                                        : 'bg-slate-100/60 dark:bg-slate-950/40 border-slate-200 dark:border-slate-800 opacity-75'
                                }`}
                            >
                                <div>
                                    <div className="text-sm font-bold text-slate-900 dark:text-white">{chk.label}</div>
                                    <div className={`text-xs mt-1 ${isOn ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-500 dark:text-rose-400'}`}>
                                        {isOn ? `✓ ${chk.passLog}` : `✕ ${chk.failLog}`}
                                    </div>
                                </div>
                                <span
                                    className={`shrink-0 mt-0.5 px-2 py-0.5 rounded-full text-[10px] font-mono font-bold ${
                                        isOn ? 'bg-emerald-500/20 text-emerald-700 dark:text-emerald-300' : 'bg-slate-200 dark:bg-slate-800 text-slate-500'
                                    }`}
                                >
                                    {isOn ? 'ON' : 'OFF'}
                                </span>
                            </button>
                        );
                    })}
                </div>

                {/* Right: Live Handshake Visualization & Score */}
                <div className="lg:col-span-6 rounded-xl bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-5 flex flex-col justify-between gap-5">
                    <div>
                        <div className="text-xs font-mono uppercase tracking-wider text-slate-500 font-bold mb-3">
                            Buyer Agent Evaluation Stream
                        </div>

                        {/* Handshake SVG */}
                        <svg viewBox="0 0 420 110" className="w-full h-auto mb-4" role="img" aria-label="Buyer Agent to Seller Storefront Handshake">
                            <rect x="8" y="20" width="128" height="70" rx="12" fill="#8b5cf6" fillOpacity="0.14" stroke="#8b5cf6" strokeWidth="1.8" />
                            <text x="72" y="49" textAnchor="middle" className="fill-violet-600 dark:fill-violet-300 text-[11px] font-mono font-bold">BUYER AGENT</text>
                            <text x="72" y="68" textAnchor="middle" className="fill-slate-500 dark:fill-slate-400 text-[9.5px]">Budget ≤ $500 · SOC 2</text>

                            <line x1="138" y1="45" x2="282" y2="45" stroke="#3b82f6" strokeWidth="2" strokeDasharray="5 4" />
                            <text x="210" y="38" textAnchor="middle" className="fill-blue-500 text-[9px] font-mono">QUERY SPECS &amp; API →</text>

                            <line x1="282" y1="68" x2="138" y2="68" stroke={score >= 82 ? '#10b981' : score >= 52 ? '#f59e0b' : '#f43f5e'} strokeWidth="2.5" />
                            <text x="210" y="84" textAnchor="middle" className="fill-slate-500 dark:fill-slate-400 text-[9px] font-mono">
                                ← {score}% MACHINE LEGIBILITY
                            </text>

                            <rect x="284" y="20" width="128" height="70" rx="12" fill="#06b6d4" fillOpacity="0.14" stroke="#06b6d4" strokeWidth="1.8" />
                            <text x="348" y="49" textAnchor="middle" className="fill-cyan-600 dark:fill-cyan-300 text-[11px] font-mono font-bold">YOUR SITE</text>
                            <text x="348" y="68" textAnchor="middle" className="fill-slate-500 dark:fill-slate-400 text-[9.5px]">
                                {Object.values(enabled).filter(Boolean).length}/4 Signals Active
                            </text>
                        </svg>

                        {/* Probability Bar */}
                        <div className="space-y-2">
                            <div className="flex justify-between items-baseline">
                                <span className={`text-xs font-mono font-bold ${status.color}`}>{status.label}</span>
                                <span className="text-2xl font-extrabold font-mono text-slate-900 dark:text-white tabular-nums">{score}%</span>
                            </div>
                            <div className="h-3.5 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
                                <div className={`h-full ${status.bg} transition-all duration-400`} style={{ width: `${score}%` }} />
                            </div>
                        </div>
                    </div>

                    <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                        {score >= 82
                            ? 'Your storefront speaks fluent machine: the buyer agent verifies specs, pricing, and trust proof in milliseconds and books the human close.'
                            : score >= 52
                            ? 'You survive initial discovery, but missing pricing transparency or live endpoints gives cleaner competitors the shortlist slot.'
                            : 'Even with a superior product, gated pricing and unstructured pages make you invisible to autonomous procurement agents.'}
                    </div>
                </div>
            </div>
        </div>
    );
}
