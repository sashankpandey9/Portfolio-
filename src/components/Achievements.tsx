import { motion } from 'framer-motion';
import { Award, BadgeCheck, ExternalLink, ShieldCheck, Trophy } from 'lucide-react';
import { ACHIEVEMENTS, CERTIFICATIONS } from '../data/achievements';
import { SectionHeading } from './SectionHeading';

export function Achievements() {
  return (
    <section
      id="achievements"
      className="py-24 relative border-t border-white/[0.05]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Credentials & Milestones"
          title="Certifications & Achievements"
          description="Verified technical credentials, academic honours, and hackathon milestones."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Certifications Column */}
          <div className="lg:col-span-5 min-w-0 space-y-4">
            <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-zinc-400 mb-2">
              <BadgeCheck className="h-4 w-4 text-indigo-400" aria-hidden="true" />
              <span>Verified Certifications</span>
            </div>

            {CERTIFICATIONS.map((cert, idx) => (
              <motion.div
                key={cert.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.4,
                  delay: idx * 0.07,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="surface-card surface-card-hover rounded-2xl p-5"
              >
                <div className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-indigo-400/25 bg-indigo-500/10 text-indigo-300">
                    <ShieldCheck className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <h3 className="font-[family-name:var(--font-display)] text-base font-semibold text-zinc-100 leading-snug">
                      {cert.title}
                    </h3>
                    <p className="mt-1 text-xs text-zinc-400">{cert.issuer}</p>

                    <div className="mt-3 flex flex-wrap items-center gap-2">
                      <span className="rounded-md border border-white/[0.08] bg-zinc-900 px-2 py-0.5 font-mono text-[11px] text-zinc-300">
                        {cert.date}
                      </span>
                      {cert.credentialId && (
                        <span className="rounded-md border border-indigo-400/25 bg-indigo-500/10 px-2 py-0.5 font-mono text-[11px] text-indigo-200">
                          ID: {cert.credentialId}
                        </span>
                      )}
                    </div>

                    {cert.certificatePdfUrl && (
                      <a
                        href={cert.certificatePdfUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-3 inline-flex items-center gap-1.5 text-xs font-medium text-sky-300 hover:text-sky-200 transition-colors"
                      >
                        <span>View Certificate PDF</span>
                        <ExternalLink className="h-3 w-3" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Achievements Column */}
          <div className="lg:col-span-7 min-w-0 space-y-4">
            <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-zinc-400 mb-2">
              <Trophy className="h-4 w-4 text-amber-400" aria-hidden="true" />
              <span>Honours &amp; Milestones</span>
            </div>

            <div className="grid grid-cols-1 gap-4">
              {ACHIEVEMENTS.map((item, idx) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.4,
                    delay: idx * 0.07,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="surface-card surface-card-hover rounded-2xl p-5"
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="flex items-start gap-3.5">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-amber-400/25 bg-amber-500/10 text-amber-300">
                        <Award className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <div>
                        <h3 className="font-[family-name:var(--font-display)] text-base font-semibold text-zinc-100">
                          {item.title}
                        </h3>
                        <p className="text-xs text-zinc-400 mt-0.5">
                          {item.context} · {item.year}
                        </p>
                      </div>
                    </div>

                    <span className="rounded-full border border-white/[0.08] bg-zinc-900 px-2.5 py-1 font-mono text-[11px] text-zinc-300">
                      {item.badgeText}
                    </span>
                  </div>

                  <p className="mt-3 text-sm text-zinc-300 leading-relaxed">
                    {item.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
