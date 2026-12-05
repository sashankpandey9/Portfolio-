import { motion } from 'framer-motion';
import {
  ArrowRight,
  Code2,
  Download,
  Github,
  Linkedin,
  MapPin,
  Sparkles,
  Terminal,
} from 'lucide-react';
import profileImage from '../assets/profile.jpg';
import { PERSONAL_PROFILE } from '../data/profile';

export function Hero() {
  const scrollToProjects = () => {
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      className="relative min-h-[92vh] flex items-center pt-28 pb-20 overflow-hidden"
    >
      {/* Subtle architectural background */}
      <div
        className="pointer-events-none absolute inset-0 bg-engineering-grid [mask-image:radial-gradient(ellipse_75%_65%_at_50%_30%,#000_55%,transparent_100%)]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -top-32 left-1/2 -translate-x-1/2 h-[420px] w-[780px] rounded-full bg-indigo-600/12 blur-[120px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute top-1/3 right-0 h-[300px] w-[360px] rounded-full bg-sky-500/8 blur-[110px]"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-6xl w-full px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Column: Introduction */}
          <div className="lg:col-span-7 min-w-0 space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="inline-flex items-center gap-2.5 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-3.5 py-1.5 text-xs font-medium text-emerald-300"
            >
              <span className="relative flex h-2 w-2" aria-hidden="true">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
              </span>
              <span>{PERSONAL_PROFILE.availability}</span>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="space-y-3"
            >
              <p className="font-mono text-xs sm:text-sm text-indigo-300/90 tracking-wide">
                {PERSONAL_PROFILE.roleTitle}
              </p>
              <h1 className="font-[family-name:var(--font-display)] text-4xl sm:text-5xl lg:text-[3.5rem] font-bold tracking-tight text-zinc-50 leading-[1.08]">
                Building{' '}
                <span className="bg-gradient-to-r from-indigo-300 via-sky-300 to-zinc-100 bg-clip-text text-transparent">
                  intelligent solutions
                </span>{' '}
                through code.
              </h1>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
              className="max-w-xl text-base sm:text-lg text-zinc-400 leading-relaxed"
            >
              {PERSONAL_PROFILE.heroSummary}
            </motion.p>

            {/* Primary CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-wrap items-center gap-3.5 pt-1"
            >
              <button
                type="button"
                onClick={scrollToProjects}
                className="group inline-flex items-center gap-2 rounded-xl bg-zinc-50 px-5 py-3 text-sm font-semibold text-zinc-950 shadow-[0_0_24px_rgba(255,255,255,0.12)] hover:bg-indigo-100 transition-all cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
              >
                <span>Explore Projects</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </button>

              <a
                href={PERSONAL_PROFILE.resumePath}
                download={PERSONAL_PROFILE.resumeFilename}
                className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-zinc-900/80 px-5 py-3 text-sm font-medium text-zinc-100 hover:border-indigo-400/50 hover:bg-zinc-800/80 transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
              >
                <Download className="h-4 w-4 text-indigo-300" aria-hidden="true" />
                <span>Download Resume</span>
              </a>
            </motion.div>

            {/* Social Profile Links */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.32, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-wrap items-center gap-3 pt-2"
            >
              <span className="text-xs font-mono uppercase tracking-wider text-zinc-500 mr-1">
                Profiles
              </span>
              <a
                href={PERSONAL_PROFILE.links.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub Profile"
                className="inline-flex items-center gap-2 rounded-lg border border-white/[0.08] bg-zinc-900/60 px-3 py-1.5 text-xs font-medium text-zinc-300 hover:text-white hover:border-white/20 transition-colors"
              >
                <Github className="h-3.5 w-3.5" aria-hidden="true" />
                <span>GitHub</span>
              </a>
              <a
                href={PERSONAL_PROFILE.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn Profile"
                className="inline-flex items-center gap-2 rounded-lg border border-white/[0.08] bg-zinc-900/60 px-3 py-1.5 text-xs font-medium text-zinc-300 hover:text-white hover:border-sky-400/40 transition-colors"
              >
                <Linkedin className="h-3.5 w-3.5 text-sky-400" aria-hidden="true" />
                <span>LinkedIn</span>
              </a>
              <a
                href={PERSONAL_PROFILE.links.leetcode}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LeetCode Profile"
                className="inline-flex items-center gap-2 rounded-lg border border-white/[0.08] bg-zinc-900/60 px-3 py-1.5 text-xs font-medium text-zinc-300 hover:text-white hover:border-amber-400/40 transition-colors"
              >
                <Code2 className="h-3.5 w-3.5 text-amber-400" aria-hidden="true" />
                <span>LeetCode</span>
              </a>
            </motion.div>
          </div>

          {/* Right Column: Developer Portrait & Engineering Spec Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 min-w-0"
          >
            <div className="relative mx-auto max-w-md lg:max-w-none">
              {/* Soft border glow */}
              <div
                className="absolute -inset-px rounded-2xl bg-gradient-to-b from-indigo-500/35 via-white/10 to-sky-500/20 blur-[1px]"
                aria-hidden="true"
              />
              <div className="relative rounded-2xl border border-white/10 bg-[#0d0e13]/95 p-4 sm:p-5 shadow-2xl">
                {/* Top IDE-inspired status strip */}
                <div className="flex items-center justify-between pb-3.5 mb-4 border-b border-white/[0.07]">
                  <div className="flex items-center gap-2">
                    <Terminal className="h-3.5 w-3.5 text-indigo-400" aria-hidden="true" />
                    <span className="font-mono text-[11px] text-zinc-400">
                      sashank.profile.ts
                    </span>
                  </div>
                  <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-zinc-400">
                    <MapPin className="h-3 w-3 text-sky-400" aria-hidden="true" />
                    VIT Chennai
                  </span>
                </div>

                {/* Portrait */}
                <div className="relative overflow-hidden rounded-xl border border-white/10 bg-zinc-900 aspect-[4/3]">
                  <img
                    src={profileImage}
                    alt="Portrait of Sashank Sekhar Pandey"
                    className="h-full w-full object-cover object-top"
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-[#09090b]/85 via-transparent to-transparent"
                    aria-hidden="true"
                  />
                  <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between gap-2">
                    <div>
                      <p className="font-[family-name:var(--font-display)] text-base font-semibold text-white">
                        {PERSONAL_PROFILE.name}
                      </p>
                      <p className="text-xs text-zinc-300">
                        Integrated M.Tech CSE · 2024–2029
                      </p>
                    </div>
                    <span className="rounded-md border border-indigo-400/30 bg-indigo-500/20 backdrop-blur-md px-2.5 py-1 font-mono text-xs font-medium text-indigo-200">
                      CGPA 8.84
                    </span>
                  </div>
                </div>

                {/* Structured quick specs */}
                <div className="mt-4 grid grid-cols-2 gap-2.5">
                  <div className="rounded-xl border border-white/[0.07] bg-white/[0.02] p-3">
                    <div className="flex items-center gap-1.5 text-[11px] font-mono text-zinc-500">
                      <Sparkles className="h-3 w-3 text-indigo-400" aria-hidden="true" />
                      <span>Primary Focus</span>
                    </div>
                    <p className="mt-1 text-xs font-medium text-zinc-200">
                      AI Systems &amp; Full-Stack
                    </p>
                  </div>
                  <div className="rounded-xl border border-white/[0.07] bg-white/[0.02] p-3">
                    <div className="flex items-center gap-1.5 text-[11px] font-mono text-zinc-500">
                      <Code2 className="h-3 w-3 text-sky-400" aria-hidden="true" />
                      <span>Core Stack</span>
                    </div>
                    <p className="mt-1 text-xs font-medium text-zinc-200">
                      Java · Python · React · FastAPI
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
