import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import updates from '../data/updates.json';

const CYCLE_MS = 4500;

export default function UpdatesTab() {
    const [index, setIndex] = useState(0);
    const [paused, setPaused] = useState(false);
    const [expanded, setExpanded] = useState(false);

    useEffect(() => {
        if (paused || expanded || updates.length <= 1) return;
        const timer = setInterval(() => {
            setIndex((prev) => (prev + 1) % updates.length);
        }, CYCLE_MS);
        return () => clearInterval(timer);
    }, [paused, expanded]);

    const current = updates[index] || updates[0];
    if (!current) return null;

    const prevItem = () => setIndex((i) => (i - 1 + updates.length) % updates.length);
    const nextItem = () => setIndex((i) => (i + 1) % updates.length);

    return (
        <div
            className="w-full relative"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
        >
            {/* Compact Cycling Updates Tab Bar */}
            <div className="relative overflow-hidden rounded-2xl bg-slate-100/80 dark:bg-slate-900/85 backdrop-blur-md border border-slate-200 dark:border-slate-800 shadow-sm hover:border-blue-500/40 dark:hover:border-cyan-500/40 transition-colors">
                <div className="px-3.5 py-2.5 sm:px-4 sm:py-3 flex items-center gap-3">
                    {/* Tab Badge */}
                    <button
                        type="button"
                        onClick={() => setExpanded((e) => !e)}
                        className="shrink-0 inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-blue-600/10 dark:bg-cyan-500/15 border border-blue-500/25 dark:border-cyan-500/30 text-[11px] font-mono font-bold uppercase tracking-wider text-blue-700 dark:text-cyan-300 cursor-pointer hover:bg-blue-600/20 dark:hover:bg-cyan-500/25 transition-colors"
                        title="Click to see all updates"
                    >
                        <span className="relative flex h-2 w-2">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
                        </span>
                        Updates
                    </button>

                    {/* Cycling Update Text */}
                    <div className="flex-1 min-w-0 overflow-hidden">
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -10 }}
                                transition={{ duration: 0.22 }}
                                className="flex items-center gap-2 min-w-0"
                            >
                                <span className="text-base shrink-0" aria-hidden="true">
                                    {current.emoji}
                                </span>
                                {current.tag && (
                                    <span className="hidden sm:inline-block shrink-0 px-2 py-0.5 rounded-md bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-[10px] font-mono font-bold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                                        {current.tag}
                                    </span>
                                )}
                                <span className="text-xs sm:text-sm font-medium text-slate-800 dark:text-slate-100 truncate">
                                    {current.text}
                                </span>
                                {current.date && (
                                    <span className="hidden md:inline-block shrink-0 text-[11px] font-mono text-slate-400 dark:text-slate-500 ml-1">
                                        · {current.date}
                                    </span>
                                )}
                            </motion.div>
                        </AnimatePresence>
                    </div>

                    {/* Controls */}
                    <div className="shrink-0 flex items-center gap-1">
                        <span className="hidden sm:inline-block text-[11px] font-mono text-slate-400 dark:text-slate-500 mr-1 tabular-nums">
                            {index + 1}/{updates.length}
                        </span>
                        <button
                            type="button"
                            onClick={prevItem}
                            aria-label="Previous update"
                            className="w-7 h-7 rounded-lg flex items-center justify-center text-slate-500 hover:text-slate-900 dark:hover:text-white hover:bg-slate-200/70 dark:hover:bg-slate-800 transition-colors cursor-pointer"
                        >
                            ‹
                        </button>
                        <button
                            type="button"
                            onClick={nextItem}
                            aria-label="Next update"
                            className="w-7 h-7 rounded-lg flex items-center justify-center text-slate-500 hover:text-slate-900 dark:hover:text-white hover:bg-slate-200/70 dark:hover:bg-slate-800 transition-colors cursor-pointer"
                        >
                            ›
                        </button>
                        <button
                            type="button"
                            onClick={() => setExpanded((e) => !e)}
                            aria-expanded={expanded}
                            className="ml-0.5 px-2.5 py-1 rounded-lg text-[11px] font-mono font-semibold text-slate-600 dark:text-slate-300 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:border-blue-500/50 transition-colors cursor-pointer"
                        >
                            {expanded ? 'Hide ▴' : 'All ▾'}
                        </button>
                    </div>
                </div>

                {/* Subtle Auto-Cycle Progress Indicator */}
                {!paused && !expanded && (
                    <motion.div
                        key={`progress-${index}`}
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: 1 }}
                        transition={{ duration: CYCLE_MS / 1000, ease: 'linear' }}
                        style={{ transformOrigin: '0% 50%' }}
                        className="h-[2px] w-full bg-gradient-to-r from-blue-500 via-cyan-400 to-violet-500 opacity-70"
                    />
                )}
            </div>

            {/* Expandable Full Updates Drawer */}
            <AnimatePresence>
                {expanded && (
                    <motion.div
                        initial={{ opacity: 0, y: -6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        transition={{ duration: 0.18 }}
                        className="mt-2 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xl p-3 space-y-1.5"
                    >
                        {updates.map((item, idx) => {
                            const isActive = idx === index;
                            return (
                                <button
                                    key={`${item.text}-${idx}`}
                                    type="button"
                                    onClick={() => {
                                        setIndex(idx);
                                        setExpanded(false);
                                    }}
                                    className={`w-full text-left px-3 py-2.5 rounded-xl flex items-center justify-between gap-3 transition-colors cursor-pointer ${
                                        isActive
                                            ? 'bg-blue-500/10 border border-blue-500/30'
                                            : 'hover:bg-slate-50 dark:hover:bg-slate-800/70 border border-transparent'
                                    }`}
                                >
                                    <div className="flex items-center gap-2.5 min-w-0">
                                        <span className="text-base shrink-0">{item.emoji}</span>
                                        <span className="text-xs sm:text-sm text-slate-800 dark:text-slate-200 font-medium">
                                            {item.text}
                                        </span>
                                    </div>
                                    <div className="shrink-0 flex items-center gap-2">
                                        {item.tag && (
                                            <span className="px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-[10px] font-mono uppercase text-slate-500 dark:text-slate-400">
                                                {item.tag}
                                            </span>
                                        )}
                                        {item.date && (
                                            <span className="text-[10px] font-mono text-slate-400 hidden sm:inline">
                                                {item.date}
                                            </span>
                                        )}
                                    </div>
                                </button>
                            );
                        })}
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
