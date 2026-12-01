import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Award, Download, Github, Linkedin, Mail } from 'lucide-react';
import profileImg from '../assets/profile_new.jpg';
import { PORTFOLIO_PROFILE } from '../data/portfolioData';

export default function HeroSection() {
  const [imgError, setImgError] = useState(false);

  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-zinc-200/70 bg-zinc-50 py-14 sm:py-20 lg:py-24 dark:border-zinc-800/70 dark:bg-[#0A0A0B]"
    >
      {/* Subtle architectural grid & ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-40 dark:opacity-25"
        style={{
          backgroundImage:
            'radial-gradient(circle at 75% 35%, rgba(255, 90, 31, 0.16), transparent 48%)',
        }}
      />

      {/* Faint declarative infra snippet on wide screens matching template mood */}
      <pre
        aria-hidden="true"
        className="pointer-events-none absolute left-6 top-16 hidden select-none font-mono text-[11px] leading-relaxed text-zinc-400/30 xl:block dark:text-zinc-600/35"
      >
{`resource "aws_instance" "prod_node" {
  ami           = "ami-rhel9-cloud"
  instance_type = "t3.medium"
  vpc_security_group_ids = [aws_security_group.web.id]

  tags = {
    ManagedBy = "Terraform"
    Owner     = "VictorJohnson"
  }
}`}
      </pre>

      <div className="relative mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
        {/* Left Column: Typographic Hierarchy & Primary CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-7"
        >
          <p className="mb-3 text-sm font-medium text-zinc-600 dark:text-zinc-400 sm:text-base">
            Hello, I&apos;m
          </p>

          <h1
            className="font-display text-4xl font-extrabold tracking-tight text-zinc-950 sm:text-5xl lg:text-[3.5rem] lg:leading-[1.06] dark:text-white"
            style={{ textWrap: 'balance' }}
          >
            {PORTFOLIO_PROFILE.firstName.toUpperCase()}{' '}
            <span className="text-[#FF5A1F]">
              {PORTFOLIO_PROFILE.lastName.toUpperCase()}
            </span>
          </h1>

          <p className="mt-3 font-display text-sm font-semibold tracking-[0.2em] text-zinc-700 uppercase sm:text-base dark:text-zinc-300">
            {PORTFOLIO_PROFILE.role}
          </p>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-zinc-600 sm:text-[17px] dark:text-zinc-400">
            {PORTFOLIO_PROFILE.heroPitch}
          </p>

          {/* Primary CTAs */}
          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <a
              href="#projects"
              className="inline-flex h-12 shrink-0 items-center gap-2 whitespace-nowrap rounded-lg bg-[#FF5A1F] px-6 text-sm font-semibold text-white transition-all duration-150 hover:bg-[#E04810] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5A1F] focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#0A0A0B]"
            >
              <span>View Projects</span>
              <ArrowRight className="h-4 w-4 shrink-0" />
            </a>

            <a
              href={PORTFOLIO_PROFILE.resumePdfUrl}
              download="Victor_Johnson_Resume.pdf"
              className="inline-flex h-12 shrink-0 items-center gap-2 whitespace-nowrap rounded-lg border border-zinc-300 bg-white px-6 text-sm font-semibold text-zinc-900 transition-colors duration-150 hover:border-zinc-400 hover:bg-zinc-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5A1F] focus-visible:ring-offset-2 dark:border-zinc-700 dark:bg-[#141416] dark:text-zinc-100 dark:hover:border-zinc-500 dark:hover:bg-zinc-800/80 dark:focus-visible:ring-offset-[#0A0A0B]"
            >
              <Download className="h-4 w-4 shrink-0 text-[#FF5A1F]" />
              <span>Download Resume</span>
            </a>
          </div>

          {/* Social Links Row */}
          <div className="mt-8 flex items-center gap-4">
            <span className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
              Connect
            </span>
            <span className="h-px w-6 bg-zinc-300 dark:bg-zinc-700" aria-hidden="true" />
            <div className="flex items-center gap-2.5">
              <a
                href={PORTFOLIO_PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Victor Johnson on GitHub"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-zinc-200 bg-white text-zinc-700 transition-colors duration-150 hover:border-[#FF5A1F] hover:text-[#FF5A1F] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5A1F] dark:border-zinc-800 dark:bg-[#141416] dark:text-zinc-300 dark:hover:border-[#FF5A1F] dark:hover:text-[#FF5A1F]"
              >
                <Github className="h-4 w-4" />
              </a>
              <a
                href={PORTFOLIO_PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Victor Johnson on LinkedIn"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-zinc-200 bg-white text-zinc-700 transition-colors duration-150 hover:border-[#FF5A1F] hover:text-[#FF5A1F] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5A1F] dark:border-zinc-800 dark:bg-[#141416] dark:text-zinc-300 dark:hover:border-[#FF5A1F] dark:hover:text-[#FF5A1F]"
              >
                <Linkedin className="h-4 w-4" />
              </a>
              <a
                href={`mailto:${PORTFOLIO_PROFILE.email}`}
                aria-label="Email Victor Johnson"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-zinc-200 bg-white text-zinc-700 transition-colors duration-150 hover:border-[#FF5A1F] hover:text-[#FF5A1F] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5A1F] dark:border-zinc-800 dark:bg-[#141416] dark:text-zinc-300 dark:hover:border-[#FF5A1F] dark:hover:text-[#FF5A1F]"
              >
                <Mail className="h-4 w-4" />
              </a>
            </div>
          </div>
        </motion.div>

        {/* Right Column: Portrait Showcase with Geometric Accent */}
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          className="relative mx-auto w-full max-w-[380px] lg:col-span-5 lg:max-w-none"
        >
          <div className="relative mx-auto aspect-[4/4.2] max-w-[390px]">
            {/* Template-inspired geometric orange backdrop accent */}
            <div
              aria-hidden="true"
              className="absolute -right-3 -top-3 bottom-6 left-10 rounded-2xl bg-[#FF5A1F] opacity-90 dark:opacity-85"
              style={{
                clipPath: 'polygon(22% 0%, 100% 0%, 72% 100%, 0% 100%)',
              }}
            />

            {/* Subtle architectural ring behind portrait */}
            <div
              aria-hidden="true"
              className="absolute inset-4 rounded-2xl border border-zinc-300/60 dark:border-zinc-700/50"
            />

            {/* Portrait Container */}
            <div className="relative z-10 h-full w-full overflow-hidden rounded-2xl border border-zinc-200 bg-zinc-100 shadow-lg dark:border-zinc-800 dark:bg-[#141416]">
              {!imgError ? (
                <img
                  src={profileImg}
                  alt="Portrait of Victor Johnson, Cloud and DevOps Engineer"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="h-full w-full object-cover object-[42%_22%] scale-[1.08]"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center bg-zinc-900 p-6 text-center">
                  <span className="font-display text-4xl font-bold text-[#FF5A1F]">
                    {PORTFOLIO_PROFILE.initials}
                  </span>
                  <span className="mt-2 text-sm text-zinc-400">
                    {PORTFOLIO_PROFILE.fullName}
                  </span>
                </div>
              )}
              {/* Bottom contrast scrim so the floating badge never clashes */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/35 to-transparent"
              />
            </div>

            {/* Credential Callout Card (matching template's right-edge stat box) */}
            <div className="absolute -bottom-4 right-3 z-20 rounded-xl border border-zinc-200 bg-white/95 px-4 py-3 shadow-md backdrop-blur-sm sm:-right-4 dark:border-zinc-800 dark:bg-[#141416]/95">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#FF5A1F]/12 text-[#FF5A1F]">
                  <Award className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-display text-base font-bold leading-tight text-zinc-950 tabular-nums dark:text-white">
                    RHCSA Certified
                  </p>
                  <p className="text-xs font-medium text-zinc-500 tabular-nums dark:text-zinc-400">
                    96/100 RHELX Score
                  </p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
