import React, { useState } from 'react';

const PLATFORMS = [
    {
        id: 'anthropic',
        name: 'Anthropic (Claude Duet)',
        tagline: 'Proactive Work Rhythm & Builder’s Workbench',
        primarySurface: 'Claude Duet, Claude Cowork, Claude Code, Artifacts & MCP',
        captureBet:
            'Own both sides of serious work: Claude Code and Cowork for deep technical and local-sandbox execution, and Claude Duet to flip the interface from pull to push—scanning your inbox and calendar and messaging you first with briefs and pre-staged drafts.',
        lockInAnchor: 'Proactive daily workflow rhythm (Duet), engineering gravity (Code), and the Model Context Protocol (MCP) connector layer.',
        blindSpot:
            'Smaller native hardware and consumer social footprint than Google or Meta—relying on trust, craft, and daily workflow utility.',
        scores: { consumerHabit: 74, workflowDepth: 96, openness: 82 },
    },
    {
        id: 'google',
        name: 'Google (Minis & Gemini)',
        tagline: 'Specialist Workspace Agents & Ambient Ubiquity',
        primarySurface: 'Google Minis, Gemini Agent, Workspace (@agents email), Chrome, Android & Antigravity',
        captureBet:
            'Turn agents into first-class Workspace coworkers. Team Minis get their own @agents email address, Drive, calendar, and cloud computer—and Google even lets admins plug Claude or OpenAI models underneath, proving the Workspace interface is the real prize.',
        lockInAnchor: 'Zero-friction Workspace identity, multi-model agent hosting, and ambient distribution across Search, Chrome, and Android.',
        blindSpot:
            'Balancing legacy ad-driven search economics against zero-click agentic answers while keeping enterprise rollouts cohesive.',
        scores: { consumerHabit: 92, workflowDepth: 91, openness: 74 },
    },
    {
        id: 'xai-cursor',
        name: 'Grokbot & Cursor',
        tagline: 'Always-On Cloud Bots & Agent-First Dev Interfaces',
        primarySurface: 'Grokbot (Cloud Computer Bots, Routines, Apple Watch & Tesla) + Cursor 3 Agents Window',
        captureBet:
            'Abstract the model away completely. Grokbot intentionally hides the model picker so you hire durable named Bots running 24/7 routines on a cloud computer, while Cursor 3 pushes the code editor into the background behind a parallel Agents Window.',
        lockInAnchor: 'Always-on cloud environments, shared token/usage pools, persistent bot identities, and multi-agent code orchestration.',
        blindSpot:
            'Opaque routing and fast-burning token pools mean power builders constantly watch credit ceilings and governance boundaries.',
        scores: { consumerHabit: 78, workflowDepth: 93, openness: 48 },
    },
    {
        id: 'openai',
        name: 'OpenAI (ChatGPT Dots)',
        tagline: 'The Consumer Super-App & Proactive Personal Agents',
        primarySurface: 'ChatGPT Dots (Web, iOS, Apple Watch), Canvas, Operator & Codex',
        captureBet:
            'Turn the world’s largest consumer AI habit into always-on personal agents. With Dots working across 4,000+ integrations, iMessage/RCS, and even the Apple Watch, OpenAI wants to be the default front door for both personal life and work.',
        lockInAnchor: 'Cross-session personal memory, consumer brand default, 4,000+ app connectors, and always-on Dots routines.',
        blindSpot:
            'Doesn’t own the underlying desktop/mobile OS or enterprise office suite—forcing aggressive pushes into wearables, messaging, and desktop surfaces.',
        scores: { consumerHabit: 96, workflowDepth: 84, openness: 44 },
    },
    {
        id: 'meta',
        name: 'Meta (Muse & Glasses)',
        tagline: 'The Social Graph & Hands-Free Wearable Edge',
        primarySurface: 'Meta Muse (iOS, Android, Windows, Web), WhatsApp, Instagram & Smart Glasses',
        captureBet:
            'Capture everyday consumer attention where people already talk and move—deploying Muse as a long-running personal agent across messaging apps, desktop, and hands-free smart glasses.',
        lockInAnchor: 'Messaging networks, ambient voice/vision capture on smart glasses, and zero-friction consumer reach.',
        blindSpot:
            'Thin foothold in deep B2B software engineering or regulated enterprise operations—and early friction with retailers blocking agent access.',
        scores: { consumerHabit: 89, workflowDepth: 42, openness: 68 },
    },
    {
        id: 'microsoft',
        name: 'Microsoft (Copilot)',
        tagline: 'The Enterprise Seat & Governance Layer',
        primarySurface: 'M365 Copilot, Teams, Excel, Windows, GitHub Copilot & Copilot Studio',
        captureBet:
            'Win the CIO and procurement department by wiring agents directly into existing identity, compliance boundaries, SharePoint graphs, and corporate software licenses.',
        lockInAnchor: 'Enterprise identity (Entra), permission inheritance, billing consolidation, and Office/GitHub ubiquity.',
        blindSpot:
            'Risk of feeling like bolted-on enterprise chrome when faster, agent-native surfaces like Cursor, Duet, or Minis outpace daily velocity.',
        scores: { consumerHabit: 55, workflowDepth: 90, openness: 52 },
    },
];

const AUDIT_CHECKS = [
    {
        id: 'markdown-context',
        label: 'SOPs, brand voice & context live in plain Markdown/Git—not trapped inside vendor memory',
        weight: 22,
    },
    {
        id: 'open-protocols',
        label: 'Tool integrations use open protocols (MCP / REST APIs) rather than proprietary single-vendor plugins',
        weight: 20,
    },
    {
        id: 'model-routing',
        label: 'Core workflows can swap underlying frontier models without rewriting business logic',
        weight: 18,
    },
    {
        id: 'owned-data',
        label: 'First-party CRM, analytics, and customer truth stay in systems you own and export cleanly',
        weight: 18,
    },
    {
        id: 'machine-legible',
        label: 'Your storefront is machine-legible (structured schema, llms.txt, clear pricing) for outside agents',
        weight: 12,
    },
    {
        id: 'eval-suite',
        label: 'You measure outputs with your own repeatable evals rather than trusting a vendor’s default UI',
        weight: 10,
    },
];

export default function PlatformCaptureMatrix() {
    const [mode, setMode] = useState('platforms'); // 'platforms' | 'audit'
    const [selectedPlatform, setSelectedPlatform] = useState(0);
    const [checked, setChecked] = useState({
        'markdown-context': true,
        'open-protocols': true,
        'model-routing': false,
        'owned-data': true,
        'machine-legible': false,
        'eval-suite': false,
    });

    const platform = PLATFORMS[selectedPlatform];

    const toggleCheck = (id) => {
        setChecked((prev) => ({ ...prev, [id]: !prev[id] }));
    };

    const score = AUDIT_CHECKS.reduce((sum, item) => sum + (checked[item.id] ? item.weight : 0), 0);

    const status =
        score >= 80
            ? {
                  label: 'Sovereign Builder',
                  color: 'text-[#34D399]',
                  badge: 'bg-[#34D399]/10 border-[#34D399]/40 text-[#34D399]',
                  advice:
                      'You treat AI interfaces as swappable frontends over an architecture you actually own. When the next paradigm ships, you migrate in hours—not quarters.',
              }
            : score >= 45
            ? {
                  label: 'Hybrid Operator',
                  color: 'text-[#E89B2D]',
                  badge: 'bg-[#E89B2D]/10 border-[#E89B2D]/40 text-[#E89B2D]',
                  advice:
                      'You have solid leverage, but key parts of your institutional memory or execution loop are still anchored to one platform’s UI. Externalize context and wire open connectors next.',
              }
            : {
                  label: 'Captive Tenant',
                  color: 'text-rose-400',
                  badge: 'bg-rose-500/10 border-rose-500/40 text-rose-300',
                  advice:
                      'If your primary AI vendor changes pricing, throttles features, or shifts UI direction tomorrow, your workflows stall. Start moving prompts, SOPs, and tool connectors into portable files immediately.',
              };

    return (
        <div className="not-prose my-10 rounded-2xl border border-[#23262F] bg-[#121419] shadow-2xl overflow-hidden">
            {/* Top Bar */}
            <div className="px-5 py-4 bg-[#0D0F13] border-b border-[#23262F] flex flex-wrap items-center justify-between gap-3">
                <div>
                    <div className="text-[11px] font-mono font-bold uppercase tracking-widest text-[#34D399]">
                        Interactive Strategy Lab · Capture vs. Sovereignty
                    </div>
                    <h4 className="text-base sm:text-lg font-bold text-[#F2F0EA] mt-0.5">
                        {mode === 'platforms'
                            ? 'How the Big Platforms Are Fighting for Your Interface'
                            : 'Builder Independence Audit: How Locked-In Is Your Stack?'}
                    </h4>
                </div>

                <div className="inline-flex rounded-xl bg-[#171A21] p-1 border border-[#23262F]">
                    <button
                        type="button"
                        onClick={() => setMode('platforms')}
                        className={`px-3 py-1.5 rounded-lg text-xs font-mono font-bold transition-colors cursor-pointer ${
                            mode === 'platforms'
                                ? 'bg-[#E89B2D] text-[#0B0C0E]'
                                : 'text-[#9CA3AF] hover:text-[#F2F0EA]'
                        }`}
                    >
                        Platform Playbooks
                    </button>
                    <button
                        type="button"
                        onClick={() => setMode('audit')}
                        className={`px-3 py-1.5 rounded-lg text-xs font-mono font-bold transition-colors cursor-pointer ${
                            mode === 'audit'
                                ? 'bg-[#34D399] text-[#0B0C0E]'
                                : 'text-[#9CA3AF] hover:text-[#F2F0EA]'
                        }`}
                    >
                        Lock-In Audit ({score})
                    </button>
                </div>
            </div>

            {mode === 'platforms' ? (
                <div className="p-5 sm:p-6 space-y-5">
                    {/* Platform Pills */}
                    <div className="flex flex-wrap gap-2">
                        {PLATFORMS.map((p, idx) => (
                            <button
                                key={p.id}
                                type="button"
                                onClick={() => setSelectedPlatform(idx)}
                                className={`px-3.5 py-2 rounded-xl text-xs font-mono font-bold border transition-all cursor-pointer ${
                                    idx === selectedPlatform
                                        ? 'bg-[#F2F0EA] text-[#0B0C0E] border-[#F2F0EA]'
                                        : 'bg-[#0D0F13] text-[#9CA3AF] border-[#23262F] hover:border-[#353A47] hover:text-[#F2F0EA]'
                                }`}
                            >
                                {p.name}
                            </button>
                        ))}
                    </div>

                    {/* Platform Breakdown Card */}
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
                        <div className="lg:col-span-7 p-5 rounded-xl bg-[#0D0F13] border border-[#23262F] space-y-4">
                            <div>
                                <div className="text-xs font-mono uppercase tracking-wider text-[#E89B2D] font-bold">
                                    {platform.name} · Interface Strategy
                                </div>
                                <div className="text-xl font-extrabold text-[#F2F0EA] mt-1">
                                    {platform.tagline}
                                </div>
                                <div className="text-xs font-mono text-[#6B7280] mt-1">
                                    Surfaces: {platform.primarySurface}
                                </div>
                            </div>

                            <div className="space-y-3 text-sm leading-relaxed">
                                <div>
                                    <span className="font-mono text-[11px] font-bold uppercase text-[#34D399] block mb-0.5">
                                        Core Capture Bet
                                    </span>
                                    <p className="text-[#D1D5DB]">{platform.captureBet}</p>
                                </div>
                                <div>
                                    <span className="font-mono text-[11px] font-bold uppercase text-cyan-400 block mb-0.5">
                                        Primary Lock-In Anchor
                                    </span>
                                    <p className="text-[#D1D5DB]">{platform.lockInAnchor}</p>
                                </div>
                                <div className="p-3 rounded-lg bg-[#171A21] border border-[#23262F]">
                                    <span className="font-mono text-[11px] font-bold uppercase text-[#E89B2D] block mb-0.5">
                                        Strategic Blind Spot
                                    </span>
                                    <p className="text-xs sm:text-sm text-[#9CA3AF]">{platform.blindSpot}</p>
                                </div>
                            </div>
                        </div>

                        <div className="lg:col-span-5 p-5 rounded-xl bg-[#0D0F13] border border-[#23262F] flex flex-col justify-between space-y-5">
                            <div className="space-y-4">
                                <div className="text-xs font-mono font-bold uppercase tracking-wider text-[#6B7280]">
                                    Capture Footprint
                                </div>

                                <div>
                                    <div className="flex justify-between text-xs font-mono mb-1">
                                        <span className="text-[#9CA3AF]">Daily Consumer Habit</span>
                                        <span className="text-[#E89B2D] font-bold tabular-nums">{platform.scores.consumerHabit}/100</span>
                                    </div>
                                    <div className="h-2 rounded-full bg-[#171A21] overflow-hidden">
                                        <div
                                            className="h-full rounded-full bg-[#E89B2D] transition-all duration-500"
                                            style={{ width: `${platform.scores.consumerHabit}%` }}
                                        />
                                    </div>
                                </div>

                                <div>
                                    <div className="flex justify-between text-xs font-mono mb-1">
                                        <span className="text-[#9CA3AF]">Deep Workflow / Agent Gravity</span>
                                        <span className="text-cyan-400 font-bold tabular-nums">{platform.scores.workflowDepth}/100</span>
                                    </div>
                                    <div className="h-2 rounded-full bg-[#171A21] overflow-hidden">
                                        <div
                                            className="h-full rounded-full bg-cyan-400 transition-all duration-500"
                                            style={{ width: `${platform.scores.workflowDepth}%` }}
                                        />
                                    </div>
                                </div>

                                <div>
                                    <div className="flex justify-between text-xs font-mono mb-1">
                                        <span className="text-[#9CA3AF]">Protocol Openness &amp; Portability</span>
                                        <span className="text-[#34D399] font-bold tabular-nums">{platform.scores.openness}/100</span>
                                    </div>
                                    <div className="h-2 rounded-full bg-[#171A21] overflow-hidden">
                                        <div
                                            className="h-full rounded-full bg-[#34D399] transition-all duration-500"
                                            style={{ width: `${platform.scores.openness}%` }}
                                        />
                                    </div>
                                </div>
                            </div>

                            <button
                                type="button"
                                onClick={() => setMode('audit')}
                                className="w-full py-2.5 px-4 rounded-xl bg-[#171A21] hover:bg-[#1E222C] border border-[#23262F] hover:border-[#34D399]/50 text-xs font-mono font-bold text-[#34D399] transition-colors cursor-pointer"
                            >
                                Test Your Own Lock-In Score →
                            </button>
                        </div>
                    </div>
                </div>
            ) : (
                <div className="p-5 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
                    {/* Checklist */}
                    <div className="lg:col-span-7 space-y-2.5">
                        <div className="text-xs font-mono text-[#9CA3AF] mb-2">
                            Toggle the practices your team runs today:
                        </div>
                        {AUDIT_CHECKS.map((item) => {
                            const isOn = !!checked[item.id];
                            return (
                                <button
                                    key={item.id}
                                    type="button"
                                    onClick={() => toggleCheck(item.id)}
                                    className={`w-full p-3.5 rounded-xl border text-left flex items-start gap-3 transition-all cursor-pointer ${
                                        isOn
                                            ? 'bg-[#34D399]/10 border-[#34D399]/40 text-[#F2F0EA]'
                                            : 'bg-[#0D0F13] border-[#23262F] text-[#9CA3AF] hover:border-[#353A47]'
                                    }`}
                                >
                                    <span
                                        className={`mt-0.5 w-5 h-5 rounded-md flex items-center justify-center shrink-0 font-mono text-xs font-bold border ${
                                            isOn
                                                ? 'bg-[#34D399] border-[#34D399] text-[#0B0C0E]'
                                                : 'bg-[#171A21] border-[#353A47] text-transparent'
                                        }`}
                                    >
                                        ✓
                                    </span>
                                    <div className="flex-grow">
                                        <div className="text-xs sm:text-sm leading-snug">{item.label}</div>
                                    </div>
                                    <span className="font-mono text-[11px] text-[#6B7280] shrink-0">+{item.weight}</span>
                                </button>
                            );
                        })}
                    </div>

                    {/* Score Readout */}
                    <div className="lg:col-span-5 p-5 rounded-xl bg-[#0D0F13] border border-[#23262F] space-y-4">
                        <div className="flex items-center justify-between">
                            <span className="text-xs font-mono uppercase tracking-wider text-[#6B7280]">
                                Portability Score
                            </span>
                            <span className={`px-2.5 py-0.5 rounded-md border text-[11px] font-mono font-bold ${status.badge}`}>
                                {status.label}
                            </span>
                        </div>

                        <div className="flex items-baseline gap-2">
                            <span className={`text-5xl font-extrabold font-mono tabular-nums ${status.color}`}>
                                {score}
                            </span>
                            <span className="text-sm font-mono text-[#6B7280]">/ 100</span>
                        </div>

                        <div className="h-2.5 rounded-full bg-[#171A21] overflow-hidden">
                            <div
                                className="h-full rounded-full bg-gradient-to-r from-[#E89B2D] to-[#34D399] transition-all duration-500"
                                style={{ width: `${score}%` }}
                            />
                        </div>

                        <p className="text-sm text-[#D1D5DB] leading-relaxed">
                            {status.advice}
                        </p>
                    </div>
                </div>
            )}
        </div>
    );
}
