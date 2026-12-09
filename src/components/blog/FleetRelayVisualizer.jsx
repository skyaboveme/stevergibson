import React, { useState, useEffect } from 'react';

const RELAYS = [
    {
        id: 'pricing',
        title: 'Competitor Slashes Pricing (-20%)',
        manualDays: 21,
        relayMins: 18,
        scout: {
            name: 'Pricing & Ad Scout',
            signal: 'Diffed competitor pricing page + Google Ads Transparency Center: new $299 tier + 4 aggressive comparison ads targeting your core terms.',
        },
        agent: {
            name: 'Strategy Coordinator Agent',
            decision: 'Pulled 90-day closed-won CRM data on contested keywords. Drafted value-focused rebuttal angle highlighting SOC 2 & zero setup fees instead of matching price.',
        },
        bot: {
            name: 'Staging & Packaging Bot',
            action: 'Generated comparison brief, staged 3 compliant search ad variants + landing page callout PR, and delivered a 5-line Slack approval card.',
        },
    },
    {
        id: 'ai-citation',
        title: 'AI Answer Engine Drops Brand Citation',
        manualDays: 45,
        relayMins: 24,
        scout: {
            name: 'GEO / AI Visibility Scout',
            signal: 'Weekly synthetic buyer queries across ChatGPT & Perplexity detected citation share dropped from 72% → 38% after competitor published structured benchmarks.',
        },
        agent: {
            name: 'Content & Schema Agent',
            decision: 'Audited missing comparison entities and outdated JSON-LD FAQ schema on your core product page. Outlined exact missing proof points.',
        },
        bot: {
            name: 'Schema & PR Bot',
            action: 'Updated llms.txt + JSON-LD structured specs in a clean git branch, ran validation tests, and queued editorial review ticket.',
        },
    },
    {
        id: 'mobile-drift',
        title: 'Mobile Intake Conversion Slips (-19%)',
        manualDays: 12,
        relayMins: 9,
        scout: {
            name: 'Funnel Pacing Scout',
            signal: 'Hourly GA4 + CRM check flagged mobile form completion slipping in California geo while desktop stayed flat—caught before daily spend blew past target.',
        },
        agent: {
            name: 'RevOps Diagnostics Agent',
            decision: 'Correlated drop with a third-party chat widget update overlapping the phone input on iOS viewports under 390px wide.',
        },
        bot: {
            name: 'QA & Alert Bot',
            action: 'Captured viewport screenshot evidence, throttled mobile non-brand bid cap by 15% temporarily, and opened a high-priority Jira bug with exact CSS selector.',
        },
    },
];

export default function FleetRelayVisualizer() {
    const [relayIdx, setRelayIdx] = useState(0);
    const [stage, setStage] = useState(2); // 0=Scout, 1=Agent, 2=Bot
    const [animating, setAnimating] = useState(false);

    const relay = RELAYS[relayIdx];

    useEffect(() => {
        if (!animating) return;
        setStage(0);
        const t1 = setTimeout(() => setStage(1), 750);
        const t2 = setTimeout(() => {
            setStage(2);
            setAnimating(false);
        }, 1500);
        return () => {
            clearTimeout(t1);
            clearTimeout(t2);
        };
    }, [animating, relayIdx]);

    const manualHours = relay.manualDays * 24;
    const speedFactor = Math.round((manualHours * 60) / relay.relayMins);

    return (
        <div className="not-prose my-10 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/90 shadow-xl overflow-hidden">
            <div className="px-5 py-3.5 bg-slate-100 dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 animate-pulse" />
                    <span className="text-xs font-mono font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300">
                        Interactive Pipeline · The Scout → Agent → Bot Relay
                    </span>
                </div>
                <button
                    type="button"
                    onClick={() => setAnimating(true)}
                    className="px-3 py-1.5 rounded-lg text-xs font-bold bg-cyan-500 text-slate-950 hover:bg-cyan-400 cursor-pointer transition-colors"
                >
                    {animating ? 'Relaying Signal...' : '⚡ Trigger Signal'}
                </button>
            </div>

            <div className="p-5 sm:p-6 space-y-6">
                {/* Trigger Buttons */}
                <div className="flex flex-wrap gap-2">
                    {RELAYS.map((r, idx) => (
                        <button
                            key={r.id}
                            type="button"
                            onClick={() => {
                                setRelayIdx(idx);
                                setAnimating(true);
                            }}
                            className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all cursor-pointer ${
                                idx === relayIdx
                                    ? 'bg-slate-900 dark:bg-white text-white dark:text-slate-950 border-slate-900 dark:border-white'
                                    : 'bg-white dark:bg-slate-950 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-800 hover:border-slate-400'
                            }`}
                        >
                            {r.title}
                        </button>
                    ))}
                </div>

                {/* SVG Animated Signal Relay Graphic */}
                <div className="rounded-xl bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-4">
                    <svg viewBox="0 0 720 120" className="w-full h-auto" role="img" aria-label="Scout to Agent to Bot Relay Diagram">
                        {/* Connecting lines */}
                        <line x1="165" y1="60" x2="295" y2="60" stroke={stage >= 1 ? '#06b6d4' : '#334155'} strokeWidth="3" strokeDasharray={stage >= 1 ? '0' : '6 6'} />
                        <line x1="425" y1="60" x2="555" y2="60" stroke={stage >= 2 ? '#10b981' : '#334155'} strokeWidth="3" strokeDasharray={stage >= 2 ? '0' : '6 6'} />

                        {/* Node 1: SCOUT */}
                        <g onClick={() => setStage(0)} className="cursor-pointer">
                            <rect x="20" y="22" width="145" height="76" rx="14" fill={stage >= 0 ? '#06b6d4' : '#0f172a'} fillOpacity={stage === 0 ? '0.24' : '0.12'} stroke="#06b6d4" strokeWidth={stage === 0 ? '2.5' : '1.5'} />
                            <text x="92" y="50" textAnchor="middle" className="fill-cyan-600 dark:fill-cyan-300 text-[11px] font-mono font-bold">01 · SCOUT</text>
                            <text x="92" y="72" textAnchor="middle" className="fill-slate-600 dark:fill-slate-300 text-[10px]">Eyes &amp; Signal Detection</text>
                        </g>

                        {/* Node 2: AGENT */}
                        <g onClick={() => setStage(1)} className="cursor-pointer">
                            <rect x="295" y="22" width="130" height="76" rx="14" fill={stage >= 1 ? '#3b82f6' : '#0f172a'} fillOpacity={stage === 1 ? '0.26' : '0.12'} stroke={stage >= 1 ? '#3b82f6' : '#475569'} strokeWidth={stage === 1 ? '2.5' : '1.5'} />
                            <text x="360" y="50" textAnchor="middle" className="fill-blue-600 dark:fill-blue-300 text-[11px] font-mono font-bold">02 · AGENT</text>
                            <text x="360" y="72" textAnchor="middle" className="fill-slate-600 dark:fill-slate-300 text-[10px]">Context &amp; Planning</text>
                        </g>

                        {/* Node 3: BOT */}
                        <g onClick={() => setStage(2)} className="cursor-pointer">
                            <rect x="555" y="22" width="145" height="76" rx="14" fill={stage >= 2 ? '#10b981' : '#0f172a'} fillOpacity={stage === 2 ? '0.26' : '0.12'} stroke={stage >= 2 ? '#10b981' : '#475569'} strokeWidth={stage === 2 ? '2.5' : '1.5'} />
                            <text x="627" y="50" textAnchor="middle" className="fill-emerald-600 dark:fill-emerald-300 text-[11px] font-mono font-bold">03 · BOT</text>
                            <text x="627" y="72" textAnchor="middle" className="fill-slate-600 dark:fill-slate-300 text-[10px]">Fast Precision Action</text>
                        </g>
                    </svg>
                </div>

                {/* 3-Column Relay Output Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className={`p-4 rounded-xl border transition-all ${stage >= 0 ? 'bg-white dark:bg-slate-950 border-cyan-500/40' : 'opacity-40 border-slate-800'}`}>
                        <div className="text-[11px] font-mono font-bold text-cyan-600 dark:text-cyan-400 uppercase mb-1">
                            Scout · {relay.scout.name}
                        </div>
                        <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">{relay.scout.signal}</p>
                    </div>
                    <div className={`p-4 rounded-xl border transition-all ${stage >= 1 ? 'bg-white dark:bg-slate-950 border-blue-500/40' : 'opacity-40 border-slate-800'}`}>
                        <div className="text-[11px] font-mono font-bold text-blue-600 dark:text-blue-400 uppercase mb-1">
                            Agent · {relay.agent.name}
                        </div>
                        <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">{relay.agent.decision}</p>
                    </div>
                    <div className={`p-4 rounded-xl border transition-all ${stage >= 2 ? 'bg-white dark:bg-slate-950 border-emerald-500/40' : 'opacity-40 border-slate-800'}`}>
                        <div className="text-[11px] font-mono font-bold text-emerald-600 dark:text-emerald-400 uppercase mb-1">
                            Bot · {relay.bot.name}
                        </div>
                        <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">{relay.bot.action}</p>
                    </div>
                </div>

                {/* Response Latency Comparison Bar */}
                <div className="p-4 rounded-xl bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-2.5">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
                        <span className="font-bold text-slate-700 dark:text-slate-300">Time From Market Shift → Ready-to-Ship Response</span>
                        <span className="px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 font-bold tabular-nums">
                            ~{speedFactor.toLocaleString()}× Faster
                        </span>
                    </div>
                    <div className="space-y-2">
                        <div className="flex items-center gap-3 text-xs">
                            <span className="w-28 font-mono text-slate-500 shrink-0">Manual Cycle</span>
                            <div className="flex-1 h-4 bg-slate-100 dark:bg-slate-900 rounded-md overflow-hidden">
                                <div className="h-full bg-slate-400 dark:bg-slate-600 w-full rounded-md" />
                            </div>
                            <span className="w-20 text-right font-mono font-bold text-slate-600 dark:text-slate-400 tabular-nums">{relay.manualDays} days</span>
                        </div>
                        <div className="flex items-center gap-3 text-xs">
                            <span className="w-28 font-mono text-cyan-600 dark:text-cyan-400 shrink-0">Fleet Relay</span>
                            <div className="flex-1 h-4 bg-slate-100 dark:bg-slate-900 rounded-md overflow-hidden">
                                <div className="h-full bg-gradient-to-r from-cyan-500 to-emerald-400 w-[3%] min-w-[14px] rounded-md" />
                            </div>
                            <span className="w-20 text-right font-mono font-bold text-emerald-600 dark:text-emerald-400 tabular-nums">{relay.relayMins} mins</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
