import React, { useState } from 'react';

const CATEGORIES = [
    { id: 'all', label: 'All 9 Outcomes' },
    { id: 'operations', label: 'Speed & Accuracy' },
    { id: 'growth', label: 'Customers & Sales' },
    { id: 'profit', label: 'Profit, Risk & Confidence' },
];

const OUTCOMES = [
    {
        id: 'save-time',
        num: '01',
        category: 'operations',
        accent: 'amber',
        title: 'Save Time',
        tagline: 'Reclaim hours every week from repetitive manual work.',
        detail:
            'Replace slow reporting, manual campaign checks, content prep, and inbox triage with always-on AI agents, bots, and scouts that run on schedule while you focus on high-leverage decisions.',
        mechanism: 'Scout -> Agent -> Bot automated workflows',
        shift: 'Hours of manual busywork -> minutes of executive review',
        link: { label: 'Read: Automation via AI Agents', href: '/blog/automation-via-ai-agents/' },
    },
    {
        id: 'improve-accuracy',
        num: '02',
        category: 'operations',
        accent: 'sage',
        title: 'Improve Accuracy',
        tagline: 'Eliminate guesswork with verified, first-party data.',
        detail:
            'Generic chatbots hallucinate when disconnected from reality. I wire AI systems directly into your CRM, analytics, and deterministic validation rules so outputs are grounded in real business truth.',
        mechanism: 'Hybrid deterministic + AI verification loops',
        shift: 'Gut feelings & spreadsheet drift -> audited precision',
        link: { label: 'Read: What AI Actually Is Today', href: '/blog/what-ai-actually-is-today/' },
    },
    {
        id: 'target-customers',
        num: '03',
        category: 'growth',
        accent: 'amber',
        title: 'Target the Right Customers',
        tagline: 'Train ad platforms on real buyers—not cheap clicks.',
        detail:
            'Connect your offline CRM milestones and closed-won revenue back into Google, Meta, and programmatic bidding engines so algorithms automatically find more of your highest-value prospects.',
        mechanism: 'Closed-loop CRM -> Ad Platform signal pipelines',
        shift: 'Broad demographic guesses -> predictive buyer targeting',
        link: { label: 'Read: The Offline Conversion Loop', href: '/blog/offline-conversion-loop/' },
    },
    {
        id: 'show-up',
        num: '04',
        category: 'growth',
        accent: 'sage',
        title: 'Show Up When They’re Looking',
        tagline: 'Be the brand AI recommends first.',
        detail:
            'Buyers increasingly ask ChatGPT, Claude, Gemini, Perplexity, and Google AI Overviews who to hire or buy from. I structure your content, schema, entity proof, and llms.txt so answer engines cite and recommend you.',
        mechanism: 'Answer Engine Optimization (GEO) & machine-legible proof',
        shift: 'Invisible in AI answers -> #1 cited recommendation',
        link: { label: 'Explore: Be Found on AI (Book)', href: '/book#be-found-on-ai' },
    },
    {
        id: 'increase-sales',
        num: '05',
        category: 'growth',
        accent: 'amber',
        title: 'Increase Sales',
        tagline: 'Turn higher-intent demand into closed revenue faster.',
        detail:
            'Combine sharper customer targeting, high-intent AI discovery, and faster qualification workflows so more qualified buyers reach your team at the exact moment they are ready to decide.',
        mechanism: 'Full-funnel demand capture + rapid AI qualification',
        shift: 'Leaky funnels & slow follow-up -> predictable pipeline velocity',
        link: { label: 'Read: Building a Marketing Brain', href: '/blog/marketing-brain/' },
    },
    {
        id: 'increase-profit',
        num: '06',
        category: 'profit',
        accent: 'sage',
        title: 'Increase Profit',
        tagline: 'Optimize for net margin, not vanity metrics.',
        detail:
            'Traffic and clicks don’t pay the bills. By feeding true contribution margin and customer lifetime value into your bidding and AI decision loops, every marketing dollar works harder for the bottom line.',
        mechanism: 'Value-based bidding & contribution-margin steering',
        shift: 'Chasing cheap volume -> compounding net profit',
        link: { label: 'Read: The Demise of the Keyword Jockey', href: '/blog/demise-of-keyword-jockey/' },
    },
    {
        id: 'lower-expenses',
        num: '07',
        category: 'profit',
        accent: 'amber',
        title: 'Lower Expenses',
        tagline: 'Cut wasted ad spend and operational overhead.',
        detail:
            'Stop paying for clicks you can’t service, audiences that never close, and manual bottlenecks that require extra headcount. Practical AI automation lowers acquisition cost and stretches every dollar further.',
        mechanism: 'Capacity-aware ad spend & lightweight AI automation',
        shift: 'Bloated spend & overhead -> lean, high-leverage operations',
        link: { label: 'Try: Revenue Growth Calculator', href: '/growth' },
    },
    {
        id: 'reduce-risk',
        num: '08',
        category: 'profit',
        accent: 'sage',
        title: 'Reduce Risk',
        tagline: 'Adopt AI safely with clear guardrails and control.',
        detail:
            'Never hand an unchecked AI the keys to your brand or budget. I implement staged autonomy—Shadow mode, human approval gates, compliance filters, and clear audit logs—so you capture upside without exposure.',
        mechanism: 'Staged autonomy (Shadow -> Approval -> Guardrailed Auto)',
        shift: 'Black-box AI anxiety -> governed, auditable systems',
        link: { label: 'Read: Bots & Scouts Playbook', href: '/blog/bots-and-scouts-always-on-intelligence/' },
    },
    {
        id: 'gain-confidence',
        num: '09',
        category: 'profit',
        accent: 'amber',
        title: 'Gain Confidence',
        tagline: 'Replace AI overwhelm with clarity and momentum.',
        detail:
            'Most leaders feel pressure to “use AI” without knowing where to start or what actually works. I translate complex AI capabilities into plain-English roadmaps, working prototypes, and measurable wins your whole team can rally behind.',
        mechanism: 'Plain-English playbooks, hands-on training & live telemetry',
        shift: 'Hype & uncertainty -> calm, decisive execution',
        link: { label: 'Explore: The Question Engine (Book)', href: '/book#the-question-engine' },
    },
];

export default function AIImpactMatrix() {
    const [activeCategory, setActiveCategory] = useState('all');
    const [selectedId, setSelectedId] = useState('save-time');

    const visibleOutcomes =
        activeCategory === 'all'
            ? OUTCOMES
            : OUTCOMES.filter((o) => o.category === activeCategory);

    const selected =
        visibleOutcomes.find((o) => o.id === selectedId) || visibleOutcomes[0];

    const handleCategory = (catId) => {
        setActiveCategory(catId);
        const nextList =
            catId === 'all' ? OUTCOMES : OUTCOMES.filter((o) => o.category === catId);
        if (!nextList.some((o) => o.id === selectedId)) {
            setSelectedId(nextList[0].id);
        }
    };

    return (
        <div className="space-y-6">
            {/* Filter Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap gap-2" role="tablist" aria-label="AI Outcome Categories">
                    {CATEGORIES.map((cat) => {
                        const isActive = activeCategory === cat.id;
                        return (
                            <button
                                key={cat.id}
                                type="button"
                                role="tab"
                                aria-selected={isActive}
                                onClick={() => handleCategory(cat.id)}
                                className={`px-3.5 py-2 rounded-lg font-mono text-xs transition-colors cursor-pointer ${
                                    isActive
                                        ? 'bg-[#E89B2D] text-[#0B0C0E] font-bold'
                                        : 'bg-[#121419] border border-[#23262F] text-[#9CA3AF] hover:text-[#F2F0EA] hover:border-[#E89B2D]/50'
                                }`}
                            >
                                {cat.label}
                            </button>
                        );
                    })}
                </div>
                <span className="font-mono text-[11px] uppercase tracking-wider text-[#6B7280]">
                    Click any outcome to inspect the system
                </span>
            </div>

            {/* 9-Outcome Interactive Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
                {visibleOutcomes.map((item) => {
                    const isSelected = selected?.id === item.id;
                    const accentColor = item.accent === 'sage' ? '#34D399' : '#E89B2D';
                    return (
                        <button
                            key={item.id}
                            type="button"
                            onClick={() => setSelectedId(item.id)}
                            className={`text-left rounded-2xl p-5 transition-all cursor-pointer flex flex-col justify-between gap-3 border ${
                                isSelected
                                    ? 'bg-[#171A21] border-[#E89B2D] shadow-[0_0_0_1px_rgba(232,155,45,0.25),0_12px_30px_rgba(0,0,0,0.4)] -translate-y-0.5'
                                    : 'atelier-card atelier-lift border-[#23262F] hover:border-[#343947]'
                            }`}
                        >
                            <div className="space-y-2">
                                <div className="flex items-center justify-between gap-2">
                                    <span
                                        className="font-mono text-xs font-bold"
                                        style={{ color: accentColor }}
                                    >
                                        {item.num}
                                    </span>
                                    <span
                                        className={`w-2 h-2 rounded-full transition-opacity ${
                                            isSelected ? 'opacity-100' : 'opacity-25'
                                        }`}
                                        style={{ backgroundColor: accentColor }}
                                    />
                                </div>
                                <h3 className="text-lg font-bold text-[#F2F0EA] tracking-tight">
                                    {item.title}
                                </h3>
                                <p className="text-xs sm:text-sm text-[#9CA3AF] leading-relaxed">
                                    {item.tagline}
                                </p>
                            </div>
                            <div className="pt-2 border-t border-[#1E2026] flex items-center justify-between font-mono text-[11px]">
                                <span
                                    className="truncate pr-2"
                                    style={{ color: isSelected ? accentColor : '#6B7280' }}
                                >
                                    {isSelected ? 'INSPECTING BLUEPRINT' : 'Inspect blueprint'}
                                </span>
                                <span className="text-[#9CA3AF] shrink-0">&rarr;</span>
                            </div>
                        </button>
                    );
                })}
            </div>

            {/* Selected Outcome Blueprint Inspector */}
            {selected && (
                <div className="atelier-card rounded-2xl p-6 sm:p-8 bg-[#13161C] border border-[#2C303C]">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                        <div className="lg:col-span-8 space-y-3">
                            <div className="flex flex-wrap items-center gap-2.5 font-mono text-xs">
                                <span className="px-2.5 py-1 rounded-md bg-[#0B0C0E] border border-[#23262F] text-[#E89B2D] font-bold">
                                    OUTCOME {selected.num}
                                </span>
                                <span className="text-[#34D399] uppercase tracking-wider font-semibold">
                                    {selected.mechanism}
                                </span>
                            </div>
                            <h3 className="text-2xl sm:text-3xl font-extrabold text-[#F2F0EA] tracking-tight">
                                {selected.title}: {selected.tagline}
                            </h3>
                            <p className="text-sm sm:text-base text-[#D1D5DB] leading-relaxed">
                                {selected.detail}
                            </p>
                        </div>

                        <div className="lg:col-span-4 space-y-3 lg:border-l lg:border-[#23262F] lg:pl-6">
                            <div className="p-4 rounded-xl bg-[#0B0C0E] border border-[#1E2026]">
                                <div className="font-mono text-[10px] uppercase tracking-widest text-[#6B7280] mb-1.5">
                                    The Operational Shift
                                </div>
                                <div className="font-mono text-xs sm:text-sm text-[#F2F0EA] leading-snug">
                                    {selected.shift}
                                </div>
                            </div>
                            <div className="flex flex-col sm:flex-row lg:flex-col gap-2.5">
                                <a
                                    href={selected.link.href}
                                    className="inline-flex items-center justify-between gap-2 px-4 py-2.5 rounded-xl bg-[#E89B2D] hover:bg-[#f0a83e] text-[#0B0C0E] font-bold text-xs transition-colors"
                                >
                                    <span>{selected.link.label}</span>
                                    <span aria-hidden="true">&rarr;</span>
                                </a>
                                <a
                                    href="#contact"
                                    className="inline-flex items-center justify-between gap-2 px-4 py-2.5 rounded-xl bg-[#121419] border border-[#23262F] hover:border-[#34D399]/60 text-[#F2F0EA] font-semibold text-xs transition-colors"
                                >
                                    <span>Start a conversation about this</span>
                                    <span className="font-mono text-[#34D399]" aria-hidden="true">&rarr;</span>
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
