import React, { useState } from 'react';

const MATURITY_LEVELS = [
    { id: 0, label: 'Chat Only', multiplier: 1.3, overheadCut: 10 },
    { id: 1, label: 'Copilots', multiplier: 2.2, overheadCut: 25 },
    { id: 2, label: 'Scouts + Bots + Agents', multiplier: 5.5, overheadCut: 58 },
    { id: 3, label: 'Ambient Intelligence', multiplier: 10.0, overheadCut: 80 },
];

const YEARS = [2020, 2022, 2024, 2026, 2028, 2030];

export default function FutureLeverageChart() {
    const [teamSize, setTeamSize] = useState(10);
    const [maturityIdx, setMaturityIdx] = useState(2);

    const maturity = MATURITY_LEVELS[maturityIdx];
    const effectiveHeadcount = Math.round(teamSize * maturity.multiplier);

    // Chart geometry
    const w = 720;
    const h = 285;
    const padL = 56;
    const padR = 26;
    const padT = 26;
    const padB = 42;
    const cw = w - padL - padR;
    const ch = h - padT - padB;

    const linearSeries = YEARS.map((yr, i) => ({ yr, val: teamSize * (1 + i * 0.14) }));
    const agentSeries = YEARS.map((yr, i) => {
        const curveFactor = [1.0, 1.15, 1.6, 2.8, 5.2, 8.5][i];
        const scaled = teamSize * (1 + (curveFactor - 1) * (maturity.multiplier / 5.5));
        return { yr, val: scaled };
    });

    const maxVal = Math.max(120, Math.ceil(Math.max(...agentSeries.map((d) => d.val)) / 20) * 20);
    const xPos = (idx) => padL + (idx / (YEARS.length - 1)) * cw;
    const yPos = (val) => padT + ch - (val / maxVal) * ch;

    const pathFor = (series) => series.map((pt, i) => `${i === 0 ? 'M' : 'L'} ${xPos(i).toFixed(1)} ${yPos(pt.val).toFixed(1)}`).join(' ');
    const areaFor = (series) => `${pathFor(series)} L ${xPos(series.length - 1).toFixed(1)} ${(padT + ch).toFixed(1)} L ${xPos(0).toFixed(1)} ${(padT + ch).toFixed(1)} Z`;

    return (
        <div className="not-prose my-10 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/90 shadow-xl overflow-hidden">
            <div className="px-5 py-3.5 bg-slate-100 dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-2">
                <div>
                    <div className="text-[11px] font-mono font-bold uppercase tracking-wider text-violet-600 dark:text-violet-400">
                        Interactive Leverage Projection (2020–2030)
                    </div>
                    <h4 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white">
                        The 10-Person Enterprise: Traditional Scaling vs. Agent-Leveraged Output
                    </h4>
                </div>
                <span className="text-xs font-mono text-slate-500">Adjust team size &amp; AI maturity</span>
            </div>

            <div className="p-5 sm:p-6 space-y-5">
                {/* Controls */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="p-4 rounded-xl bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
                        <div className="flex justify-between text-xs font-semibold mb-2">
                            <span className="text-slate-700 dark:text-slate-300">Core Human Team Size</span>
                            <span className="font-mono text-blue-600 dark:text-cyan-400 tabular-nums">{teamSize} senior operators</span>
                        </div>
                        <input
                            type="range"
                            min="3"
                            max="25"
                            value={teamSize}
                            onChange={(e) => setTeamSize(Number(e.target.value))}
                            className="w-full h-2 bg-slate-200 dark:bg-slate-800 rounded-lg appearance-none cursor-pointer accent-cyan-500"
                        />
                    </div>

                    <div className="p-4 rounded-xl bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
                        <div className="text-xs font-semibold text-slate-700 dark:text-slate-300 mb-2">AI Operating Maturity</div>
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
                            {MATURITY_LEVELS.map((m, idx) => (
                                <button
                                    key={m.id}
                                    type="button"
                                    onClick={() => setMaturityIdx(idx)}
                                    className={`px-2 py-1.5 rounded-lg text-[11px] font-bold border transition-all cursor-pointer ${
                                        maturityIdx === idx
                                            ? 'bg-violet-600 text-white border-violet-500'
                                            : 'bg-slate-50 dark:bg-slate-900 text-slate-600 dark:text-slate-400 border-slate-200 dark:border-slate-800'
                                    }`}
                                >
                                    {m.label}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>

                {/* SVG Dual-Curve Chart */}
                <div className="p-4 rounded-xl bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
                    <svg viewBox={`0 0 ${w} ${h}`} className="w-full h-auto" role="img" aria-label="Traditional Headcount vs Agent Leveraged Output Chart">
                        <defs>
                            <linearGradient id="agentFill" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="0%" stopColor="#8b5cf6" stopOpacity="0.30" />
                                <stop offset="100%" stopColor="#06b6d4" stopOpacity="0.02" />
                            </linearGradient>
                            <linearGradient id="agentStroke" x1="0" y1="0" x2="1" y2="0">
                                <stop offset="0%" stopColor="#3b82f6" />
                                <stop offset="50%" stopColor="#8b5cf6" />
                                <stop offset="100%" stopColor="#22d3ee" />
                            </linearGradient>
                        </defs>

                        {/* Grid lines */}
                        {[0, 0.25, 0.5, 0.75, 1].map((frac) => {
                            const val = Math.round(maxVal * frac);
                            const y = yPos(val);
                            return (
                                <g key={frac}>
                                    <line x1={padL} y1={y} x2={w - padR} y2={y} className="stroke-slate-200 dark:stroke-slate-800" strokeWidth="1" />
                                    <text x={padL - 8} y={y + 4} textAnchor="end" className="fill-slate-400 text-[10px] font-mono">
                                        {val}x
                                    </text>
                                </g>
                            );
                        })}

                        {/* Today 2026 Marker */}
                        <line x1={xPos(3)} y1={padT} x2={xPos(3)} y2={padT + ch} stroke="#06b6d4" strokeDasharray="4 4" strokeOpacity="0.65" />
                        <text x={xPos(3)} y={padT - 8} textAnchor="middle" className="fill-cyan-600 dark:fill-cyan-400 text-[10px] font-mono font-bold">
                            Today (2026)
                        </text>

                        {/* Areas & Curves */}
                        <path d={areaFor(agentSeries)} fill="url(#agentFill)" />
                        <path d={pathFor(linearSeries)} fill="none" stroke="#64748b" strokeWidth="2.5" strokeDasharray="6 4" />
                        <path d={pathFor(agentSeries)} fill="none" stroke="url(#agentStroke)" strokeWidth="3.5" strokeLinecap="round" />

                        {/* Points & X Labels */}
                        {YEARS.map((yr, i) => (
                            <g key={yr}>
                                <circle cx={xPos(i)} cy={yPos(agentSeries[i].val)} r="4.5" fill="#22d3ee" className="stroke-slate-950" strokeWidth="1.5" />
                                <circle cx={xPos(i)} cy={yPos(linearSeries[i].val)} r="3.5" fill="#64748b" />
                                <text x={xPos(i)} y={h - 14} textAnchor="middle" className="fill-slate-500 dark:fill-slate-400 text-[11px] font-mono">
                                    {yr}
                                </text>
                            </g>
                        ))}
                    </svg>

                    {/* Live KPI Summary */}
                    <div className="mt-4 pt-4 border-t border-slate-200 dark:border-slate-800 grid grid-cols-1 sm:grid-cols-3 gap-3 text-center">
                        <div className="p-3 rounded-lg bg-slate-50 dark:bg-slate-900">
                            <div className="text-[10px] font-mono uppercase text-slate-500">Effective Output Equivalent</div>
                            <div className="text-xl font-extrabold font-mono text-cyan-600 dark:text-cyan-400 tabular-nums mt-0.5">
                                ~{effectiveHeadcount} FTEs
                            </div>
                        </div>
                        <div className="p-3 rounded-lg bg-slate-50 dark:bg-slate-900">
                            <div className="text-[10px] font-mono uppercase text-slate-500">Leverage Multiplier</div>
                            <div className="text-xl font-extrabold font-mono text-violet-600 dark:text-violet-400 tabular-nums mt-0.5">
                                {maturity.multiplier.toFixed(1)}×
                            </div>
                        </div>
                        <div className="p-3 rounded-lg bg-slate-50 dark:bg-slate-900">
                            <div className="text-[10px] font-mono uppercase text-slate-500">Coordination Drag Cut</div>
                            <div className="text-xl font-extrabold font-mono text-emerald-600 dark:text-emerald-400 tabular-nums mt-0.5">
                                -{maturity.overheadCut}%
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
