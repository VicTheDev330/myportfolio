import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ExternalLink,
  GitBranch,
  Github,
  Lock,
  Server,
  Terminal,
  X,
  Zap,
} from 'lucide-react';
import {
  PORTFOLIO_PROFILE,
  PROJECTS,
  type ProjectItem,
} from '../data/portfolioData';

function ProjectArchitecturePreview({ project }: { project: ProjectItem }) {
  if (project.diagramType === 'pipeline') {
    return (
      <div className="relative flex h-full w-full flex-col justify-between bg-gradient-to-br from-zinc-100 via-white to-zinc-100 p-4 text-zinc-900 dark:from-zinc-100 dark:via-zinc-50 dark:to-zinc-200">
        <div className="flex items-center justify-between">
          <span className="font-mono text-[10px] font-semibold tracking-wider text-zinc-500 uppercase">
            IaC + CI/CD Topology
          </span>
          <span className="font-mono text-[10px] font-semibold text-[#FF5A1F]">
            terraform apply
          </span>
        </div>

        <div className="my-auto grid grid-cols-3 items-center gap-2 py-2">
          <div className="rounded-lg border border-zinc-200 bg-white p-2.5 shadow-xs">
            <GitBranch className="h-4 w-4 text-[#FF5A1F]" />
            <p className="mt-1.5 font-display text-[11px] font-bold text-zinc-900">
              Jenkins CI
            </p>
            <p className="font-mono text-[9px] text-zinc-500">GitHub → SSH</p>
          </div>

          <div className="rounded-lg border border-[#FF5A1F]/40 bg-white p-2.5 shadow-xs">
            <Server className="h-4 w-4 text-[#FF5A1F]" />
            <p className="mt-1.5 font-display text-[11px] font-bold text-zinc-900">
              Terraform
            </p>
            <p className="font-mono text-[9px] text-zinc-500">AWS EC2 + SG</p>
          </div>

          <div className="rounded-lg border border-zinc-200 bg-white p-2.5 shadow-xs">
            <Terminal className="h-4 w-4 text-zinc-800" />
            <p className="mt-1.5 font-display text-[11px] font-bold text-zinc-900">
              3 Containers
            </p>
            <p className="font-mono text-[9px] text-zinc-500">WP · DB · Nginx</p>
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-zinc-200 pt-2 font-mono text-[10px] text-zinc-600">
          <span>Nginx Reverse Proxy :80</span>
          <span className="font-semibold text-zinc-900">3 RCA Fixes</span>
        </div>
      </div>
    );
  }

  if (project.diagramType === 'ansible') {
    return (
      <div className="relative flex h-full w-full flex-col justify-between bg-gradient-to-br from-zinc-100 via-white to-zinc-100 p-4 text-zinc-900 dark:from-zinc-100 dark:via-zinc-50 dark:to-zinc-200">
        <div className="flex items-center justify-between">
          <span className="font-mono text-[10px] font-semibold tracking-wider text-zinc-500 uppercase">
            Ansible LEMP Automation
          </span>
          <span className="font-mono text-[10px] font-semibold text-[#FF5A1F]">
            &lt;10 min deploy
          </span>
        </div>

        <div className="my-auto space-y-2 py-2">
          <div className="flex items-center justify-between rounded-lg border border-zinc-200 bg-white px-3 py-2 shadow-xs">
            <div className="flex items-center gap-2">
              <Terminal className="h-3.5 w-3.5 text-[#FF5A1F]" />
              <span className="font-mono text-[10px] font-semibold text-zinc-900">
                ansible-playbook site.yml
              </span>
            </div>
            <span className="font-mono text-[10px] text-emerald-700 font-semibold">
              80% faster
            </span>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <div className="rounded-lg border border-zinc-200 bg-white px-2.5 py-2 shadow-xs">
              <p className="font-display text-[11px] font-bold text-zinc-900">
                LEMP Stack
              </p>
              <p className="font-mono text-[9px] text-zinc-500">
                Nginx · MySQL 10.6 · PHP 8+
              </p>
            </div>
            <div className="rounded-lg border border-zinc-200 bg-white px-2.5 py-2 shadow-xs">
              <div className="flex items-center gap-1">
                <Lock className="h-3 w-3 text-[#FF5A1F]" />
                <p className="font-display text-[11px] font-bold text-zinc-900">
                  SFTP + SSL
                </p>
              </div>
              <p className="font-mono text-[9px] text-zinc-500">
                Isolated · Let&apos;s Encrypt
              </p>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-zinc-200 pt-2 font-mono text-[10px] text-zinc-600">
          <span>3+ Isolated Sites</span>
          <span className="font-semibold text-zinc-900">Reusable Roles</span>
        </div>
      </div>
    );
  }

  return (
    <div className="relative flex h-full w-full flex-col justify-between bg-gradient-to-br from-zinc-100 via-white to-zinc-100 p-4 text-zinc-900 dark:from-zinc-100 dark:via-zinc-50 dark:to-zinc-200">
      <div className="flex items-center justify-between">
        <span className="font-mono text-[10px] font-semibold tracking-wider text-zinc-500 uppercase">
          AWS Scaling &amp; Cost Control
        </span>
        <span className="font-mono text-[10px] font-semibold text-[#FF5A1F]">
          -30% EC2 cost
        </span>
      </div>

      <div className="my-auto grid grid-cols-2 gap-2 py-2">
        <div className="rounded-lg border border-zinc-200 bg-white p-2.5 shadow-xs">
          <div className="flex items-center gap-1.5">
            <Zap className="h-3.5 w-3.5 text-[#FF5A1F]" />
            <p className="font-display text-[11px] font-bold text-zinc-900">
              Lambda Scheduler
            </p>
          </div>
          <p className="mt-1 font-mono text-[9px] text-zinc-500">
            CloudWatch Auto Stop/Start
          </p>
        </div>

        <div className="rounded-lg border border-[#FF5A1F]/40 bg-white p-2.5 shadow-xs">
          <div className="flex items-center gap-1.5">
            <Server className="h-3.5 w-3.5 text-[#FF5A1F]" />
            <p className="font-display text-[11px] font-bold text-zinc-900">
              ASG + ALB
            </p>
          </div>
          <p className="mt-1 font-mono text-[9px] text-zinc-500">
            5+ EC2 · -60% Manual Ops
          </p>
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-zinc-200 pt-2 font-mono text-[10px] text-zinc-600">
        <span>Bash S3 Sync &amp; Disk Check</span>
        <span className="font-semibold text-zinc-900">SNS Alert &gt;80%</span>
      </div>
    </div>
  );
}

export default function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  useEffect(() => {
    if (!selectedProject) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedProject(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedProject]);

  return (
    <section
      id="projects"
      className="border-b border-zinc-200/70 bg-white py-16 sm:py-20 lg:py-24 dark:border-zinc-800/70 dark:bg-[#0E0E10]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Header Row matching template */}
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold tracking-wider text-[#FF5A1F] uppercase">
              Featured Projects
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-zinc-950 sm:text-3xl dark:text-white">
              Selected Infrastructure Work
            </h2>
          </div>

          <a
            href={PORTFOLIO_PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap text-xs font-semibold tracking-wider text-[#FF5A1F] uppercase transition-colors hover:text-[#E04810]"
          >
            <span>View GitHub Profile</span>
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>

        {/* 3-Column Project Cards */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {PROJECTS.map((project, index) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.4,
                delay: index * 0.06,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="group flex flex-col overflow-hidden rounded-xl border border-zinc-200 bg-zinc-50/70 transition-all duration-200 hover:-translate-y-1 hover:border-[#FF5A1F]/45 dark:border-zinc-800 dark:bg-[#141416] dark:hover:border-[#FF5A1F]/50"
            >
              {/* Visual Architecture Preview */}
              <button
                type="button"
                onClick={() => setSelectedProject(project)}
                aria-label={`Inspect architecture details for ${project.title}`}
                className="aspect-[16/10] w-full overflow-hidden border-b border-zinc-200 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#FF5A1F] dark:border-zinc-800"
              >
                <ProjectArchitecturePreview project={project} />
              </button>

              {/* Card Body */}
              <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="font-display text-lg font-bold leading-snug text-zinc-950 dark:text-white">
                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        className="text-left transition-colors hover:text-[#FF5A1F] focus-visible:outline-none focus-visible:underline"
                      >
                        {project.title}
                      </button>
                    </h3>
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      aria-label={`Open ${project.title} details`}
                      className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-zinc-200 bg-white text-zinc-600 transition-colors hover:border-[#FF5A1F] hover:text-[#FF5A1F] dark:border-zinc-800 dark:bg-[#1B1B1F] dark:text-zinc-300 dark:hover:border-[#FF5A1F] dark:hover:text-[#FF5A1F]"
                    >
                      <ArrowUpRight className="h-4 w-4" />
                    </button>
                  </div>

                  <p className="mt-1.5 font-mono text-xs font-medium text-[#FF5A1F]">
                    {project.impactMetric}
                  </p>

                  <p className="mt-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                    {project.summary}
                  </p>
                </div>

                <div className="mt-5 border-t border-zinc-200/80 pt-4 dark:border-zinc-800">
                  <p className="text-xs leading-relaxed text-zinc-500 dark:text-zinc-400">
                    {project.techStack.join(' · ')}
                  </p>

                  <div className="mt-4 flex items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-zinc-900 transition-colors hover:text-[#FF5A1F] dark:text-zinc-100 dark:hover:text-[#FF5A1F]"
                    >
                      <span>Architecture &amp; Impact</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>

                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-600 transition-colors hover:text-[#FF5A1F] dark:text-zinc-400 dark:hover:text-[#FF5A1F]"
                    >
                      <Github className="h-3.5 w-3.5" />
                      <span>GitHub</span>
                    </a>
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Project Detail Modal */}
      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-xs"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-zinc-200 bg-white p-6 shadow-2xl sm:p-8 dark:border-zinc-800 dark:bg-[#141416]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-zinc-200 pb-4 dark:border-zinc-800">
              <div>
                <p className="font-mono text-xs font-semibold text-[#FF5A1F]">
                  {selectedProject.impactMetric}
                </p>
                <h3
                  id="project-modal-title"
                  className="mt-1 font-display text-xl font-bold text-zinc-950 sm:text-2xl dark:text-white"
                >
                  {selectedProject.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-zinc-200 text-zinc-600 transition-colors hover:bg-zinc-100 hover:text-zinc-950 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-800 dark:hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
              {selectedProject.summary}
            </p>

            {/* Architecture Flow Steps */}
            <div className="mt-6">
              <p className="text-xs font-semibold tracking-wider text-zinc-500 uppercase dark:text-zinc-400">
                Pipeline Flow
              </p>
              <div className="mt-2.5 flex flex-wrap items-center gap-2">
                {selectedProject.architectureSteps.map((step, i) => (
                  <div key={step} className="flex items-center gap-2">
                    <span className="rounded-md border border-zinc-200 bg-zinc-50 px-2.5 py-1 font-mono text-xs font-medium text-zinc-800 dark:border-zinc-700 dark:bg-[#1B1B1F] dark:text-zinc-200">
                      {step}
                    </span>
                    {i < selectedProject.architectureSteps.length - 1 && (
                      <ArrowRight className="h-3.5 w-3.5 text-[#FF5A1F]" />
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Implementation & RCA Highlights */}
            <div className="mt-6">
              <p className="text-xs font-semibold tracking-wider text-zinc-500 uppercase dark:text-zinc-400">
                Implementation &amp; Impact
              </p>
              <ul className="mt-3 space-y-2.5">
                {selectedProject.highlights.map((item, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-zinc-700 dark:text-zinc-300"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#FF5A1F]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Footer actions */}
            <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-zinc-200 pt-5 dark:border-zinc-800">
              <p className="text-xs text-zinc-500 dark:text-zinc-400">
                {selectedProject.techStack.join(' · ')}
              </p>
              <a
                href={selectedProject.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-10 shrink-0 items-center gap-2 whitespace-nowrap rounded-lg bg-[#FF5A1F] px-4 text-xs font-semibold text-white transition-colors hover:bg-[#E04810]"
              >
                <Github className="h-4 w-4" />
                <span>View on GitHub</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
