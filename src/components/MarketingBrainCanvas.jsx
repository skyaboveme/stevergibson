import React, { useEffect, useRef, useState } from 'react';

const MODES = [
    {
        id: 'scouts',
        label: 'Scouts',
        freq: 0.028,
        amp: 13,
        speed: 0.028,
        metric: '4 ACTIVE',
        status: 'Patrolling competitors, SERPs & funnel drift',
    },
    {
        id: 'agents',
        label: 'Agents',
        freq: 0.042,
        amp: 16,
        speed: 0.04,
        metric: 'LOOP VERIFIED',
        status: 'Observe → Plan → Act → Verify with guardrails',
    },
    {
        id: 'crm',
        label: 'CRM Loop',
        freq: 0.021,
        amp: 11,
        speed: 0.022,
        metric: '-16% CPA MoM',
        status: 'Streaming signed-outcome signals to paid search',
    },
    {
        id: 'geo',
        label: 'GEO / MCP',
        freq: 0.035,
        amp: 14,
        speed: 0.032,
        metric: '33 INDEXED',
        status: 'Serving structured llms.txt & JSON-LD to buyer agents',
    },
];

export default function MarketingBrainCanvas() {
    const canvasRef = useRef(null);
    const [modeIdx, setModeIdx] = useState(0);
    const mode = MODES[modeIdx];

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        let rafId = null;
        let t = 0;

        const prefersReduced =
            typeof window !== 'undefined' &&
            window.matchMedia &&
            window.matchMedia('(prefers-reduced-motion: reduce)').matches;

        const draw = () => {
            const w = canvas.width;
            const h = canvas.height;
            ctx.clearRect(0, 0, w, h);

            // Subtle reference crosshair lines
            ctx.strokeStyle = 'rgba(156, 163, 175, 0.14)';
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(0, h / 2);
            ctx.lineTo(w, h / 2);
            ctx.stroke();

            // Vertical tick marks
            for (let x = 40; x < w; x += 60) {
                ctx.beginPath();
                ctx.moveTo(x, h / 2 - 4);
                ctx.lineTo(x, h / 2 + 4);
                ctx.stroke();
            }

            // Secondary Technical Sage harmonic wave
            ctx.strokeStyle = 'rgba(52, 211, 153, 0.48)';
            ctx.lineWidth = 1.5;
            ctx.beginPath();
            for (let x = 0; x <= w; x += 3) {
                const env = Math.sin((x / w) * Math.PI);
                const y = h / 2 + Math.sin(x * (mode.freq * 0.85) - t * 1.15) * (mode.amp * 0.72) * env;
                if (x === 0) ctx.moveTo(x, y);
                else ctx.lineTo(x, y);
            }
            ctx.stroke();

            // Primary Signal Amber waveform
            ctx.strokeStyle = '#E89B2D';
            ctx.lineWidth = 2.2;
            ctx.beginPath();
            for (let x = 0; x <= w; x += 2) {
                const env = Math.sin((x / w) * Math.PI);
                const y =
                    h / 2 +
                    (Math.sin(x * mode.freq + t * 1.8) * mode.amp +
                        Math.sin(x * mode.freq * 2.4 - t * 2.6) * (mode.amp * 0.28)) *
                        env;
                if (x === 0) ctx.moveTo(x, y);
                else ctx.lineTo(x, y);
            }
            ctx.stroke();

            // Traveling live telemetry node
            const dotX = ((t * 62) % (w - 28)) + 14;
            const envDot = Math.sin((dotX / w) * Math.PI);
            const dotY =
                h / 2 +
                (Math.sin(dotX * mode.freq + t * 1.8) * mode.amp +
                    Math.sin(dotX * mode.freq * 2.4 - t * 2.6) * (mode.amp * 0.28)) *
                    envDot;

            ctx.fillStyle = 'rgba(232, 155, 45, 0.24)';
            ctx.beginPath();
            ctx.arc(dotX, dotY, 8, 0, Math.PI * 2);
            ctx.fill();

            ctx.fillStyle = '#E89B2D';
            ctx.beginPath();
            ctx.arc(dotX, dotY, 3.5, 0, Math.PI * 2);
            ctx.fill();

            if (!prefersReduced) {
                t += mode.speed;
                rafId = requestAnimationFrame(draw);
            }
        };

        draw();
        return () => {
            if (rafId) cancelAnimationFrame(rafId);
        };
    }, [mode]);

    return (
        <div className="atelier-card rounded-xl p-4 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-[#9CA3AF]">
                    <span className="w-2 h-2 rounded-full bg-[#34D399]" />
                    <span>LIVE_MARKETING_BRAIN.OSC</span>
                </div>
                <div className="flex flex-wrap gap-1">
                    {MODES.map((m, idx) => (
                        <button
                            key={m.id}
                            type="button"
                            onClick={() => setModeIdx(idx)}
                            className={`px-2 py-0.5 rounded text-[11px] font-mono transition-colors cursor-pointer ${
                                idx === modeIdx
                                    ? 'bg-[#E89B2D] text-[#0B0C0E] font-bold'
                                    : 'bg-[#0D0F13] text-[#9CA3AF] border border-[#23262F] hover:text-[#F2F0EA]'
                            }`}
                        >
                            {m.label}
                        </button>
                    ))}
                </div>
            </div>

            <canvas
                ref={canvasRef}
                width={560}
                height={72}
                className="w-full h-[72px] rounded-lg bg-[#0B0C0E] border border-[#1E2026]"
                aria-label="Live AI Marketing System Telemetry Waveform"
            />

            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="text-[#9CA3AF]">{mode.status}</span>
                <span className="font-mono font-bold text-[#E89B2D]">{mode.metric}</span>
            </div>
        </div>
    );
}
