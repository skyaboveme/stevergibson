import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import digestData from '../data/digest.json';

export default function DailyDigestLog() {
    const days = digestData.days || [];
    const [dayIdx, setDayIdx] = useState(0);
    const [showAll, setShowAll] = useState(false);

    const activeDay = days[dayIdx] || days[0];
    if (!activeDay) return null;

    const visibleItems = showAll ? activeDay.items : activeDay.items.slice(0, 4);

    return (
        <div id="daily-digest" className="atelier-card rounded-2xl p-5 sm:p-6 flex flex-col justify-between gap-4">
            {/* Header */}
            <div className="flex flex-wrap items-center justify-between gap-3 pb-3.5 border-b border-[#23262F]">
                <div>
                    <div className="flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-[#34D399]" />
                        <span className="font-mono text-xs font-bold uppercase tracking-widest text-[#E89B2D]">
                            DAILY_DIGEST.LOG
                        </span>
                    </div>
                    <div className="font-mono text-[11px] text-[#6B7280] mt-1">
                        Auto-synced · {digestData.source}
                    </div>
                </div>

                {/* Day Tabs */}
                <div className="flex items-center gap-1">
                    {days.map((d, idx) => (
                        <button
                            key={d.iso || d.date}
                            type="button"
                            onClick={() => {
                                setDayIdx(idx);
                                setShowAll(false);
                            }}
                            className={`px-2.5 py-1 rounded-md font-mono text-xs transition-colors cursor-pointer ${
                                idx === dayIdx
                                    ? 'bg-[#E89B2D] text-[#0B0C0E] font-bold'
                                    : 'bg-[#0D0F13] text-[#9CA3AF] border border-[#23262F] hover:text-[#F2F0EA]'
                            }`}
                        >
                            {d.label}
                        </button>
                    ))}
                </div>
            </div>

            {/* Day Headline */}
            <div className="flex items-baseline justify-between gap-2">
                <p className="text-sm font-semibold text-[#F2F0EA] leading-snug">
                    {activeDay.headline}
                </p>
                <span className="shrink-0 font-mono text-[11px] text-[#34D399]">
                    {activeDay.mood}
                </span>
            </div>

            {/* Animated Log Entries */}
            <AnimatePresence mode="wait">
                <motion.div
                    key={activeDay.iso || activeDay.date}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.2 }}
                    className="space-y-2.5"
                >
                    {visibleItems.map((item, idx) => (
                        <div
                            key={`${item.tag}-${idx}`}
                            className="p-3 rounded-xl bg-[#0D0F13] border border-[#1E2026] hover:border-[#E89B2D]/45 transition-colors space-y-1"
                        >
                            <div className="flex items-center justify-between text-[11px] font-mono">
                                <span className="text-[#E89B2D] font-bold tracking-wider">
                                    {item.tag}
                                </span>
                                <span className="text-[#6B7280]">{activeDay.date}</span>
                            </div>
                            <p className="text-xs sm:text-[13px] text-[#D1D5DB] leading-relaxed">
                                {item.url ? (
                                    <a
                                        href={item.url}
                                        className="hover:text-[#F2F0EA] transition-colors inline"
                                    >
                                        {item.text}{' '}
                                        <span className="font-mono text-[#E89B2D]">→</span>
                                    </a>
                                ) : (
                                    item.text
                                )}
                            </p>
                        </div>
                    ))}
                </motion.div>
            </AnimatePresence>

            {/* Footer Actions */}
            <div className="pt-3 border-t border-[#23262F] flex items-center justify-between text-xs font-mono">
                {activeDay.items.length > 4 ? (
                    <button
                        type="button"
                        onClick={() => setShowAll((s) => !s)}
                        className="text-[#E89B2D] hover:underline cursor-pointer"
                    >
                        {showAll
                            ? 'Show fewer'
                            : `+ ${activeDay.items.length - 4} more from ${activeDay.label}`}
                    </button>
                ) : (
                    <span className="text-[#6B7280]">Updated daily at 7:00 AM PT</span>
                )}
                <a href="/now" className="text-[#9CA3AF] hover:text-[#F2F0EA] transition-colors">
                    Full /now &rarr;
                </a>
            </div>
        </div>
    );
}
