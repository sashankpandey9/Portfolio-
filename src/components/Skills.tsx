import { useState } from 'react';
import { motion } from 'framer-motion';
import { Brain, Code2, Cpu, Database, Globe, Wrench } from 'lucide-react';
import { SKILL_CATEGORIES } from '../data/skills';
import type { SkillCategory } from '../types/portfolio';
import { SectionHeading } from './SectionHeading';

const ICON_MAP: Record<SkillCategory['iconName'], typeof Code2> = {
  code: Code2,
  globe: Globe,
  database: Database,
  brain: Brain,
  cpu: Cpu,
  wrench: Wrench,
};

export function Skills() {
  const [selectedId, setSelectedId] = useState<string>('all');

  const visibleCategories =
    selectedId === 'all'
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((cat) => cat.id === selectedId);

  return (
    <section id="skills" className="py-24 relative border-t border-white/[0.05]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Technical Stack"
          title="Tools, languages, and systems I build with."
          description="Grounded in verified coursework, hackathon builds, and open-source repositories."
        />

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter skill categories"
          className="flex flex-wrap gap-2 mb-8"
        >
          <button
            type="button"
            role="tab"
            aria-selected={selectedId === 'all'}
            onClick={() => setSelectedId('all')}
            className={`rounded-lg px-3.5 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
              selectedId === 'all'
                ? 'bg-indigo-500/20 text-indigo-200 border border-indigo-400/40'
                : 'border border-white/[0.08] bg-zinc-900/50 text-zinc-400 hover:text-zinc-200'
            }`}
          >
            All Categories
          </button>
          {SKILL_CATEGORIES.map((category) => (
            <button
              key={category.id}
              type="button"
              role="tab"
              aria-selected={selectedId === category.id}
              onClick={() => setSelectedId(category.id)}
              className={`rounded-lg px-3.5 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                selectedId === category.id
                  ? 'bg-indigo-500/20 text-indigo-200 border border-indigo-400/40'
                  : 'border border-white/[0.08] bg-zinc-900/50 text-zinc-400 hover:text-zinc-200'
              }`}
            >
              {category.title}
            </button>
          ))}
        </div>

        {/* Bento Skill Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {visibleCategories.map((category, idx) => {
            const Icon = ICON_MAP[category.iconName];
            return (
              <motion.div
                key={category.id}
                layout
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.4,
                  delay: idx * 0.05,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="surface-card surface-card-hover rounded-2xl p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-3 mb-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-indigo-400/25 bg-indigo-500/10 text-indigo-300">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <h3 className="font-[family-name:var(--font-display)] text-base font-semibold text-zinc-100">
                      {category.title}
                    </h3>
                  </div>

                  <p className="text-xs text-zinc-400 leading-relaxed mb-5">
                    {category.subtitle}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2">
                  {category.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-md border border-white/[0.08] bg-zinc-950/80 px-2.5 py-1 font-mono text-xs text-zinc-200 hover:border-indigo-400/40 hover:text-indigo-200 transition-colors"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
