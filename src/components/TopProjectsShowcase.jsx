import React, { useState } from 'react';
import projectsData from '../data/projects.json';

const FILTERS = [
    { id: 'all', label: 'All Projects' },
    { id: 'automation', label: 'AI Automation' },
    { id: 'products', label: 'Products & Sites' },
    { id: 'visibility', label: 'AI Visibility & Books' },
];

export default function TopProjectsShowcase() {
    const [activeFilter, setActiveFilter] = useState('all');
    const [expandedId, setExpandedId] = useState(null);

    const allProjects = projectsData.projects || [];
    const visible =
        activeFilter === 'all'
            ? allProjects
            : allProjects.filter((p) => p.category === activeFilter);

    return (
        <div className="space-y-6">
            {/* Filter Controls + Live Timestamp */}
            <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter projects">
                    {FILTERS.map((f) => {
                        const isActive = activeFilter === f.id;
                        const count =
                            f.id === 'all'
                                ? allProjects.length
                                : allProjects.filter((p) => p.category === f.id).length;
                        return (
                            <button
                                key={f.id}
                                type="button"
                                role="tab"
                                aria-selected={isActive}
                                onClick={() => setActiveFilter(f.id)}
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
                <span className="font-mono text-[11px] uppercase tracking-wider text-[#6B7280]">
                    Updated {projectsData.updatedAt}
                </span>
            </div>

            {/* Project Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {visible.map((project, idx) => {
                    const isExpanded = expandedId === project.id;
                    const statusColor = project.statusTone === 'sage' ? '#34D399' : '#E89B2D';
                    return (
                        <div
                            key={project.id}
                            className={`atelier-card atelier-lift rounded-2xl p-6 flex flex-col justify-between gap-5 transition-all ${
                                isExpanded ? 'border-[#E89B2D]/70 bg-[#151820]' : ''
                            }`}
                        >
                            <div className="space-y-3.5">
                                {/* Top Status & Impact Row */}
                                <div className="flex items-center justify-between gap-2 font-mono text-[11px]">
                                    <span
                                        className="inline-flex items-center gap-1.5 font-bold uppercase tracking-wider"
                                        style={{ color: statusColor }}
                                    >
                                        <span
                                            className="w-1.5 h-1.5 rounded-full"
                                            style={{ backgroundColor: statusColor }}
                                        />
                                        {project.status}
                                    </span>
                                    <span className="px-2.5 py-0.5 rounded-md bg-[#0B0C0E] border border-[#23262F] text-[#D1D5DB] font-semibold">
                                        {project.impact}
                                    </span>
                                </div>

                                {/* Title & Category */}
                                <div>
                                    <div className="font-mono text-[10px] uppercase tracking-widest text-[#6B7280] mb-1">
                                        0{idx + 1} · {project.categoryLabel}
                                    </div>
                                    <h3 className="text-lg sm:text-xl font-bold text-[#F2F0EA] tracking-tight leading-snug">
                                        {project.name}
                                    </h3>
                                </div>

                                {/* Summary */}
                                <p className="text-xs sm:text-sm text-[#9CA3AF] leading-relaxed">
                                    {project.summary}
                                </p>

                                {/* Expandable Under-the-Hood Note */}
                                {isExpanded && (
                                    <div className="p-3.5 rounded-xl bg-[#0B0C0E] border border-[#23262F] text-xs text-[#D1D5DB] leading-relaxed">
                                        <div className="font-mono text-[10px] uppercase tracking-widest text-[#E89B2D] mb-1">
                                            How It Works
                                        </div>
                                        {project.details}
                                    </div>
                                )}

                                {/* Stack Pills */}
                                <div className="flex flex-wrap gap-1.5 pt-1">
                                    {project.stack.map((tech) => (
                                        <span
                                            key={tech}
                                            className="px-2.5 py-0.5 rounded bg-[#0D0F13] border border-[#1E2026] font-mono text-[11px] text-[#9CA3AF]"
                                        >
                                            {tech}
                                        </span>
                                    ))}
                                </div>
                            </div>

                            {/* Card Footer Actions */}
                            <div className="pt-3.5 border-t border-[#1E2026] flex items-center justify-between gap-2 text-xs font-mono">
                                <button
                                    type="button"
                                    onClick={() => setExpandedId(isExpanded ? null : project.id)}
                                    className="text-[#9CA3AF] hover:text-[#F2F0EA] transition-colors cursor-pointer"
                                >
                                    {isExpanded ? 'Hide details −' : 'How it works +'}
                                </button>
                                <a
                                    href={project.url}
                                    target={project.external ? '_blank' : undefined}
                                    rel={project.external ? 'noopener noreferrer' : undefined}
                                    className="font-bold text-[#E89B2D] hover:underline inline-flex items-center gap-1"
                                >
                                    <span>{project.urlLabel}</span>
                                    <span aria-hidden="true">{project.external ? '↗' : '→'}</span>
                                </a>
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}
