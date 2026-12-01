import { motion } from 'motion/react';
import {
  Award,
  Briefcase,
  CheckCircle2,
  Cloud,
  GitBranch,
  GraduationCap,
  Mail,
  MapPin,
  ShieldCheck,
  Terminal,
  Trophy,
  User,
} from 'lucide-react';
import {
  ACHIEVEMENT,
  CAPABILITIES,
  CERTIFICATIONS,
  EDUCATION,
  EXPERIENCE,
  PORTFOLIO_PROFILE,
  QUICK_FACTS,
} from '../data/portfolioData';

const FACT_ICONS = {
  user: User,
  briefcase: Briefcase,
  mail: Mail,
  'map-pin': MapPin,
  award: Award,
  'check-circle': CheckCircle2,
};

const CAPABILITY_ICONS = {
  cloud: Cloud,
  'git-branch': GitBranch,
  shield: ShieldCheck,
  terminal: Terminal,
};

export default function AboutSection() {
  return (
    <section
      id="about"
      className="border-b border-zinc-200/70 bg-white py-16 sm:py-20 lg:py-24 dark:border-zinc-800/70 dark:bg-[#0E0E10]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Part 1: About Me Split */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12"
        >
          {/* Left: Bio */}
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold tracking-wider text-[#FF5A1F] uppercase">
              About Me
            </p>
            <h2
              className="mt-2 font-display text-2xl font-bold tracking-tight text-zinc-950 sm:text-3xl dark:text-white"
              style={{ textWrap: 'balance' }}
            >
              {PORTFOLIO_PROFILE.aboutHeadline}
            </h2>
            <div className="mt-4 space-y-3.5 text-[15px] leading-relaxed text-zinc-600 dark:text-zinc-400">
              {PORTFOLIO_PROFILE.aboutBio.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            {/* Clean signature accent matching template */}
            <p className="mt-6 font-display text-lg font-semibold italic tracking-tight text-[#FF5A1F]">
              — {PORTFOLIO_PROFILE.fullName}
            </p>
          </div>

          {/* Right: 2x3 Quick Info Grid */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
            {QUICK_FACTS.map((fact) => {
              const Icon = FACT_ICONS[fact.icon];
              return (
                <div
                  key={fact.label}
                  className="flex items-center gap-3.5 rounded-xl border border-zinc-200 bg-zinc-50/70 p-4 transition-colors duration-150 hover:border-zinc-300 dark:border-zinc-800 dark:bg-[#141416] dark:hover:border-zinc-700"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#FF5A1F]/12 text-[#FF5A1F]">
                    <Icon className="h-4 w-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
                      {fact.label}
                    </p>
                    {fact.href ? (
                      <a
                        href={fact.href}
                        className="mt-0.5 block truncate text-sm font-semibold text-zinc-900 hover:text-[#FF5A1F] dark:text-zinc-100 dark:hover:text-[#FF5A1F]"
                      >
                        {fact.value}
                      </a>
                    ) : (
                      <p className="mt-0.5 truncate text-sm font-semibold text-zinc-900 tabular-nums dark:text-zinc-100">
                        {fact.value}
                      </p>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </motion.div>

        {/* Part 2: Core Capabilities ("What I Do" 4-column row matching template) */}
        <div className="mt-16 border-t border-zinc-200/80 pt-16 dark:border-zinc-800/80">
          <div className="text-center">
            <p className="text-xs font-semibold tracking-wider text-[#FF5A1F] uppercase">
              What I Do
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-zinc-950 sm:text-3xl dark:text-white">
              Core Capabilities
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {CAPABILITIES.map((cap, index) => {
              const Icon = CAPABILITY_ICONS[cap.iconName];
              return (
                <motion.div
                  key={cap.id}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.35,
                    delay: index * 0.05,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="group rounded-xl border border-zinc-200 bg-zinc-50/70 p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#FF5A1F]/40 dark:border-zinc-800 dark:bg-[#141416] dark:hover:border-[#FF5A1F]/50"
                >
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[#FF5A1F]/25 bg-[#FF5A1F]/10 text-[#FF5A1F] transition-colors duration-200 group-hover:bg-[#FF5A1F] group-hover:text-white">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 font-display text-base font-bold text-zinc-950 dark:text-white">
                    {cap.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                    {cap.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Part 3: Experience, Certifications, Education & Achievement */}
        <div className="mt-16 border-t border-zinc-200/80 pt-16 dark:border-zinc-800/80">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* Left (7 cols): Work Experience & RHELX Achievement */}
            <div className="space-y-8 lg:col-span-7">
              <div>
                <p className="text-xs font-semibold tracking-wider text-[#FF5A1F] uppercase">
                  Experience
                </p>
                <div className="mt-3 rounded-xl border border-zinc-200 bg-zinc-50/70 p-6 dark:border-zinc-800 dark:bg-[#141416]">
                  <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-zinc-200 pb-4 dark:border-zinc-800">
                    <div>
                      <h3 className="font-display text-lg font-bold text-zinc-950 dark:text-white">
                        {EXPERIENCE.role}
                      </h3>
                      <p className="text-sm font-medium text-[#FF5A1F]">
                        {EXPERIENCE.company}
                      </p>
                    </div>
                    <span className="font-mono text-xs font-medium text-zinc-500 tabular-nums dark:text-zinc-400">
                      {EXPERIENCE.period}
                    </span>
                  </div>

                  <ul className="mt-4 space-y-2.5">
                    {EXPERIENCE.bullets.map((bullet, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2.5 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-sm bg-[#FF5A1F]"
                        />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* RHELX Achievement */}
              <div className="rounded-xl border border-zinc-200 bg-zinc-50/70 p-6 dark:border-zinc-800 dark:bg-[#141416]">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div className="flex items-start gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#FF5A1F]/12 text-[#FF5A1F]">
                      <Trophy className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold tracking-wider text-[#FF5A1F] uppercase">
                        Achievement
                      </p>
                      <h3 className="mt-0.5 font-display text-base font-bold text-zinc-950 dark:text-white">
                        {ACHIEVEMENT.title}
                      </h3>
                    </div>
                  </div>
                  <span className="font-mono text-sm font-bold text-[#FF5A1F] tabular-nums">
                    {ACHIEVEMENT.score}
                  </span>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                  {ACHIEVEMENT.summary}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                  {ACHIEVEMENT.highlights[0]}
                </p>
              </div>
            </div>

            {/* Right (5 cols): Certifications & Education */}
            <div className="space-y-8 lg:col-span-5">
              {/* Certifications */}
              <div>
                <p className="text-xs font-semibold tracking-wider text-[#FF5A1F] uppercase">
                  Certifications
                </p>
                <div className="mt-3 divide-y divide-zinc-200 rounded-xl border border-zinc-200 bg-zinc-50/70 dark:divide-zinc-800 dark:border-zinc-800 dark:bg-[#141416]">
                  {CERTIFICATIONS.map((cert) => (
                    <div key={cert.title} className="p-4 sm:p-5">
                      <div className="flex items-start gap-3">
                        <Award className="mt-0.5 h-4 w-4 shrink-0 text-[#FF5A1F]" />
                        <div>
                          <h3 className="font-display text-sm font-bold text-zinc-950 dark:text-white">
                            {cert.title}
                          </h3>
                          <p className="mt-0.5 text-xs font-medium text-zinc-500 dark:text-zinc-400">
                            {cert.issuer} · <span className="font-mono tabular-nums">{cert.detail}</span>
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Education */}
              <div>
                <p className="text-xs font-semibold tracking-wider text-[#FF5A1F] uppercase">
                  Education
                </p>
                <div className="mt-3 divide-y divide-zinc-200 rounded-xl border border-zinc-200 bg-zinc-50/70 dark:divide-zinc-800 dark:border-zinc-800 dark:bg-[#141416]">
                  {EDUCATION.map((edu) => (
                    <div key={edu.degree} className="p-4 sm:p-5">
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex items-start gap-3">
                          <GraduationCap className="mt-0.5 h-4 w-4 shrink-0 text-[#FF5A1F]" />
                          <div>
                            <h3 className="font-display text-sm font-bold text-zinc-950 dark:text-white">
                              {edu.degree}
                            </h3>
                            <p className="mt-0.5 text-xs text-zinc-600 dark:text-zinc-400">
                              {edu.institution}
                            </p>
                          </div>
                        </div>
                        <span className="shrink-0 font-mono text-xs text-zinc-500 tabular-nums dark:text-zinc-400">
                          {edu.period}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
