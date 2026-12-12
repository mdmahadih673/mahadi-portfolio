'use client';

import { useState } from 'react';
import { skillsData } from '@/data/skills';
import {
  Layers,
  Server,
  Database,
  ShieldCheck,
  CreditCard,
  Sparkles,
  Code2,
} from 'lucide-react';

const CATEGORY_ICONS = {
  '01': Layers,
  '02': Server,
  '03': Database,
  '04': ShieldCheck,
  '05': CreditCard,
  '06': Sparkles,
};

export default function SkillsSection() {
  const [selectedFilter, setSelectedFilter] = useState('ALL');

  const filterTabs = [
    { label: 'ALL SKILLS', code: 'ALL' },
    { label: 'FRONTEND', code: '01' },
    { label: 'BACKEND', code: '02' },
    { label: 'DATABASE', code: '03' },
    { label: 'AUTH & SECURITY', code: '04' },
    { label: 'PAYMENTS', code: '05' },
    { label: 'AI & TOOLS', code: '06' },
  ];

  const displayedCategories =
    selectedFilter === 'ALL'
      ? skillsData
      : skillsData.filter((c) => c.code === selectedFilter);

  const totalSkillsCount = skillsData.reduce((acc, c) => acc + c.items.length, 0);

  return (
    <section
      id="skills"
      className="relative w-full bg-black text-[#FFFBD4] py-24 md:py-36 px-6 md:px-12 selection:bg-[#A90E02] selection:text-[#FFFBD4] border-t border-[#1F1F1F]"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Index Header */}
        <div data-enter="left" className="flex items-center justify-between border-b border-[#262626] pb-6 mb-16">
          <div className="flex items-center gap-3">
            <span className="w-8 h-[2px] bg-[#A90E02]" />
            <span className="font-mono-code text-xs font-bold tracking-widest text-[#A90E02] uppercase">
              [ 03 / SKILLS ]
            </span>
          </div>
          <span className="font-mono-code text-xs text-[#A8A8A8] uppercase tracking-widest">
            TOOLS &amp; TECHNOLOGIES
          </span>
        </div>

        {/* Heading */}
        <div data-enter="mask" className="mb-14">
          <p className="font-mono-code text-xs tracking-widest text-[#A8A8A8] uppercase mb-4">
            {'// CURRENT TOOLKIT'}
          </p>
          <h2 className="font-display text-5xl sm:text-7xl md:text-8xl text-[#FFFBD4] uppercase tracking-tight leading-[0.9]">
            TOOLS I BUILD WITH
            <br />
            <span className="text-[#A90E02]">AND KEEP LEARNING</span>
          </h2>
          <p className="mt-4 font-editorial text-sm md:text-base text-[#A8A8A8] max-w-2xl">
            Technologies and tools I use while building web projects. Choose an area to explore what I’m learning and applying.
          </p>
        </div>

        {/* Filter Navigation Tabs */}
        <div data-enter="left" className="mb-10 border-b border-[#202020] pb-5">
          <div role="group" aria-label="Filter skills by category" className="flex items-center gap-2 overflow-x-auto pb-3">
            {filterTabs.map((tab) => {
              const isActive = selectedFilter === tab.code;
              return (
                <button
                  key={tab.code}
                  onClick={() => setSelectedFilter(tab.code)}
                  aria-pressed={isActive}
                  className={`snake-hover snake-hover-filter px-4 py-2 font-mono-code text-xs uppercase tracking-wider transition-all duration-200 border ${
                    isActive
                      ? 'bg-[#A90E02] border-[#A90E02] text-[#FFFBD4] font-bold shadow-sm'
                      : 'bg-[#0E0E0E] border-[#262626] text-[#A8A8A8] hover:text-[#FFFBD4] hover:border-[#444444]'
                  }`}
                >
                  <span className="whitespace-nowrap">{tab.label}</span>
                </button>
              );
            })}
          </div>
          <p aria-live="polite" className="mt-2 flex items-center gap-2 font-mono-code text-[11px] text-[#A8A8A8]">
            <Code2 className="h-3.5 w-3.5 text-[#A90E02]" />
            {displayedCategories.reduce((count, category) => count + category.items.length, 0)} technologies shown
            <span className="text-[#555]">/ {totalSkillsCount} total</span>
          </p>
        </div>

        {/* 6 Categorized Panels Grid */}
        <div data-stagger="0.12" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {displayedCategories.map((category) => {
            const IconComponent = CATEGORY_ICONS[category.code] || Layers;

            return (
              <div
                key={category.code}
                className="skill-card relative p-7 bg-[#0B0B0B] border border-[#222222] hover:border-[#A90E02] transition-all duration-300 flex flex-col justify-between group"
              >
                <div>
                  {/* Top Header */}
                  <div className="flex items-center justify-between pb-4 border-b border-[#1C1C1C] mb-6">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-black border border-[#292929] flex items-center justify-center text-[#A90E02] group-hover:border-[#A90E02] transition-colors">
                        <IconComponent className="w-4 h-4" />
                      </div>
                      <span className="font-mono-code text-xs text-[#A8A8A8] tracking-widest">
                        AREA // {category.code}
                      </span>
                    </div>
                    <span className="font-mono-code text-xs text-[#A90E02] font-bold">
                      {category.items.length} MODULES
                    </span>
                  </div>

                  {/* Category Title */}
                  <h3 className="font-display text-2xl md:text-3xl text-[#FFFBD4] uppercase tracking-wide mb-2 group-hover:text-[#A90E02] transition-colors">
                    {category.category}
                  </h3>
                  <p className="font-editorial text-xs text-[#A8A8A8] mb-6 leading-relaxed">
                    {category.summary}
                  </p>

                  {/* Skills List */}
                  <div className="space-y-3">
                    {category.items.map((skill) => (
                      <div
                        key={skill.name}
                        className="p-3 bg-black border border-[#191919] group-hover:border-[#2C2C2C] transition-colors"
                      >
                        <div className="mb-1 flex items-center justify-between gap-2">
                          <span className="font-mono-code text-xs font-bold text-[#FFFBD4]">
                            {skill.name}
                          </span>
                          <span aria-hidden="true" className="h-1.5 w-1.5 shrink-0 bg-[#A90E02]" />
                        </div>
                        <p className="font-editorial text-[11px] text-[#A8A8A8] leading-tight">
                          {skill.description}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Solid Corner Notch Accent */}
                <span className="absolute bottom-0 right-0 w-3 h-3 bg-[#A90E02]" />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
