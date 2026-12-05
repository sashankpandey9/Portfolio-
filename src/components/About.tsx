import { motion } from 'framer-motion';
import { Award, Compass, GraduationCap, MapPin } from 'lucide-react';
import { EDUCATION_ITEMS, PERSONAL_PROFILE } from '../data/profile';
import { SectionHeading } from './SectionHeading';

export function About() {
  return (
    <section id="about" className="py-24 relative border-t border-white/[0.05]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="About"
          title="Engineering with curiosity, rigour, and purpose."
          description="From algorithmic foundations in Java and C++ to building GraphRAG assistants and full-stack web tools."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Narrative */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7 min-w-0 space-y-5"
          >
            {PERSONAL_PROFILE.aboutParagraphs.map((paragraph, idx) => (
              <p
                key={idx}
                className="text-base text-zinc-300/90 leading-relaxed"
              >
                {paragraph}
              </p>
            ))}

            {/* Areas of Interest */}
            <div className="pt-4">
              <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-zinc-400 mb-3">
                <Compass className="h-3.5 w-3.5 text-indigo-400" aria-hidden="true" />
                <span>Engineering Interests</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {PERSONAL_PROFILE.interests.map((interest) => (
                  <span
                    key={interest}
                    className="rounded-lg border border-white/[0.08] bg-zinc-900/70 px-3 py-1.5 text-xs font-medium text-zinc-300"
                  >
                    {interest}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Education Cards */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 min-w-0 space-y-4"
          >
            {EDUCATION_ITEMS.map((edu, index) => (
              <div
                key={edu.institution}
                className={`surface-card surface-card-hover rounded-2xl p-6 ${
                  index === 0 ? 'border-indigo-500/25' : ''
                }`}
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-indigo-400/25 bg-indigo-500/10 text-indigo-300">
                      {index === 0 ? (
                        <GraduationCap className="h-5 w-5" aria-hidden="true" />
                      ) : (
                        <Award className="h-5 w-5" aria-hidden="true" />
                      )}
                    </div>
                    <div>
                      <h3 className="font-[family-name:var(--font-display)] text-base font-semibold text-zinc-100">
                        {edu.institution}
                      </h3>
                      <p className="text-xs font-mono text-zinc-400 mt-0.5">
                        {edu.period}
                      </p>
                    </div>
                  </div>
                </div>

                <p className="mt-4 text-sm text-zinc-300 font-medium">
                  {edu.degree}
                </p>

                <div className="mt-4 pt-3.5 border-t border-white/[0.07] flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="inline-flex items-center gap-1.5 text-zinc-400">
                    <MapPin className="h-3.5 w-3.5 text-zinc-500" aria-hidden="true" />
                    {edu.location}
                  </span>
                  <span className="rounded-md border border-indigo-400/25 bg-indigo-500/10 px-2.5 py-1 font-mono font-medium text-indigo-200">
                    {edu.scoreLabel}: {edu.scoreValue}
                  </span>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
