import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

const ERAS = [
    {
        id: 'symbolic',
        years: '1956–1987',
        label: 'Symbolic AI',
        badge: 'ERA 01',
        color: 'amber',
        headline: 'Hard-Coding Human Logic',
        milestone: 'Dartmouth Workshop (1956) & Enterprise Expert Systems',
        humanRules: 92,
        machineLearning: 8,
        breakthrough: 'Formalized logic trees, theorem provers, and IF-THEN expert systems that encoded specialist heuristics by hand.',
        realWorld: 'Early medical diagnosis prototypes (MYCIN), chess heuristics, and rule-based industrial scheduling.',
        bottleneck: 'Brittle in messy real-world environments—every edge case required a new hand-written rule, triggering two AI Winters.',
    },
    {
        id: 'statistical',
        years: '1993–2011',
        label: 'Statistical ML',
        badge: 'ERA 02',
        color: 'emerald',
        headline: 'Extracting Patterns From Data',
        milestone: 'Deep Blue (1997), Search Ranking & IBM Watson (2011)',
        humanRules: 60,
        machineLearning: 40,
        breakthrough: 'Decision forests, SVMs, and Bayesian models learned statistical weights from labeled datasets instead of static rules.',
        realWorld: 'Spam filters, credit-card fraud detection, recommendation engines, and the first programmatic ad-bidding algorithms.',
        bottleneck: 'Still narrow and siloed—engineers had to hand-craft features for every single task and dataset.',
    },
    {
        id: 'deeplearning',
        years: '2012–2016',
        label: 'Deep Learning',
        badge: 'ERA 03',
        color: 'blue',
        headline: 'Neural Nets Learn Their Own Features',
        milestone: 'AlexNet / ImageNet (2012) & AlphaGo (2016)',
        humanRules: 28,
        machineLearning: 72,
        breakthrough: 'GPUs + internet-scale data let multi-layer neural networks learn visual and strategic representations directly from raw inputs.',
        realWorld: 'Computer vision, real-time voice transcription, feed ranking, and reinforcement learning surpassing human champions.',
        bottleneck: 'Recurrent networks struggled with long-range context in language and could not parallelize training at massive scale.',
    },
    {
        id: 'transformers',
        years: '2017–2022',
        label: 'Transformers',
        badge: 'ERA 04',
        color: 'violet',
        headline: 'Self-Attention & Scaling Laws',
        milestone: '"Attention Is All You Need" (2017) → GPT-3 & ChatGPT (2022)',
        humanRules: 12,
        machineLearning: 88,
        breakthrough: 'Self-attention processed entire sequences in parallel, unlocking predictable scaling laws where general capabilities emerged inside one model.',
        realWorld: 'One general-purpose foundation model could summarize, translate, code, and draft across every knowledge domain.',
        bottleneck: 'Single-pass token prediction acted like fast instinct—prone to hallucination, trapped inside a chat box with no live tools.',
    },
    {
        id: 'agentic',
        years: '2023–2026',
        label: 'Agentic AI',
        badge: 'ERA 05',
        color: 'cyan',
        headline: 'Reasoning, Tools & Autonomous Loops',
        milestone: 'Reasoning Models, Multimodality, MCP & Multi-Agent Swarms',
        humanRules: 5,
        machineLearning: 95,
        breakthrough: 'Test-time reasoning compute + standardized tool protocols (MCP) let models plan, query live systems, verify outputs, and execute end-to-end.',
        realWorld: 'Autonomous coding, closed-loop marketing intelligence, continuous market scouts, and multi-agent operational pipelines.',
        bottleneck: 'Intelligence is no longer the main bottleneck—context quality, verification, and governance architecture are.',
    },
];

const COLOR_MAP = {
    amber: {
        pill: 'bg-amber-500/15 text-amber-600 dark:text-amber-300 border-amber-500/30',
        activeBtn: 'bg-amber-500 text-slate-950 border-amber-400 shadow-amber-500/25',
        bar: 'from-amber-500 to-orange-500',
        dot: 'bg-amber-400',
    },
    emerald: {
        pill: 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/30',
        activeBtn: 'bg-emerald-500 text-slate-950 border-emerald-400 shadow-emerald-500/25',
        bar: 'from-emerald-500 to-teal-400',
        dot: 'bg-emerald-400',
    },
    blue: {
        pill: 'bg-blue-500/15 text-blue-700 dark:text-blue-300 border-blue-500/30',
        activeBtn: 'bg-blue-600 text-white border-blue-500 shadow-blue-500/25',
        bar: 'from-blue-600 to-indigo-500',
        dot: 'bg-blue-400',
    },
    violet: {
        pill: 'bg-violet-500/15 text-violet-700 dark:text-violet-300 border-violet-500/30',
        activeBtn: 'bg-violet-600 text-white border-violet-500 shadow-violet-500/25',
        bar: 'from-violet-600 to-fuchsia-500',
        dot: 'bg-violet-400',
    },
    cyan: {
        pill: 'bg-cyan-500/15 text-cyan-700 dark:text-cyan-300 border-cyan-500/30',
        activeBtn: 'bg-cyan-500 text-slate-950 border-cyan-400 shadow-cyan-500/25',
        bar: 'from-cyan-500 to-blue-500',
        dot: 'bg-cyan-400',
    },
};

export default function AITimelineExplorer() {
    const [activeIndex, setActiveIndex] = useState(4);
    const era = ERAS[activeIndex];
    const styles = COLOR_MAP[era.color];

    return (
        <div className="not-prose my-10 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/90 shadow-xl overflow-hidden">
            {/* Top Bar */}
            <div className="px-5 py-3.5 bg-slate-100 dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                    <span className={`w-2.5 h-2.5 rounded-full ${styles.dot} animate-pulse`} />
                    <span className="text-xs font-mono font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300">
                        Interactive Explorer · 70 Years of AI Evolution
                    </span>
                </div>
                <span className="text-xs font-mono text-slate-500 dark:text-slate-400">
                    Click an era to inspect paradigm &amp; bottlenecks
                </span>
            </div>

            {/* Timeline Scrubber */}
            <div className="px-5 pt-6 pb-4">
                <div className="relative">
                    {/* Connecting Track */}
                    <div className="hidden sm:block absolute top-5 left-6 right-6 h-0.5 bg-slate-200 dark:bg-slate-800" />
                    <div
                        className="hidden sm:block absolute top-5 left-6 h-0.5 bg-gradient-to-r from-amber-500 via-blue-500 to-cyan-400 transition-all duration-500"
                        style={{ width: `calc(${(activeIndex / (ERAS.length - 1)) * 100}% - 3rem)` }}
                    />

                    <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5 relative z-10">
                        {ERAS.map((item, idx) => {
                            const isActive = idx === activeIndex;
                            const itemStyles = COLOR_MAP[item.color];
                            return (
                                <button
                                    key={item.id}
                                    type="button"
                                    onClick={() => setActiveIndex(idx)}
                                    className={`text-left sm:text-center p-3 rounded-xl border transition-all cursor-pointer ${
                                        isActive
                                            ? `${itemStyles.activeBtn} shadow-lg scale-[1.02]`
                                            : 'bg-white dark:bg-slate-950/70 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:border-slate-400 dark:hover:border-slate-600'
                                    }`}
                                >
                                    <div className={`text-[10px] font-mono font-bold uppercase tracking-wider ${isActive ? 'opacity-90' : 'text-slate-400'}`}>
                                        {item.years}
                                    </div>
                                    <div className="text-xs sm:text-sm font-bold mt-0.5 leading-tight">
                                        {item.label}
                                    </div>
                                </button>
                            );
                        })}
                    </div>
                </div>
            </div>

            {/* Active Era Details */}
            <div className="px-5 pb-6">
                <AnimatePresence mode="wait">
                    <motion.div
                        key={era.id}
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        transition={{ duration: 0.2 }}
                        className="rounded-xl bg-white dark:bg-slate-950/80 border border-slate-200 dark:border-slate-800 p-5 sm:p-6 space-y-5"
                    >
                        <div className="flex flex-wrap items-start justify-between gap-3">
                            <div>
                                <div className="flex items-center gap-2 mb-1.5">
                                    <span className={`px-2.5 py-0.5 rounded-full text-[11px] font-mono font-bold border ${styles.pill}`}>
                                        {era.badge} · {era.years}
                                    </span>
                                </div>
                                <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white">
                                    {era.headline}
                                </h3>
                                <p className="text-xs sm:text-sm font-mono text-slate-500 dark:text-slate-400 mt-1">
                                    Key Milestone: {era.milestone}
                                </p>
                            </div>

                            <div className="flex gap-2">
                                <button
                                    type="button"
                                    disabled={activeIndex === 0}
                                    onClick={() => setActiveIndex((i) => Math.max(0, i - 1))}
                                    className="px-3 py-1.5 rounded-lg text-xs font-semibold border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 disabled:opacity-35 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer disabled:cursor-not-allowed"
                                >
                                    ← Prev
                                </button>
                                <button
                                    type="button"
                                    disabled={activeIndex === ERAS.length - 1}
                                    onClick={() => setActiveIndex((i) => Math.min(ERAS.length - 1, i + 1))}
                                    className="px-3 py-1.5 rounded-lg text-xs font-semibold border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 disabled:opacity-35 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer disabled:cursor-not-allowed"
                                >
                                    Next →
                                </button>
                            </div>
                        </div>

                        {/* Human-Coded vs Machine-Learned Meter */}
                        <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800">
                            <div className="flex justify-between text-xs font-mono mb-2">
                                <span className="text-slate-600 dark:text-slate-300 font-semibold">
                                    Hand-Written Rules &amp; Features: <span className="tabular-nums">{era.humanRules}%</span>
                                </span>
                                <span className="text-cyan-700 dark:text-cyan-400 font-semibold">
                                    Learned / Autonomous: <span className="tabular-nums">{era.machineLearning}%</span>
                                </span>
                            </div>
                            <div className="w-full h-3.5 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden flex">
                                <motion.div
                                    initial={{ width: 0 }}
                                    animate={{ width: `${era.humanRules}%` }}
                                    transition={{ duration: 0.45 }}
                                    className="h-full bg-slate-400 dark:bg-slate-600"
                                />
                                <motion.div
                                    initial={{ width: 0 }}
                                    animate={{ width: `${era.machineLearning}%` }}
                                    transition={{ duration: 0.45 }}
                                    className={`h-full bg-gradient-to-r ${styles.bar}`}
                                />
                            </div>
                        </div>

                        {/* 3-Column Breakdown */}
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-900/70 border border-slate-200/70 dark:border-slate-800">
                                <div className="text-[11px] font-mono font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400 mb-1.5">
                                    Core Breakthrough
                                </div>
                                <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                                    {era.breakthrough}
                                </p>
                            </div>
                            <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-900/70 border border-slate-200/70 dark:border-slate-800">
                                <div className="text-[11px] font-mono font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400 mb-1.5">
                                    Real-World Impact
                                </div>
                                <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                                    {era.realWorld}
                                </p>
                            </div>
                            <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-900/70 border border-slate-200/70 dark:border-slate-800">
                                <div className="text-[11px] font-mono font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400 mb-1.5">
                                    The Bottleneck
                                </div>
                                <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                                    {era.bottleneck}
                                </p>
                            </div>
                        </div>
                    </motion.div>
                </AnimatePresence>
            </div>
        </div>
    );
}
