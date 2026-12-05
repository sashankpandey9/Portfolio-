import { motion } from 'framer-motion';
import { ExternalLink, GitFork, Github, Lock, Sparkles } from 'lucide-react';
import { PROJECTS } from '../data/projects';
import { ProjectIllustration } from './ProjectIllustrations';
import { SectionHeading } from './SectionHeading';

export function Projects() {
  return (
    <section id="projects" className="py-24 relative border-t border-white/[0.05]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Featured Projects"
          title="Systems and products built from real problems."
          description="Each project highlights the problem addressed, my exact engineering contribution, and verified deployment or source links."
        />

        <div className="space-y-8">
          {PROJECTS.map((project, idx) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.5,
                delay: idx * 0.05,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="surface-card surface-card-hover rounded-2xl p-6 sm:p-8"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
                {/* Visual Preview Column */}
                <div
                  className={`lg:col-span-5 min-w-0 ${
                    idx % 2 === 1 ? 'lg:order-2' : ''
                  }`}
                >
                  <ProjectIllustration type={project.visualType} />
                </div>

                {/* Project Engineering Details */}
                <div
                  className={`lg:col-span-7 min-w-0 flex flex-col justify-between ${
                    idx % 2 === 1 ? 'lg:order-1' : ''
                  }`}
                >
                  <div>
                    {/* Metadata Badges */}
                    <div className="flex flex-wrap items-center gap-2 mb-3">
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-indigo-400/25 bg-indigo-500/10 px-3 py-1 font-mono text-[11px] font-medium text-indigo-300">
                        <Sparkles className="h-3 w-3" aria-hidden="true" />
                        {project.eventOrContext}
                      </span>

                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 font-mono text-[11px] ${
                          project.isCollaborativeFork
                            ? 'border-violet-400/30 bg-violet-500/10 text-violet-300'
                            : 'border-white/10 bg-zinc-900 text-zinc-300'
                        }`}
                      >
                        {project.isCollaborativeFork && (
                          <GitFork className="h-3 w-3" aria-hidden="true" />
                        )}
                        {project.ownershipLabel}
                      </span>
                    </div>

                    <h3 className="font-[family-name:var(--font-display)] text-2xl sm:text-3xl font-semibold tracking-tight text-zinc-50">
                      {project.title}
                      <span className="block sm:inline sm:ml-2 text-base sm:text-lg font-normal text-zinc-400">
                        — {project.tagline}
                      </span>
                    </h3>

                    {project.forkSourceLabel && (
                      <p className="mt-1.5 font-mono text-xs text-violet-300/80">
                        {project.forkSourceLabel} · Built collaboratively during SolvaThon
                      </p>
                    )}

                    <p className="mt-3.5 text-sm sm:text-base text-zinc-300 leading-relaxed">
                      {project.description}
                    </p>

                    {/* Problem Statement */}
                    <div className="mt-4 rounded-xl border border-white/[0.06] bg-white/[0.02] p-3.5">
                      <p className="font-mono text-[11px] uppercase tracking-wider text-zinc-500 mb-1">
                        Problem Solved
                      </p>
                      <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
                        {project.problemSolved}
                      </p>
                    </div>

                    {/* Technical Contributions */}
                    <div className="mt-4">
                      <p className="font-mono text-[11px] uppercase tracking-wider text-zinc-500 mb-2">
                        Technical Contribution
                      </p>
                      <ul className="space-y-1.5">
                        {project.contributions.map((point) => (
                          <li
                            key={point}
                            className="flex items-start gap-2.5 text-xs sm:text-sm text-zinc-300/95 leading-relaxed"
                          >
                            <span
                              className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-400"
                              aria-hidden="true"
                            />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Stack & Action Links */}
                  <div className="mt-6 pt-5 border-t border-white/[0.07] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="flex flex-wrap gap-1.5">
                      {project.stack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border border-white/[0.08] bg-zinc-950/90 px-2.5 py-1 font-mono text-[11px] text-zinc-300"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                      {project.githubUrl ? (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-zinc-900 px-3.5 py-2 text-xs font-medium text-zinc-200 hover:border-white/30 hover:text-white transition-colors"
                        >
                          <Github className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Source Code</span>
                        </a>
                      ) : (
                        <span className="inline-flex items-center gap-1.5 rounded-lg border border-white/[0.07] bg-zinc-900/50 px-3 py-2 font-mono text-[11px] text-zinc-500">
                          <Lock className="h-3 w-3" aria-hidden="true" />
                          <span>Internal Hackathon Build</span>
                        </span>
                      )}

                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-lg border border-indigo-400/35 bg-indigo-500/15 px-3.5 py-2 text-xs font-medium text-indigo-200 hover:bg-indigo-500/25 hover:text-white transition-colors"
                        >
                          <span>Live Demo</span>
                          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
