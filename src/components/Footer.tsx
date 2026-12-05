import { Code2, Github, Linkedin, Mail } from 'lucide-react';
import { NAV_ITEMS, PERSONAL_PROFILE } from '../data/profile';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/[0.07] bg-[#070709] py-10">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-3">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/15 bg-zinc-900 font-[family-name:var(--font-display)] text-xs font-bold text-zinc-100">
            {PERSONAL_PROFILE.monogram}
          </span>
          <div>
            <p className="text-sm font-medium text-zinc-200">
              {PERSONAL_PROFILE.name}
            </p>
            <p className="font-mono text-[11px] text-zinc-500">
              VIT Chennai · Kolkata, India
            </p>
          </div>
        </div>

        <nav aria-label="Footer Navigation" className="flex flex-wrap justify-center gap-x-5 gap-y-2">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className="text-xs text-zinc-400 hover:text-zinc-100 transition-colors"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={PERSONAL_PROFILE.links.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/[0.08] bg-zinc-900/70 text-zinc-400 hover:text-white hover:border-white/20 transition-colors"
          >
            <Github className="h-4 w-4" aria-hidden="true" />
          </a>
          <a
            href={PERSONAL_PROFILE.links.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/[0.08] bg-zinc-900/70 text-zinc-400 hover:text-sky-300 hover:border-sky-400/30 transition-colors"
          >
            <Linkedin className="h-4 w-4" aria-hidden="true" />
          </a>
          <a
            href={PERSONAL_PROFILE.links.leetcode}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LeetCode"
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/[0.08] bg-zinc-900/70 text-zinc-400 hover:text-amber-300 hover:border-amber-400/30 transition-colors"
          >
            <Code2 className="h-4 w-4" aria-hidden="true" />
          </a>
          <a
            href={PERSONAL_PROFILE.links.email}
            aria-label="Email"
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/[0.08] bg-zinc-900/70 text-zinc-400 hover:text-indigo-300 hover:border-indigo-400/30 transition-colors"
          >
            <Mail className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 mt-6 pt-6 border-t border-white/[0.05] text-center">
        <p className="font-mono text-[11px] text-zinc-500">
          © {year} {PERSONAL_PROFILE.name}. Built with React, TypeScript, Tailwind CSS &amp; Framer Motion.
        </p>
      </div>
    </footer>
  );
}
