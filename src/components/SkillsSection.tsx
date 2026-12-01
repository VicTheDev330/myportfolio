import { useState } from 'react';
import { motion } from 'motion/react';
import {
  Box,
  Cloud,
  Code2,
  Cpu,
  GitBranch,
  Globe,
  Layers,
  Server,
  Terminal,
} from 'lucide-react';
import { FEATURED_TECH_STRIP, SKILL_CATEGORIES } from '../data/portfolioData';

const TECH_GLYPHS: Record<string, typeof Cloud> = {
  AWS: Cloud,
  Terraform: Layers,
  Docker: Box,
  Ansible: Cpu,
  Jenkins: Server,
  'RHEL Linux': Terminal,
  Nginx: Globe,
  Python: Code2,
  'Git & GitHub': GitBranch,
};

export default function SkillsSection() {
  const [activeCategory, setActiveCategory] = useState<string>('all');

  const visibleCategories =
    activeCategory === 'all'
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((cat) => cat.id === activeCategory);

  return (
    <section
      id="skills"
      className="border-b border-zinc-200/70 bg-zinc-50 py-16 sm:py-20 dark:border-zinc-800/70 dark:bg-[#0A0A0B]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center">
          <p className="text-xs font-semibold tracking-wider text-[#FF5A1F] uppercase">
            Tech Stack
          </p>
          <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-zinc-950 sm:text-3xl dark:text-white">
            Cloud, DevOps &amp; Systems Tooling
          </h2>
        </div>

        {/* Horizontal Icon Strip matching template */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="mt-10 grid grid-cols-3 gap-3 sm:grid-cols-5 lg:grid-cols-9"
        >
          {FEATURED_TECH_STRIP.map((tech) => {
            const Icon = TECH_GLYPHS[tech.name] ?? Terminal;
            return (
              <div
                key={tech.name}
                className="group flex flex-col items-center justify-center rounded-xl border border-zinc-200 bg-white px-3 py-4 text-center transition-all duration-150 hover:-translate-y-0.5 hover:border-[#FF5A1F]/40 dark:border-zinc-800 dark:bg-[#141416] dark:hover:border-[#FF5A1F]/50"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-zinc-100 text-zinc-700 transition-colors duration-150 group-hover:bg-[#FF5A1F]/12 group-hover:text-[#FF5A1F] dark:bg-zinc-800/80 dark:text-zinc-300 dark:group-hover:bg-[#FF5A1F]/15 dark:group-hover:text-[#FF5A1F]">
                  <Icon className="h-5 w-5" />
                </div>
                <span className="mt-2.5 text-xs font-semibold text-zinc-800 dark:text-zinc-200">
                  {tech.name}
                </span>
              </div>
            );
          })}
        </motion.div>

        {/* Interactive Category Filter Controls */}
        <div className="mt-12 flex flex-wrap items-center justify-center gap-1.5 rounded-xl border border-zinc-200 bg-white p-1.5 sm:mx-auto sm:w-fit dark:border-zinc-800 dark:bg-[#141416]">
          <button
            type="button"
            onClick={() => setActiveCategory('all')}
            className={`whitespace-nowrap shrink-0 rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors duration-150 ${
              activeCategory === 'all'
                ? 'bg-[#FF5A1F] text-white'
                : 'text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-white'
            }`}
          >
            All Categories
          </button>
          {SKILL_CATEGORIES.map((category) => (
            <button
              key={category.id}
              type="button"
              onClick={() => setActiveCategory(category.id)}
              className={`whitespace-nowrap shrink-0 rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors duration-150 ${
                activeCategory === category.id
                  ? 'bg-[#FF5A1F] text-white'
                  : 'text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-white'
              }`}
            >
              {category.shortLabel}
            </button>
          ))}
        </div>

        {/* Grouped Skills Grid */}
        <div
          className={`mt-8 grid grid-cols-1 gap-5 ${
            visibleCategories.length === 1
              ? 'mx-auto max-w-2xl'
              : 'md:grid-cols-2 lg:grid-cols-3'
          }`}
        >
          {visibleCategories.map((category) => (
            <div
              key={category.id}
              className="rounded-xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-[#141416]"
            >
              <div className="flex items-center justify-between border-b border-zinc-200/80 pb-3 dark:border-zinc-800">
                <h3 className="font-display text-sm font-bold text-zinc-950 dark:text-white">
                  {category.name}
                </h3>
                <span className="font-mono text-xs text-zinc-500 tabular-nums dark:text-zinc-400">
                  {category.items.length} tools
                </span>
              </div>

              <div className="mt-4 flex flex-wrap gap-2">
                {category.items.map((item) => (
                  <span
                    key={item}
                    className="inline-flex items-center rounded-md border border-zinc-200 bg-zinc-50 px-2.5 py-1.5 text-xs font-medium text-zinc-800 dark:border-zinc-800 dark:bg-[#1B1B1F] dark:text-zinc-200"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
