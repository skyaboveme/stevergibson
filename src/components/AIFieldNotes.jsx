import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import fieldNotesData from '../data/field-notes.json';

const FILTERS = [
    { id: 'all', label: 'All Updates' },
    { id: 'build', label: 'Working on AI' },
    { id: 'news', label: 'AI News Takes' },
];

export default function AIFieldNotes({ limit = 6, compact = false }) {
    const [activeFilter, setActiveFilter] = useState('all');
    const [showAll, setShowAll] = useState(false);

    const allEntries = fieldNotesData.entries || [];
    const filtered =
        activeFilter === 'all'
            ? allEntries
            : allEntries.filter((entry) => entry.type === activeFilter);

    const visibleEntries = showAll ? filtered : filtered.slice(0, limit);

    return (
        <div className="space-y-6">
            {/* Filter Controls + Live Timestamp */}
            <div className="flex flex-wrap items-center justify-between gap-3">
                <div
                    className="flex flex-wrap gap-2"
                    role="tablist"
                    aria-label="Filter AI builds and news takes"
                >
                    {FILTERS.map((f) => {
                        const isActive = activeFilter === f.id;
                        const count =
                            f.id === 'all'
                                ? allEntries.length
                                : allEntries.filter((e) => e.type === f.id).length;
                        return (
                            <button
                                key={f.id}
                                type="button"
                                role="tab"
                                aria-selected={isActive}
                                onClick={() => {
                                    setActiveFilter(f.id);
                                    setShowAll(false);
                                }}
                                className={`px-3.5 py-2 rounded-lg font-mono text-xs transition-colors cursor-pointer ${
                                    isActive
                                        ? 'bg-[#E89B2D] text-[#0B0C0E] font-bold'
                                        : 'bg-[#121419] border border-[#23262F] text-[#9CA3AF] hover:text-[#F2F0EA] hover:border-[#E89B2D]/50'
                                }`}
                            >
                                {f.label} ({count})
                            </button>
                        );
                    })}
                </div>

                <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-[#6B7280]">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#34D399]" />
                    <span>Updated {fieldNotesData.updatedAt}</span>
                </div>
            </div>

            {/* Cards Grid */}
            <AnimatePresence mode="wait">
                <motion.div
                    key={`${activeFilter}-${showAll}`}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.18 }}
                    className={`grid grid-cols-1 ${
                        compact ? 'md:grid-cols-2' : 'md:grid-cols-2 lg:grid-cols-3'
                    } gap-5`}
                >
                    {visibleEntries.map((entry) => {
                        const isBuild = entry.type === 'build';
                        const accentColor = isBuild ? '#34D399' : '#E89B2D';
                        const typeLabel = isBuild ? 'WORKING ON AI' : 'AI NEWS TAKE';

                        return (
                            <article
                                key={entry.id}
                                className="atelier-card atelier-lift rounded-2xl p-6 flex flex-col justify-between gap-4"
                            >
                                <div className="space-y-3.5">
                                    {/* Top Row: Type Badge + Date */}
                                    <div className="flex items-center justify-between gap-2 font-mono text-[11px]">
                                        <span
                                            className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md font-bold uppercase tracking-wider border"
                                            style={{
                                                color: accentColor,
                                                borderColor: `${accentColor}40`,
                                                backgroundColor: `${accentColor}12`,
                                            }}
                                        >
                                            <span
                                                className="w-1.5 h-1.5 rounded-full"
                                                style={{ backgroundColor: accentColor }}
                                            />
                                            {typeLabel}
                                        </span>
                                        <span className="text-[#6B7280]">{entry.date}</span>
                                    </div>

                                    {/* Topic Tag & Headline */}
                                    <div>
                                        <div className="font-mono text-[10px] uppercase tracking-widest text-[#6B7280] mb-1">
                                            {entry.tag}
                                            {entry.status ? ` · ${entry.status}` : ''}
                                        </div>
                                        <h3 className="text-lg font-bold text-[#F2F0EA] tracking-tight leading-snug">
                                            {entry.title}
                                        </h3>
                                    </div>

                                    {/* Steve's Take / Build Note */}
                                    <p className="text-xs sm:text-sm text-[#D1D5DB] leading-relaxed">
                                        {entry.take}
                                    </p>

                                    {/* Bottom Line / Builder Takeaway */}
                                    {entry.soWhat && (
                                        <div className="p-3 rounded-xl bg-[#0D0F13] border border-[#1E2026] space-y-1">
                                            <div
                                                className="font-mono text-[10px] font-bold uppercase tracking-widest"
                                                style={{ color: accentColor }}
                                            >
                                                {isBuild ? 'Builder Lesson' : "Steve's Bottom Line"}
                                            </div>
                                            <p className="text-xs text-[#9CA3AF] leading-relaxed">
                                                {entry.soWhat}
                                            </p>
                                        </div>
                                    )}

                                    {/* News Source Link Pill */}
                                    {entry.source && entry.source.url && (
                                        <a
                                            href={entry.source.url}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="group block p-3 rounded-xl bg-[#0B0C0E] border border-[#23262F] hover:border-[#E89B2D]/60 transition-colors"
                                        >
                                            <div className="flex items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-wider text-[#6B7280] mb-0.5">
                                                <span>Source · {entry.source.name}</span>
                                                <span className="text-[#E89B2D] group-hover:translate-x-0.5 transition-transform">
                                                    ↗
                                                </span>
                                            </div>
                                            <div className="text-xs font-medium text-[#D1D5DB] group-hover:text-[#F2F0EA] line-clamp-2 leading-snug">
                                                {entry.source.title}
                                            </div>
                                        </a>
                                    )}

                                    {/* Build Stack Pills */}
                                    {isBuild && entry.stack && entry.stack.length > 0 && (
                                        <div className="flex flex-wrap gap-1.5 pt-0.5">
                                            {entry.stack.map((tech) => (
                                                <span
                                                    key={tech}
                                                    className="px-2.5 py-0.5 rounded bg-[#0D0F13] border border-[#1E2026] font-mono text-[11px] text-[#9CA3AF]"
                                                >
                                                    {tech}
                                                </span>
                                            ))}
                                        </div>
                                    )}
                                </div>

                                {/* Card Footer Action */}
                                {entry.relatedUrl && (
                                    <div className="pt-3 border-t border-[#1E2026] flex items-center justify-between font-mono text-xs">
                                        <a
                                            href={entry.relatedUrl}
                                            className="font-bold hover:underline inline-flex items-center gap-1.5 transition-colors"
                                            style={{ color: accentColor }}
                                        >
                                            <span>{entry.relatedLabel || 'Read More'}</span>
                                            <span aria-hidden="true">&rarr;</span>
                                        </a>
                                    </div>
                                )}
                            </article>
                        );
                    })}
                </motion.div>
            </AnimatePresence>

            {/* Expand/Collapse Footer */}
            {filtered.length > limit && (
                <div className="flex justify-center pt-2">
                    <button
                        type="button"
                        onClick={() => setShowAll((prev) => !prev)}
                        className="px-5 py-2.5 rounded-xl bg-[#121419] border border-[#23262F] hover:border-[#E89B2D]/60 font-mono text-xs font-bold text-[#F2F0EA] transition-colors cursor-pointer"
                    >
                        {showAll
                            ? 'Show Fewer Notes'
                            : `Load ${filtered.length - limit} More ${
                                  activeFilter === 'all'
                                      ? 'Updates'
                                      : activeFilter === 'build'
                                        ? 'AI Builds'
                                        : 'News Takes'
                              }`}
                    </button>
                </div>
            )}
        </div>
    );
}
