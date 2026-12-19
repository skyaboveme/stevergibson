import React, { useState } from 'react';

const ERAS = [
    {
        id: 'prompt',
        step: 'ERA 01',
        years: '2022–2023',
        title: 'The Blinking Prompt Box',
        subtitle: 'Pull-Based Chat Destination',
        accent: 'amber',
        captureMechanism: 'Habitual First-Stop Curiosity',
        captureDetail:
            'Platforms raced to become the default browser tab you opened whenever you needed a draft, answer, or code snippet. Distribution won the first wave—but stateless chat had almost zero lock-in.',
        examples: ['ChatGPT Web UI', 'Claude 1–2 Chat', 'Google Bard', 'Bing Chat'],
        bottleneck:
            'The copy-paste tax. Every answer died inside the chat window until a human manually copied, reformatted, and moved it into real work systems.',
        metrics: {
            switchingCost: 12,
            leverage: 20,
            humanEffort: 92,
        },
        mockupType: 'prompt',
    },
    {
        id: 'bots',
        step: 'ERA 02',
        years: '2023–2024',
        title: 'Custom Bots & Workspaces',
        subtitle: 'Context, Memory & Split-Screen Creation',
        accent: 'emerald',
        captureMechanism: 'Stored Context & Memory Gravity',
        captureDetail:
            'Once models started converging on quality, platforms shifted to capturing your knowledge base: system instructions, uploaded SOPs, saved preferences, persistent memory, and side-by-side canvases.',
        examples: ['Custom GPTs & Canvas', 'Claude Projects & Artifacts', 'Google Gems', 'Copilot Studio'],
        bottleneck:
            'Bots could remember who you were and format great drafts, but they were still trapped behind glass—waiting for you to prompt them and execute the final step yourself.',
        metrics: {
            switchingCost: 48,
            leverage: 52,
            humanEffort: 60,
        },
        mockupType: 'bots',
    },
    {
        id: 'agents',
        step: 'ERA 03',
        years: '2025–2026',
        title: 'Autonomous Agents & Tool Loops',
        subtitle: 'Environment Takeover & Always-On Fleets',
        accent: 'cyan',
        captureMechanism: 'Permissions, Cloud Computers & Workflow Lock-In',
        captureDetail:
            'The interface broke out of the chat tab into agent-first workspaces and cloud computers. Cursor pushed the code editor behind a parallel Agents Window. Grokbot dropped the model picker altogether in favor of named always-on Bots. Google Minis gave agents their own Workspace accounts and @agents emails—even letting you swap in rival models.',
        examples: ['Cursor (Agents Window)', 'Grokbot', 'Google Minis', 'Claude Code & Cowork', 'ChatGPT Dots'],
        bottleneck:
            'Fragmented surfaces. Operators still bounce between multiple agent apps, token pools, and legacy SaaS dashboards to supervise what every bot is doing.',
        metrics: {
            switchingCost: 84,
            leverage: 88,
            humanEffort: 24,
        },
        mockupType: 'agents',
    },
    {
        id: 'ambient',
        step: 'ERA 04',
        years: 'Late 2026 → 2027+',
        title: 'Proactive & Dissolving UI',
        subtitle: 'Push-First Agents & Ephemeral Interfaces',
        accent: 'violet',
        captureMechanism: 'Proactive Attention, Wearables & OS Intent Layer',
        captureDetail:
            'The prompt box disappears. Proactive agents like Claude Duet message you first with morning briefs and pre-staged drafts before you open a chat. ChatGPT Dots and Grokbot jump to your Apple Watch, Meta Muse rolls onto smart glasses, and UI is generated on demand only when human judgment or approval is required.',
        examples: ['Claude Duet (Push-First)', 'Meta Muse on Glasses', 'Watch & Voice Agents', 'Ephemeral Generative UI'],
        bottleneck:
            'Trust, provenance, and governance. When agents reach out first and hide which model is running underneath, the real battle is who owns your memory, permissions, and audit trail.',
        metrics: {
            switchingCost: 95,
            leverage: 97,
            humanEffort: 9,
        },
        mockupType: 'ambient',
    },
];

const ACCENT_STYLES = {
    amber: {
        activeTab: 'bg-[#E89B2D] text-[#0B0C0E] border-[#E89B2D]',
        pill: 'text-[#E89B2D] bg-[#E89B2D]/10 border-[#E89B2D]/30',
        bar: 'bg-[#E89B2D]',
        glow: 'border-[#E89B2D]/40',
    },
    emerald: {
        activeTab: 'bg-[#34D399] text-[#0B0C0E] border-[#34D399]',
        pill: 'text-[#34D399] bg-[#34D399]/10 border-[#34D399]/30',
        bar: 'bg-[#34D399]',
        glow: 'border-[#34D399]/40',
    },
    cyan: {
        activeTab: 'bg-cyan-400 text-[#0B0C0E] border-cyan-400',
        pill: 'text-cyan-300 bg-cyan-400/10 border-cyan-400/30',
        bar: 'bg-cyan-400',
        glow: 'border-cyan-400/40',
    },
    violet: {
        activeTab: 'bg-violet-400 text-[#0B0C0E] border-violet-400',
        pill: 'text-violet-300 bg-violet-400/10 border-violet-400/30',
        bar: 'bg-violet-400',
        glow: 'border-violet-400/40',
    },
};

function EraMockup({ type }) {
    if (type === 'prompt') {
        return (
            <div className="rounded-xl bg-[#0B0C0E] border border-[#23262F] p-4 space-y-3 font-mono text-xs">
                <div className="flex items-center justify-between text-[10px] text-[#6B7280] border-b border-[#1E2026] pb-2">
                    <span>chat.platform.ai · New Session</span>
                    <span className="text-[#E89B2D]">Stateless Tab</span>
                </div>
                <div className="space-y-2 py-2">
                    <div className="p-2.5 rounded-lg bg-[#171A21] border border-[#23262F] text-[#9CA3AF]">
                        <span className="text-[#E89B2D]">&gt; </span>
                        Write a 3-email re-engagement sequence for Q4 leads...
                        <span className="inline-block w-1.5 h-3.5 bg-[#E89B2D] ml-1 align-middle animate-pulse" />
                    </div>
                    <div className="p-2.5 rounded-lg bg-[#121419] border border-dashed border-[#2A2E39] text-[#6B7280] flex items-center justify-between">
                        <span>Output generated · 412 words</span>
                        <span className="px-2 py-0.5 rounded bg-[#1E2026] text-[#9CA3AF]">Copy → Paste → Reformat</span>
                    </div>
                </div>
            </div>
        );
    }

    if (type === 'bots') {
        return (
            <div className="rounded-xl bg-[#0B0C0E] border border-[#23262F] p-4 space-y-3 font-mono text-xs">
                <div className="flex items-center justify-between text-[10px] text-[#6B7280] border-b border-[#1E2026] pb-2">
                    <span>Workspace · Brand Growth Bot</span>
                    <span className="text-[#34D399]">Memory: 42 Docs Loaded</span>
                </div>
                <div className="grid grid-cols-2 gap-2.5">
                    <div className="p-2.5 rounded-lg bg-[#121419] border border-[#23262F] space-y-1.5">
                        <div className="text-[10px] uppercase text-[#34D399] font-bold">Pinned Context</div>
                        <div className="text-[11px] text-[#9CA3AF]">• ICP_Playbook.pdf</div>
                        <div className="text-[11px] text-[#9CA3AF]">• Tone_Rules.md</div>
                        <div className="text-[11px] text-[#9CA3AF]">• Saved Memory (18)</div>
                    </div>
                    <div className="p-2.5 rounded-lg bg-[#171A21] border border-[#34D399]/30 space-y-1.5">
                        <div className="text-[10px] uppercase text-[#F2F0EA] font-bold">Live Canvas / Artifact</div>
                        <div className="h-2 rounded bg-[#34D399]/30 w-4/5" />
                        <div className="h-2 rounded bg-[#23262F] w-full" />
                        <div className="h-2 rounded bg-[#23262F] w-3/4" />
                        <div className="text-[10px] text-[#6B7280] pt-1">Human still ships manually</div>
                    </div>
                </div>
            </div>
        );
    }

    if (type === 'agents') {
        return (
            <div className="rounded-xl bg-[#0B0C0E] border border-[#23262F] p-4 space-y-3 font-mono text-xs">
                <div className="flex items-center justify-between text-[10px] text-[#6B7280] border-b border-[#1E2026] pb-2">
                    <span>Agent Runtime · 4 Connectors Active</span>
                    <span className="text-cyan-400">Executing Plan (Step 3/4)</span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                    {['MCP: GitHub', 'OAuth: CRM', 'Browser Tool', 'Cron Schedule'].map((t) => (
                        <span key={t} className="px-2 py-0.5 rounded bg-cyan-400/10 border border-cyan-400/30 text-cyan-300 text-[10px]">
                            {t}
                        </span>
                    ))}
                </div>
                <div className="space-y-1.5 text-[11px]">
                    <div className="text-[#34D399]">✓ Audited funnel drift &amp; pulled CRM close rates</div>
                    <div className="text-[#34D399]">✓ Opened PR #142 with updated landing page schema</div>
                    <div className="text-cyan-300">→ Awaiting 1-click sign-off to deploy &amp; notify Slack</div>
                </div>
            </div>
        );
    }

    return (
        <div className="rounded-xl bg-[#0B0C0E] border border-violet-400/35 p-4 space-y-3 font-mono text-xs">
            <div className="flex items-center justify-between text-[10px] text-[#6B7280] border-b border-[#1E2026] pb-2">
                <span>Ambient Decision Card · Zero Prompt</span>
                <span className="text-violet-300">Ephemeral UI</span>
            </div>
            <div className="p-3 rounded-lg bg-gradient-to-br from-violet-500/10 to-cyan-500/5 border border-violet-400/30 space-y-2.5">
                <div className="text-[11px] font-sans font-semibold text-[#F2F0EA]">
                    Competitor dropped enterprise pricing 15%. Rebalance Q1 budget &amp; publish comparison brief?
                </div>
                <div className="flex items-center gap-2 text-[10px]">
                    <span className="px-2.5 py-1 rounded bg-violet-400 text-[#0B0C0E] font-bold">Approve &amp; Ship</span>
                    <span className="px-2.5 py-1 rounded bg-[#171A21] border border-[#2A2E39] text-[#9CA3AF]">Adjust Cap</span>
                    <span className="text-[#6B7280] ml-auto">Dissolves on action</span>
                </div>
            </div>
        </div>
    );
}

export default function InterfaceEvolutionExplorer() {
    const [activeIdx, setActiveIdx] = useState(0);
    const era = ERAS[activeIdx];
    const styles = ACCENT_STYLES[era.accent];

    return (
        <div className="not-prose my-10 rounded-2xl border border-[#23262F] bg-[#121419] shadow-2xl overflow-hidden">
            {/* Header */}
            <div className="px-5 py-4 bg-[#0D0F13] border-b border-[#23262F] flex flex-wrap items-center justify-between gap-3">
                <div>
                    <div className="text-[11px] font-mono font-bold uppercase tracking-widest text-[#E89B2D]">
                        Interactive Timeline · Interface Capture Anatomy
                    </div>
                    <h4 className="text-base sm:text-lg font-bold text-[#F2F0EA] mt-0.5">
                        From Blinking Prompt Box to Dissolving OS
                    </h4>
                </div>
                <div className="flex items-center gap-1.5">
                    <button
                        type="button"
                        onClick={() => setActiveIdx((prev) => Math.max(0, prev - 1))}
                        disabled={activeIdx === 0}
                        className="px-2.5 py-1 rounded-lg text-xs font-mono border border-[#23262F] bg-[#121419] text-[#9CA3AF] hover:text-[#F2F0EA] disabled:opacity-35 cursor-pointer disabled:cursor-not-allowed transition-colors"
                    >
                        ← Prev
                    </button>
                    <button
                        type="button"
                        onClick={() => setActiveIdx((prev) => Math.min(ERAS.length - 1, prev + 1))}
                        disabled={activeIdx === ERAS.length - 1}
                        className="px-2.5 py-1 rounded-lg text-xs font-mono border border-[#23262F] bg-[#121419] text-[#9CA3AF] hover:text-[#F2F0EA] disabled:opacity-35 cursor-pointer disabled:cursor-not-allowed transition-colors"
                    >
                        Next →
                    </button>
                </div>
            </div>

            <div className="p-5 sm:p-6 space-y-6">
                {/* Era Selector */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-2.5">
                    {ERAS.map((item, idx) => {
                        const isSelected = idx === activeIdx;
                        const itemStyle = ACCENT_STYLES[item.accent];
                        return (
                            <button
                                key={item.id}
                                type="button"
                                onClick={() => setActiveIdx(idx)}
                                className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                                    isSelected
                                        ? `${itemStyle.activeTab} shadow-lg`
                                        : 'bg-[#0D0F13] border-[#23262F] text-[#9CA3AF] hover:border-[#353A47] hover:text-[#F2F0EA]'
                                }`}
                            >
                                <div className={`text-[10px] font-mono font-bold uppercase tracking-wider ${isSelected ? 'opacity-80' : 'text-[#6B7280]'}`}>
                                    {item.step} · {item.years}
                                </div>
                                <div className="text-xs sm:text-sm font-bold mt-1 leading-snug">
                                    {item.title}
                                </div>
                            </button>
                        );
                    })}
                </div>

                {/* Main Content Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
                    {/* Left: Visual Schematic & Examples */}
                    <div className="lg:col-span-6 space-y-4">
                        <div className={`p-4 rounded-xl bg-[#171A21] border ${styles.glow} space-y-3`}>
                            <div className="flex items-center justify-between gap-2">
                                <span className={`px-2.5 py-0.5 rounded-md border text-[11px] font-mono font-bold ${styles.pill}`}>
                                    {era.subtitle}
                                </span>
                                <span className="text-[11px] font-mono text-[#6B7280]">{era.years}</span>
                            </div>
                            <EraMockup type={era.mockupType} />
                        </div>

                        <div className="p-4 rounded-xl bg-[#0D0F13] border border-[#23262F] space-y-2">
                            <div className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#6B7280]">
                                Defining Surfaces
                            </div>
                            <div className="flex flex-wrap gap-2">
                                {era.examples.map((ex) => (
                                    <span
                                        key={ex}
                                        className="px-2.5 py-1 rounded-lg bg-[#171A21] border border-[#23262F] text-xs text-[#F2F0EA]"
                                    >
                                        {ex}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Right: Capture Mechanics & Quantitative Shift */}
                    <div className="lg:col-span-6 space-y-4">
                        <div className="p-4 rounded-xl bg-[#0D0F13] border border-[#23262F] space-y-2">
                            <div className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#E89B2D]">
                                How Platforms Capture You · {era.captureMechanism}
                            </div>
                            <p className="text-sm text-[#D1D5DB] leading-relaxed">
                                {era.captureDetail}
                            </p>
                        </div>

                        {/* Shift Meters */}
                        <div className="p-4 rounded-xl bg-[#0D0F13] border border-[#23262F] space-y-3.5">
                            <div className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#6B7280]">
                                Structural Shift Profile
                            </div>

                            <div>
                                <div className="flex justify-between text-xs font-mono mb-1">
                                    <span className="text-[#9CA3AF]">Platform Switching Cost (Lock-In)</span>
                                    <span className="font-bold text-[#F2F0EA] tabular-nums">{era.metrics.switchingCost}%</span>
                                </div>
                                <div className="h-2 rounded-full bg-[#171A21] overflow-hidden">
                                    <div
                                        className={`h-full rounded-full transition-all duration-500 ${styles.bar}`}
                                        style={{ width: `${era.metrics.switchingCost}%` }}
                                    />
                                </div>
                            </div>

                            <div>
                                <div className="flex justify-between text-xs font-mono mb-1">
                                    <span className="text-[#9CA3AF]">Autonomous Execution Leverage</span>
                                    <span className="font-bold text-[#34D399] tabular-nums">{era.metrics.leverage}%</span>
                                </div>
                                <div className="h-2 rounded-full bg-[#171A21] overflow-hidden">
                                    <div
                                        className="h-full rounded-full bg-[#34D399] transition-all duration-500"
                                        style={{ width: `${era.metrics.leverage}%` }}
                                    />
                                </div>
                            </div>

                            <div>
                                <div className="flex justify-between text-xs font-mono mb-1">
                                    <span className="text-[#9CA3AF]">Manual Human Prompting Friction</span>
                                    <span className="font-bold text-[#E89B2D] tabular-nums">{era.metrics.humanEffort}%</span>
                                </div>
                                <div className="h-2 rounded-full bg-[#171A21] overflow-hidden">
                                    <div
                                        className="h-full rounded-full bg-[#E89B2D] transition-all duration-500"
                                        style={{ width: `${era.metrics.humanEffort}%` }}
                                    />
                                </div>
                            </div>
                        </div>

                        <div className="p-3.5 rounded-xl bg-[#171A21] border-l-2 border-[#E89B2D] text-xs sm:text-sm text-[#9CA3AF] leading-relaxed">
                            <span className="font-mono font-bold text-[#F2F0EA] uppercase text-[11px] mr-1.5">
                                {activeIdx === ERAS.length - 1 ? 'Next Frontier Risk:' : 'Why It Had to Evolve:'}
                            </span>
                            {era.bottleneck}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
