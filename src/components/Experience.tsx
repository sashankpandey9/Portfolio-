import { motion } from 'framer-motion';
import { Calendar, Cpu, MapPin, Users } from 'lucide-react';
import { EXPERIENCE_ITEMS } from '../data/experience';
import { SectionHeading } from './SectionHeading';

export function Experience() {
  return (
    <section
      id="experience"
      className="py-24 relative border-t border-white/[0.05]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Experience & Leadership"
          title="Ownership beyond coursework."
          description="Representing peers, organizing technical initiatives, and collaborating in multidisciplinary engineering environments."
        />

        <div className="relative max-w-4xl">
          {/* Vertical Spine */}
          <div
            className="absolute left-5 sm:left-6 top-3 bottom-3 w-px bg-gradient-to-b from-indigo-500/60 via-white/15 to-transparent"
            aria-hidden="true"
          />

          <div className="space-y-8">
            {EXPERIENCE_ITEMS.map((item, idx) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  duration: 0.45,
                  delay: idx * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="relative pl-14 sm:pl-16"
              >
                {/* Timeline Node */}
                <div
                  className="absolute left-1 sm:left-2 top-1.5 flex h-8 w-8 items-center justify-center rounded-full border border-indigo-400/40 bg-[#09090b] text-indigo-300 shadow-[0_0_16px_rgba(99,102,241,0.25)]"
                  aria-hidden="true"
                >
                  {item.type === 'technical' ? (
                    <Cpu className="h-3.5 w-3.5" />
                  ) : (
                    <Users className="h-3.5 w-3.5" />
                  )}
                </div>

                <div className="surface-card surface-card-hover rounded-2xl p-6">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
                    <div>
                      <h3 className="font-[family-name:var(--font-display)] text-lg sm:text-xl font-semibold text-zinc-50">
                        {item.role}
                      </h3>
                      <p className="text-sm font-medium text-indigo-300 mt-0.5">
                        {item.organization}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-zinc-400">
                      <span className="inline-flex items-center gap-1.5 rounded-md border border-white/[0.08] bg-zinc-900/80 px-2.5 py-1">
                        <Calendar className="h-3 w-3 text-indigo-400" aria-hidden="true" />
                        {item.period}
                      </span>
                      <span className="inline-flex items-center gap-1 text-zinc-500">
                        <MapPin className="h-3 w-3" aria-hidden="true" />
                        {item.location}
                      </span>
                    </div>
                  </div>

                  <ul className="space-y-2 mt-4">
                    {item.highlights.map((bullet) => (
                      <li
                        key={bullet}
                        className="flex items-start gap-2.5 text-sm text-zinc-300 leading-relaxed"
                      >
                        <span
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-400/80"
                          aria-hidden="true"
                        />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
