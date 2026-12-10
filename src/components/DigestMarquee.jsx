import React from 'react';
import digestData from '../data/digest.json';

export default function DigestMarquee() {
    const today = digestData.days?.[0];
    if (!today || !today.items?.length) return null;

    const items = today.items;

    const renderChunk = (prefix) =>
        items.map((item, idx) => (
            <a
                key={`${prefix}-${idx}`}
                href="#daily-digest"
                className="inline-flex items-center gap-2.5 mx-6 text-xs text-[#D1D5DB] hover:text-[#F2F0EA] transition-colors"
            >
                <span className="font-mono font-bold tracking-wider text-[#E89B2D]">
                    [{item.tag}]
                </span>
                <span>{item.text}</span>
                <span className="text-[#353A47] ml-2" aria-hidden="true">
                    ◆
                </span>
            </a>
        ));

    return (
        <div className="w-full border-b border-[#1E2026] bg-[#0F1115]/95">
            <div className="max-w-6xl mx-auto flex items-center">
                <a
                    href="#daily-digest"
                    className="shrink-0 px-4 py-2.5 border-r border-[#1E2026] flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-widest text-[#34D399] hover:text-[#F2F0EA] transition-colors"
                >
                    <span className="relative flex h-2 w-2">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#34D399] opacity-60" />
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-[#34D399]" />
                    </span>
                    <span>DIGEST</span>
                    <span className="hidden sm:inline text-[#6B7280] font-normal">
                        · {digestData.lastSynced}
                    </span>
                </a>

                <div className="atelier-marquee-wrap flex-1 min-w-0 overflow-hidden py-2.5">
                    <div className="atelier-marquee-track">
                        {renderChunk('a')}
                        {renderChunk('b')}
                    </div>
                </div>
            </div>
        </div>
    );
}
