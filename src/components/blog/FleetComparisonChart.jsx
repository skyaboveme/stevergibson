import React, { useState } from 'react';

const AXES = ['Polling Freq', 'Speed', 'Cost Efficiency', 'Reasoning Depth', 'Orchestration'];

const CLASSES = {
    scout: {
        name: 'Scouts',
        color: '#06b6d4',
        tagline: 'Continuous watchers that filter noise into crisp alerts',
        scores: [95, 82, 88, 60, 35],
    },
    bot: {
        name: 'Bots',
        color: '#10b981',
        tagline: 'High-speed specialists executing narrow repeatable tasks',
        scores: [90, 98, 96, 28, 25],
    },
    agent: {
        name: 'Agents',
        color: '#8b5cf6',
        tagline: 'Multi-step reasoning coordinators across tools & context',
        scores: [40, 48, 45, 96, 95],
    },
};

const SCOUT_TEMPLATES = {
    competitor: {
        label: 'Competitor Pricing & Ads',
        target: 'Top 5 competitor /pricing pages + Meta/Google Ad Libraries',
        threshold: 'Price change ≥ 5%, new plan tier, or new competitor headline theme',
        output: '5-bullet Monday brief + diff links (silent if unchanged)',
    },
    geo: {
        label: 'AI Search & Brand Citations',
        target: '25 buyer-stage queries across ChatGPT, Perplexity & Google AI Overviews',
        threshold: 'Brand citation share drops > 10% or inaccurate product spec detected',
        output: 'Citation scorecard + exact missing structured facts to publish',
    },
    funnel: {
        label: 'Paid Media & CRM Anomaly',
        target: 'Google Ads spend + GA4 conversion rate + CRM qualified lead logs',
        threshold: 'CPQL drifts > 18% above 14-day rolling baseline for 4+ hours',
        output: 'Root-cause alert split by device, geo, and landing page',
    },
    voc: {
        label: 'Voice-of-Customer Objections',
        target: 'Weekly sales call transcripts, live chat logs, and G2/Google reviews',
        threshold: 'New objection mentioned 3+ times within a 7-day rolling window',
        output: 'Top 3 verbatim customer quotes + suggested landing-page FAQ counter',
    },
};

export default function FleetComparisonChart() {
    const [focusClass, setFocusClass] = useState('all'); // 'all' | 'scout' | 'bot' | 'agent'
    const [scoutKey, setScoutKey] = useState('competitor');
    const [cadence, setCadence] = useState('Daily at 7:00 AM');

    const cx = 165;
    const cy = 155;
    const maxR = 104;

    const polarPoint = (axisIdx, value) => {
        const angle = (Math.PI * 2 * axisIdx) / AXES.length - Math.PI / 2;
        const r = (value / 100) * maxR;
        return [cx + r * Math.cos(angle), cy + r * Math.sin(angle)];
    };

    const polygonPoints = (scores) => scores.map((v, i) => polarPoint(i, v).map((n) => n.toFixed(1)).join(',')).join(' ');
    const template = SCOUT_TEMPLATES[scoutKey];

    return (
        <div className="not-prose my-10 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/90 shadow-xl overflow-hidden">
            <div className="px-5 py-3.5 bg-slate-100 dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-2">
                <div className="text-xs font-mono font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300">
                    Interactive Radar Chart &amp; First-Scout Blueprint Builder
                </div>
                <div className="flex gap-1.5">
                    {['all', 'scout', 'bot', 'agent'].map((k) => (
                        <button
                            key={k}
                            type="button"
                            onClick={() => setFocusClass(k)}
                            className={`px-2.5 py-1 rounded-lg text-[11px] font-mono font-bold uppercase cursor-pointer transition-all ${
                                focusClass === k
                                    ? 'bg-blue-600 text-white'
                                    : 'bg-white dark:bg-slate-900 text-slate-500 border border-slate-200 dark:border-slate-800'
                            }`}
                        >
                            {k}
                        </button>
                    ))}
                </div>
            </div>

            <div className="p-5 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                {/* Left: 5-Axis SVG Radar Chart */}
                <div className="lg:col-span-6 flex flex-col items-center rounded-xl bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-4">
                    <svg viewBox="0 0 330 305" className="w-full max-w-[320px] h-auto" role="img" aria-label="Scouts vs Bots vs Agents Capability Radar Chart">
                        {/* Grid polygons */}
                        {[25, 50, 75, 100].map((ring) => (
                            <polygon
                                key={ring}
                                points={AXES.map((_, i) => polarPoint(i, ring).map((n) => n.toFixed(1)).join(',')).join(' ')}
                                fill="none"
                                className="stroke-slate-200 dark:stroke-slate-800"
                                strokeWidth="1"
                            />
                        ))}

                        {/* Axis spokes & labels */}
                        {AXES.map((label, i) => {
                            const [x2, y2] = polarPoint(i, 100);
                            const [lx, ly] = polarPoint(i, 124);
                            return (
                                <g key={label}>
                                    <line x1={cx} y1={cy} x2={x2} y2={y2} className="stroke-slate-200 dark:stroke-slate-800" strokeWidth="1" />
                                    <text x={lx} y={ly + 3} textAnchor="middle" className="fill-slate-600 dark:fill-slate-400 text-[10px] font-mono font-bold">
                                        {label}
                                    </text>
                                </g>
                            );
                        })}

                        {/* Series polygons */}
                        {Object.entries(CLASSES).map(([key, cls]) => {
                            const dimmed = focusClass !== 'all' && focusClass !== key;
                            return (
                                <g key={key} style={{ opacity: dimmed ? 0.14 : 1, transition: 'opacity 250ms ease' }}>
                                    <polygon
                                        points={polygonPoints(cls.scores)}
                                        fill={cls.color}
                                        fillOpacity="0.18"
                                        stroke={cls.color}
                                        strokeWidth="2.5"
                                    />
                                    {cls.scores.map((val, i) => {
                                        const [px, py] = polarPoint(i, val);
                                        return <circle key={i} cx={px} cy={py} r="3.5" fill={cls.color} />;
                                    })}
                                </g>
                            );
                        })}
                    </svg>

                    {/* Legend */}
                    <div className="flex flex-wrap justify-center gap-4 text-xs font-mono mt-1">
                        {Object.entries(CLASSES).map(([key, cls]) => (
                            <button
                                key={key}
                                type="button"
                                onClick={() => setFocusClass(focusClass === key ? 'all' : key)}
                                className="flex items-center gap-1.5 cursor-pointer text-slate-600 dark:text-slate-300"
                            >
                                <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: cls.color }} />
                                <span className="font-bold">{cls.name}</span>
                            </button>
                        ))}
                    </div>
                </div>

                {/* Right: Build Your First Scout Configurator */}
                <div className="lg:col-span-6 rounded-xl bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-5 space-y-4">
                    <div>
                        <div className="text-[11px] font-mono font-bold uppercase tracking-wider text-cyan-600 dark:text-cyan-400">
                            Interactive Blueprint
                        </div>
                        <h4 className="text-base font-bold text-slate-900 dark:text-white mt-0.5">
                            Configure Your First Always-On Scout
                        </h4>
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                        {Object.entries(SCOUT_TEMPLATES).map(([k, tpl]) => (
                            <button
                                key={k}
                                type="button"
                                onClick={() => setScoutKey(k)}
                                className={`p-2.5 rounded-lg text-left text-xs font-semibold border transition-all cursor-pointer ${
                                    scoutKey === k
                                        ? 'bg-cyan-500/15 border-cyan-500 text-cyan-700 dark:text-cyan-300'
                                        : 'bg-slate-50 dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400'
                                }`}
                            >
                                {tpl.label}
                            </button>
                        ))}
                    </div>

                    <div>
                        <label className="block text-[11px] font-mono uppercase text-slate-500 mb-1.5">Polling Cadence</label>
                        <div className="flex flex-wrap gap-1.5">
                            {['Hourly', 'Daily at 7:00 AM', 'Weekly Mondays'].map((c) => (
                                <button
                                    key={c}
                                    type="button"
                                    onClick={() => setCadence(c)}
                                    className={`px-2.5 py-1 rounded-md text-xs font-mono border cursor-pointer ${
                                        cadence === c
                                            ? 'bg-slate-900 dark:bg-white text-white dark:text-slate-950 border-slate-900 dark:border-white'
                                            : 'bg-slate-50 dark:bg-slate-900 text-slate-600 dark:text-slate-400 border-slate-200 dark:border-slate-800'
                                    }`}
                                >
                                    {c}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="p-3.5 rounded-xl bg-slate-900 dark:bg-black/60 text-slate-200 font-mono text-xs space-y-2 border border-slate-800">
                        <div className="text-cyan-400 font-bold"># SCOUT_SPEC :: {template.label.toUpperCase()}</div>
                        <div><span className="text-slate-400">schedule:</span> {cadence}</div>
                        <div><span className="text-slate-400">watch:</span> {template.target}</div>
                        <div><span className="text-slate-400">trigger_if:</span> {template.threshold}</div>
                        <div><span className="text-slate-400">deliver:</span> {template.output}</div>
                    </div>
                </div>
            </div>
        </div>
    );
}
