import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

const STACK_LAYERS = [
    {
        id: 'guardrails',
        num: '04',
        title: 'Deterministic Guardrails & Evals',
        role: 'Precision, Safety & Regression Tests',
        accent: 'emerald',
        summary: 'Code-enforced JSON schemas, budget caps, compliance rules, and automated eval suites wrap the probabilistic model so outputs stay production-safe.',
        example: '{ "max_budget_shift": 0.15, "schema_valid": true, "eval_pass_rate": "98.4%" }',
    },
    {
        id: 'tools',
        num: '03',
        title: 'Tool & Protocol Layer (MCP / APIs)',
        role: 'Executable Action Plane',
        accent: 'cyan',
        summary: 'Turns language into live actions—querying CRM records, pulling GA4 attribution, inspecting repos, and calling internal services via Model Context Protocol.',
        example: 'mcp.call("crm.get_closed_won", { window: "90d", min_ltv: 15000 })',
    },
    {
        id: 'context',
        num: '02',
        title: 'Context & Memory Layer (RAG / First-Party Data)',
        role: 'Your Proprietary Truth',
        accent: 'blue',
        summary: 'Brand DNA, historical win/loss transcripts, margin tables, and structured docs injected dynamically. This is where real differentiation lives.',
        example: 'context_bundle: [brand_voice.md, q4_margin_rules.json, top_50_objections]',
    },
    {
        id: 'core',
        num: '01',
        title: 'Foundation Reasoning Core',
        role: 'Probabilistic Cognitive Engine',
        accent: 'violet',
        summary: 'Multimodal models with test-time reasoning compute that decompose ambiguous problems, evaluate hypotheses, and synthesize across messy inputs.',
        example: 'reasoning_effort: "high" -> 4 hypotheses evaluated -> 1 verified plan',
    },
];

const ACCENT_MAP = {
    emerald: 'border-emerald-500/40 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300',
    cyan: 'border-cyan-500/40 bg-cyan-500/10 text-cyan-700 dark:text-cyan-300',
    blue: 'border-blue-500/40 bg-blue-500/10 text-blue-700 dark:text-blue-300',
    violet: 'border-violet-500/40 bg-violet-500/10 text-violet-700 dark:text-violet-300',
};

export default function ModernAIStackLab() {
    const [activeLayer, setActiveLayer] = useState('context');
    const [promptSkill, setPromptSkill] = useState(55);
    const [contextQuality, setContextQuality] = useState(80);
    const [guardrailsOn, setGuardrailsOn] = useState(true);

    // Calculate simulated production reliability
    const rawScore = Math.round(promptSkill * 0.22 + contextQuality * 0.62 + (guardrailsOn ? 16 : 0));
    const reliability = Math.min(99, Math.max(12, rawScore));
    const hallucinationRisk = Math.max(1, Math.min(72, Math.round(68 - contextQuality * 0.52 - (guardrailsOn ? 15 : 0) - promptSkill * 0.05)));

    const currentLayer = STACK_LAYERS.find((l) => l.id === activeLayer) || STACK_LAYERS[0];

    const gaugeRadius = 54;
    const gaugeCircumference = 2 * Math.PI * gaugeRadius;
    const gaugeOffset = gaugeCircumference * (1 - reliability / 100);

    return (
        <div className="not-prose my-10 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/90 shadow-xl overflow-hidden">
            <div className="px-5 py-3.5 bg-slate-100 dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 animate-pulse" />
                    <span className="text-xs font-mono font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300">
                        Interactive Architecture Lab · Modern AI Stack &amp; Context Simulator
                    </span>
                </div>
                <span className="text-xs font-mono text-slate-500">Click layers · Drag sliders</span>
            </div>

            <div className="p-5 sm:p-6 grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Left: Clickable 4-Layer Architecture Stack */}
                <div className="space-y-3">
                    <div className="text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400 font-bold mb-1">
                        1. Inspect the 4-Layer Stack
                    </div>
                    <div className="space-y-2">
                        {STACK_LAYERS.map((layer) => {
                            const selected = layer.id === activeLayer;
                            return (
                                <button
                                    key={layer.id}
                                    type="button"
                                    onClick={() => setActiveLayer(layer.id)}
                                    className={`w-full text-left p-3.5 rounded-xl border transition-all cursor-pointer flex items-center justify-between gap-3 ${
                                        selected
                                            ? `${ACCENT_MAP[layer.accent]} shadow-md scale-[1.01]`
                                            : 'bg-white dark:bg-slate-950/70 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:border-slate-400 dark:hover:border-slate-600'
                                    }`}
                                >
                                    <div className="flex items-center gap-3">
                                        <span className="font-mono text-xs font-bold opacity-75">{layer.num}</span>
                                        <div>
                                            <div className="text-sm font-bold leading-tight">{layer.title}</div>
                                            <div className="text-[11px] opacity-80">{layer.role}</div>
                                        </div>
                                    </div>
                                    <span className="text-xs font-mono">{selected ? '●' : '○'}</span>
                                </button>
                            );
                        })}
                    </div>

                    <AnimatePresence mode="wait">
                        <motion.div
                            key={currentLayer.id}
                            initial={{ opacity: 0, y: 6 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -6 }}
                            transition={{ duration: 0.18 }}
                            className="p-4 rounded-xl bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800"
                        >
                            <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed mb-3">
                                {currentLayer.summary}
                            </p>
                            <div className="p-2.5 rounded-lg bg-slate-900 dark:bg-black/60 text-cyan-300 font-mono text-[11px] overflow-x-auto">
                                {currentLayer.example}
                            </div>
                        </motion.div>
                    </AnimatePresence>
                </div>

                {/* Right: Context vs. Prompt Simulator */}
                <div className="rounded-xl bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-5 flex flex-col justify-between gap-5">
                    <div>
                        <div className="text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400 font-bold mb-4">
                            2. Context vs. Prompt Reliability Simulator
                        </div>

                        <div className="space-y-4">
                            <div>
                                <div className="flex justify-between text-xs font-semibold mb-1.5">
                                    <span className="text-slate-700 dark:text-slate-300">Prompt Cleverness</span>
                                    <span className="font-mono text-violet-600 dark:text-violet-400 tabular-nums">{promptSkill}/100</span>
                                </div>
                                <input
                                    type="range"
                                    min="10"
                                    max="100"
                                    value={promptSkill}
                                    onChange={(e) => setPromptSkill(Number(e.target.value))}
                                    className="w-full h-2 bg-slate-200 dark:bg-slate-800 rounded-lg appearance-none cursor-pointer accent-violet-500"
                                />
                            </div>

                            <div>
                                <div className="flex justify-between text-xs font-semibold mb-1.5">
                                    <span className="text-slate-700 dark:text-slate-300">Structured First-Party Context</span>
                                    <span className="font-mono text-blue-600 dark:text-cyan-400 tabular-nums">{contextQuality}/100</span>
                                </div>
                                <input
                                    type="range"
                                    min="10"
                                    max="100"
                                    value={contextQuality}
                                    onChange={(e) => setContextQuality(Number(e.target.value))}
                                    className="w-full h-2 bg-slate-200 dark:bg-slate-800 rounded-lg appearance-none cursor-pointer accent-cyan-500"
                                />
                            </div>

                            <label className="flex items-center justify-between p-3 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 cursor-pointer">
                                <div>
                                    <div className="text-xs font-bold text-slate-800 dark:text-slate-200">Deterministic Guardrails &amp; Evals</div>
                                    <div className="text-[11px] text-slate-500">Schema checks, math code, verification loop</div>
                                </div>
                                <input
                                    type="checkbox"
                                    checked={guardrailsOn}
                                    onChange={(e) => setGuardrailsOn(e.target.checked)}
                                    className="w-4 h-4 accent-emerald-500 cursor-pointer"
                                />
                            </label>
                        </div>
                    </div>

                    {/* Live SVG Gauge + Risk Bars */}
                    <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row items-center gap-5">
                        <div className="relative w-32 h-32 shrink-0">
                            <svg viewBox="0 0 132 132" className="w-full h-full -rotate-90">
                                <circle cx="66" cy="66" r={gaugeRadius} fill="none" className="stroke-slate-200 dark:stroke-slate-800" strokeWidth="10" />
                                <circle
                                    cx="66"
                                    cy="66"
                                    r={gaugeRadius}
                                    fill="none"
                                    stroke={reliability >= 80 ? '#10b981' : reliability >= 55 ? '#3b82f6' : '#f59e0b'}
                                    strokeWidth="10"
                                    strokeLinecap="round"
                                    strokeDasharray={gaugeCircumference}
                                    strokeDashoffset={gaugeOffset}
                                    className="transition-all duration-300"
                                />
                            </svg>
                            <div className="absolute inset-0 flex flex-col items-center justify-center">
                                <span className="text-2xl font-extrabold font-mono text-slate-900 dark:text-white tabular-nums">
                                    {reliability}%
                                </span>
                                <span className="text-[10px] font-mono uppercase text-slate-500">Reliability</span>
                            </div>
                        </div>

                        <div className="flex-1 w-full space-y-3">
                            <div>
                                <div className="flex justify-between text-xs mb-1">
                                    <span className="text-slate-500 font-mono">Hallucination / Drift Risk</span>
                                    <span className={`font-mono font-bold tabular-nums ${hallucinationRisk > 30 ? 'text-rose-500' : 'text-emerald-500'}`}>
                                        {hallucinationRisk}%
                                    </span>
                                </div>
                                <div className="h-2 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
                                    <div
                                        className={`h-full transition-all duration-300 ${hallucinationRisk > 30 ? 'bg-rose-500' : 'bg-emerald-500'}`}
                                        style={{ width: `${hallucinationRisk}%` }}
                                    />
                                </div>
                            </div>
                            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                                {reliability >= 82
                                    ? 'Production-ready: strong context + deterministic rails let the reasoning engine shine.'
                                    : reliability >= 58
                                    ? 'Useful copilot, but still needs human review before touching live systems.'
                                    : 'Fragile setup: clever prompts alone cannot compensate for thin context or missing guardrails.'}
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
