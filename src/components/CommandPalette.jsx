import React, { useState, useEffect, useMemo, useRef } from 'react';

const CORE_PAGES = [
    { title: 'Overview / Home', url: '/', group: 'Pages', tag: 'Home' },
    { title: 'AI News Takes & Build Notes', url: '/#field-notes', group: 'Pages', tag: 'Live' },
    { title: 'Top Projects & Active Builds', url: '/#projects', group: 'Pages', tag: 'Projects' },
    { title: 'Now — What I Am Working On & Top Projects', url: '/now', group: 'Pages', tag: 'Now' },
    { title: 'All Essays & Interactive Labs', url: '/blog', group: 'Pages', tag: 'Blog' },
    { title: 'Book — The Question Engine (From Keywords to ChatGPT)', url: '/book#the-question-engine', group: 'Pages', tag: 'Book' },
    { title: 'Book — Be Found on AI', url: '/book#be-found-on-ai', group: 'Pages', tag: 'Book' },
    { title: 'Applied AI Marketing Lab', url: '/ai', group: 'Pages', tag: 'Sandbox' },
    { title: 'About Me', url: '/know-me', group: 'Pages', tag: 'About' },
    { title: 'Selected Case Studies', url: '/case-studies', group: 'Pages', tag: 'Cases' },
    { title: 'Uses & AI Stack', url: '/uses', group: 'Pages', tag: 'Stack' },
    { title: 'Revenue Engineering Growth Calculator', url: '/growth', group: 'Pages', tag: 'Tool' },
];

export default function CommandPalette({ posts = [] }) {
    const [open, setOpen] = useState(false);
    const [query, setQuery] = useState('');
    const [selectedIdx, setSelectedIdx] = useState(0);
    const inputRef = useRef(null);

    useEffect(() => {
        const onKeyDown = (e) => {
            if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
                e.preventDefault();
                setOpen((prev) => !prev);
            } else if (e.key === 'Escape') {
                setOpen(false);
            }
        };
        const onCustomOpen = () => setOpen(true);

        window.addEventListener('keydown', onKeyDown);
        window.addEventListener('open-command-palette', onCustomOpen);
        return () => {
            window.removeEventListener('keydown', onKeyDown);
            window.removeEventListener('open-command-palette', onCustomOpen);
        };
    }, []);

    useEffect(() => {
        if (open) {
            setQuery('');
            setSelectedIdx(0);
            setTimeout(() => inputRef.current?.focus(), 20);
        }
    }, [open]);

    const items = useMemo(() => {
        const postItems = posts.map((p) => ({
            title: p.title,
            url: `/blog/${p.slug}/`,
            group: 'Essays',
            tag: p.date || 'Post',
        }));
        const all = [...CORE_PAGES, ...postItems];
        const q = query.trim().toLowerCase();
        if (!q) return all.slice(0, 14);
        return all
            .filter(
                (it) =>
                    it.title.toLowerCase().includes(q) ||
                    it.group.toLowerCase().includes(q) ||
                    it.tag.toLowerCase().includes(q)
            )
            .slice(0, 14);
    }, [posts, query]);

    useEffect(() => {
        setSelectedIdx(0);
    }, [query]);

    if (!open) return null;

    const handleKeyNav = (e) => {
        if (e.key === 'ArrowDown') {
            e.preventDefault();
            setSelectedIdx((i) => Math.min(items.length - 1, i + 1));
        } else if (e.key === 'ArrowUp') {
            e.preventDefault();
            setSelectedIdx((i) => Math.max(0, i - 1));
        } else if (e.key === 'Enter' && items[selectedIdx]) {
            e.preventDefault();
            window.location.href = items[selectedIdx].url;
        }
    };

    return (
        <div
            className="fixed inset-0 z-[100] bg-black/75 backdrop-blur-sm flex items-start justify-center pt-[12vh] px-4"
            onClick={() => setOpen(false)}
            role="dialog"
            aria-modal="true"
            aria-label="Command Palette"
        >
            <div
                className="w-full max-w-xl rounded-2xl bg-[#121419] border border-[#2C303C] shadow-2xl overflow-hidden"
                onClick={(e) => e.stopPropagation()}
            >
                <div className="flex items-center gap-3 px-4 py-3.5 border-b border-[#23262F]">
                    <span className="font-mono text-xs font-bold text-[#E89B2D]">&gt;_</span>
                    <input
                        ref={inputRef}
                        type="text"
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        onKeyDown={handleKeyNav}
                        placeholder="Search 33 essays, AI labs, or jump to a page..."
                        className="flex-1 bg-transparent text-sm text-[#F2F0EA] placeholder-[#6B7280] outline-none"
                    />
                    <button
                        type="button"
                        onClick={() => setOpen(false)}
                        className="px-2 py-0.5 rounded bg-[#0B0C0E] border border-[#23262F] font-mono text-[11px] text-[#9CA3AF] hover:text-[#F2F0EA] cursor-pointer"
                    >
                        ESC
                    </button>
                </div>

                <div className="max-h-[55vh] overflow-y-auto p-2 space-y-1">
                    {items.length === 0 ? (
                        <div className="py-8 text-center text-xs font-mono text-[#6B7280]">
                            No matching pages or essays.
                        </div>
                    ) : (
                        items.map((item, idx) => {
                            const active = idx === selectedIdx;
                            return (
                                <a
                                    key={`${item.url}-${idx}`}
                                    href={item.url}
                                    onMouseEnter={() => setSelectedIdx(idx)}
                                    className={`flex items-center justify-between gap-3 px-3 py-2.5 rounded-xl text-sm transition-colors ${
                                        active
                                            ? 'bg-[#E89B2D]/15 text-[#F2F0EA] border border-[#E89B2D]/40'
                                            : 'text-[#D1D5DB] hover:bg-[#1A1D24] border border-transparent'
                                    }`}
                                >
                                    <span className="truncate font-medium">{item.title}</span>
                                    <span className="shrink-0 font-mono text-[11px] text-[#9CA3AF]">
                                        {item.group === 'Pages' ? item.tag : item.tag}
                                    </span>
                                </a>
                            );
                        })
                    )}
                </div>

                <div className="px-4 py-2.5 border-t border-[#23262F] bg-[#0D0F13] flex items-center justify-between text-[11px] font-mono text-[#6B7280]">
                    <span>↑↓ navigate · ↵ open</span>
                    <span className="text-[#34D399]">STEVE GIBSON // ATELIER</span>
                </div>
            </div>
        </div>
    );
}
