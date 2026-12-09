import React, { useState } from 'react';

const DATA_POINTS = [
    { year: 1958, name: 'Perceptron', logFlops: 6, delegation: 4, note: 'Single-layer linear classifier on custom hardware.' },
    { year: 1986, name: 'Backprop Nets', logFlops: 10, delegation: 9, note: 'Multi-layer training proof-of-concept; limited by CPU compute.' },
    { year: 1997, name: 'Deep Blue', logFlops: 13.5, delegation: 18, note: 'Specialized chess search tree beats world champion.' },
    { year: 2012, name: 'AlexNet', logFlops: 17.7, delegation: 35, note: 'GPU deep learning breakthrough triggers modern AI boom.' },
    { year: 2016, name: 'AlphaGo', logFlops: 19.3, delegation: 48, note: 'Deep RL + tree search discovers non-human Go strategy.' },
    { year: 2017, name: 'Transformer', logFlops: 18.8, delegation: 56, note: 'Self-attention unlocks parallel language training.' },
    { year: 2020, name: 'GPT-3', logFlops: 23.5, delegation: 70, note: '175B parameters prove emergent few-shot generalization.' },
    { year: 2023, name: 'Frontier LLMs', logFlops: 25.3, delegation: 82, note: 'Multimodal models + early tool calling enter production.' },
    { year: 2026, name: 'Agentic Systems', logFlops: 26.8, delegation: 94, note: 'Test-time reasoning compute + MCP multi-agent execution.' },
];

export default function AIComputeChart() {
    const [metric, setMetric] = useState('compute'); // 'compute' | 'delegation'
    const [selectedIdx, setSelectedIdx] = useState(8);

    const width = 760;
    const height = 310;
    const padL = 62;
    const padR = 32;
    const padT = 28;
    const padB = 48;
    const chartW = width - padL - padR;
    const chartH = height - padT - padB;

    const minYear = 1955;
    const maxYear = 2028;

    const xPos = (year) => padL + ((year - minYear) / (maxYear - minYear)) * chartW;
    const yPos = (pt) => {
        if (metric === 'compute') {
            const minV = 4;
            const maxV = 28;
            return padT + chartH - ((pt.logFlops - minV) / (maxV - minV)) * chartH;
        }
        return padT + chartH - (pt.delegation / 100) * chartH;
    };

    const linePath = DATA_POINTS.map((pt, i) => `${i === 0 ? 'M' : 'L'} ${xPos(pt.year).toFixed(1)} ${yPos(pt).toFixed(1)}`).join(' ');
    const areaPath = `${linePath} L ${xPos(DATA_POINTS[DATA_POINTS.length - 1].year).toFixed(1)} ${(padT + chartH).toFixed(1)} L ${xPos(DATA_POINTS[0].year).toFixed(1)} ${(padT + chartH).toFixed(1)} Z`;

    const yTicks = metric === 'compute'
        ? [
              { val: 6, label: '10⁶' },
              { val: 12, label: '10¹²' },
              { val: 18, label: '10¹⁸' },
              { val: 24, label: '10²⁴' },
              { val: 28, label: '10²⁸' },
          ]
        : [
              { val: 0, label: '0%' },
              { val: 25, label: '25%' },
              { val: 50, label: '50%' },
              { val: 75, label: '75%' },
              { val: 100, label: '100%' },
          ];

    const tickY = (val) =>
        metric === 'compute'
            ? padT + chartH - ((val - 4) / (28 - 4)) * chartH
            : padT + chartH - (val / 100) * chartH;

    const activePt = DATA_POINTS[selectedIdx];

    return (
        <div className="not-prose my-10 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/90 shadow-xl overflow-hidden">
            <div className="px-5 py-4 bg-slate-100 dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
                <div>
                    <div className="text-[11px] font-mono font-bold uppercase tracking-wider text-blue-600 dark:text-cyan-400">
                        Interactive Scale Chart
                    </div>
                    <h4 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white">
                        {metric === 'compute'
                            ? 'Training Compute Explosion (Logarithmic FLOPs)'
                            : 'Shift From Human Rule-Writing to Autonomous Execution'}
                    </h4>
                </div>
                <div className="inline-flex rounded-xl bg-white dark:bg-slate-900 p-1 border border-slate-200 dark:border-slate-800">
                    <button
                        type="button"
                        onClick={() => setMetric('compute')}
                        className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                            metric === 'compute'
                                ? 'bg-blue-600 text-white shadow'
                                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                        }`}
                    >
                        Compute (Log FLOPs)
                    </button>
                    <button
                        type="button"
                        onClick={() => setMetric('delegation')}
                        className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                            metric === 'delegation'
                                ? 'bg-cyan-600 text-white shadow'
                                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                        }`}
                    >
                        Autonomy Index
                    </button>
                </div>
            </div>

            <div className="p-4 sm:p-6">
                <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-auto overflow-visible" role="img" aria-label="AI Compute and Autonomy Evolution Chart">
                    <defs>
                        <linearGradient id="aiCurveFill" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor={metric === 'compute' ? '#3b82f6' : '#06b6d4'} stopOpacity="0.32" />
                            <stop offset="100%" stopColor={metric === 'compute' ? '#3b82f6' : '#06b6d4'} stopOpacity="0.01" />
                        </linearGradient>
                        <linearGradient id="aiCurveStroke" x1="0" y1="0" x2="1" y2="0">
                            <stop offset="0%" stopColor="#f59e0b" />
                            <stop offset="55%" stopColor="#3b82f6" />
                            <stop offset="100%" stopColor="#22d3ee" />
                        </linearGradient>
                    </defs>

                    {/* AI Winter shaded bands */}
                    <rect
                        x={xPos(1974)}
                        y={padT}
                        width={xPos(1980) - xPos(1974)}
                        height={chartH}
                        fill="#f59e0b"
                        fillOpacity="0.08"
                    />
                    <text x={(xPos(1974) + xPos(1980)) / 2} y={padT + 14} textAnchor="middle" className="fill-amber-600 dark:fill-amber-400 text-[9px] font-mono">
                        Winter I
                    </text>
                    <rect
                        x={xPos(1987)}
                        y={padT}
                        width={xPos(1993) - xPos(1987)}
                        height={chartH}
                        fill="#f59e0b"
                        fillOpacity="0.08"
                    />
                    <text x={(xPos(1987) + xPos(1993)) / 2} y={padT + 14} textAnchor="middle" className="fill-amber-600 dark:fill-amber-400 text-[9px] font-mono">
                        Winter II
                    </text>

                    {/* Transformer inflection dashed line */}
                    <line
                        x1={xPos(2017)}
                        y1={padT}
                        x2={xPos(2017)}
                        y2={padT + chartH}
                        stroke="#8b5cf6"
                        strokeDasharray="4 4"
                        strokeOpacity="0.6"
                    />
                    <text x={xPos(2017) - 6} y={padT + 14} textAnchor="end" className="fill-violet-600 dark:fill-violet-400 text-[10px] font-mono font-bold">
                        2017 Transformer
                    </text>

                    {/* Horizontal grid & Y labels */}
                    {yTicks.map((t) => (
                        <g key={t.label}>
                            <line
                                x1={padL}
                                y1={tickY(t.val)}
                                x2={width - padR}
                                y2={tickY(t.val)}
                                className="stroke-slate-200 dark:stroke-slate-800"
                                strokeWidth="1"
                            />
                            <text
                                x={padL - 10}
                                y={tickY(t.val) + 4}
                                textAnchor="end"
                                className="fill-slate-500 dark:fill-slate-400 text-[11px] font-mono"
                            >
                                {t.label}
                            </text>
                        </g>
                    ))}

                    {/* X Axis Decade Labels */}
                    {[1960, 1970, 1980, 1990, 2000, 2010, 2020, 2026].map((yr) => (
                        <text
                            key={yr}
                            x={xPos(yr)}
                            y={height - 16}
                            textAnchor="middle"
                            className="fill-slate-500 dark:fill-slate-400 text-[11px] font-mono"
                        >
                            {yr}
                        </text>
                    ))}

                    {/* Area + Line */}
                    <path d={areaPath} fill="url(#aiCurveFill)" />
                    <path d={linePath} fill="none" stroke="url(#aiCurveStroke)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />

                    {/* Interactive Data Points */}
                    {DATA_POINTS.map((pt, idx) => {
                        const cx = xPos(pt.year);
                        const cy = yPos(pt);
                        const isSelected = idx === selectedIdx;
                        return (
                            <g
                                key={pt.name}
                                onClick={() => setSelectedIdx(idx)}
                                onMouseEnter={() => setSelectedIdx(idx)}
                                className="cursor-pointer"
                            >
                                {isSelected && (
                                    <circle cx={cx} cy={cy} r="13" fill="#22d3ee" fillOpacity="0.22" />
                                )}
                                <circle
                                    cx={cx}
                                    cy={cy}
                                    r={isSelected ? 6.5 : 4.5}
                                    className={isSelected ? 'fill-cyan-400 stroke-slate-950' : 'fill-blue-500 stroke-white dark:stroke-slate-900'}
                                    strokeWidth="2"
                                />
                            </g>
                        );
                    })}
                </svg>

                {/* Active Point Readout Bar */}
                <div className="mt-4 p-4 rounded-xl bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div>
                        <div className="flex items-center gap-2">
                            <span className="px-2 py-0.5 rounded bg-blue-500/15 text-blue-600 dark:text-cyan-400 font-mono text-xs font-bold">
                                {activePt.year}
                            </span>
                            <span className="font-bold text-slate-900 dark:text-white text-sm sm:text-base">
                                {activePt.name}
                            </span>
                        </div>
                        <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-1">
                            {activePt.note}
                        </p>
                    </div>
                    <div className="flex gap-4 shrink-0 border-t sm:border-t-0 sm:border-l border-slate-200 dark:border-slate-800 pt-2 sm:pt-0 sm:pl-4">
                        <div>
                            <div className="text-[10px] font-mono uppercase text-slate-400">Est. Compute</div>
                            <div className="text-sm font-mono font-bold text-blue-600 dark:text-blue-400 tabular-nums">
                                ~10^{activePt.logFlops} FLOPs
                            </div>
                        </div>
                        <div>
                            <div className="text-[10px] font-mono uppercase text-slate-400">Autonomy</div>
                            <div className="text-sm font-mono font-bold text-cyan-600 dark:text-cyan-400 tabular-nums">
                                {activePt.delegation}/100
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
