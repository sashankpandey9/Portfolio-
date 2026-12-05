import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  Check,
  Code2,
  Copy,
  Github,
  Linkedin,
  Mail,
  Send,
} from 'lucide-react';
import { PERSONAL_PROFILE } from '../data/profile';

export function Contact() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PERSONAL_PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback: open mailto if clipboard API is restricted
      window.location.href = PERSONAL_PROFILE.links.email;
    }
  };

  return (
    <section
      id="contact"
      className="py-24 relative border-t border-white/[0.05] overflow-hidden"
    >
      <div
        className="pointer-events-none absolute bottom-0 left-1/2 -translate-x-1/2 h-[280px] w-[620px] rounded-full bg-indigo-600/10 blur-[110px]"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="surface-card rounded-3xl p-8 sm:p-12 relative overflow-hidden"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 min-w-0 space-y-5">
              <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-indigo-400">
                <span className="h-px w-5 bg-indigo-500/70" aria-hidden="true" />
                <span>Get In Touch</span>
              </div>

              <h2 className="font-[family-name:var(--font-display)] text-3xl sm:text-4xl font-semibold tracking-tight text-zinc-50 leading-tight">
                Have an opportunity or an interesting idea? Let&apos;s connect.
              </h2>

              <p className="text-base text-zinc-400 leading-relaxed max-w-xl">
                I&apos;m actively seeking Software Engineering and AI Engineering
                internships, as well as collaborative builds where strong backend
                fundamentals and practical AI matter.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  href={PERSONAL_PROFILE.links.email}
                  className="inline-flex items-center gap-2 rounded-xl bg-zinc-50 px-5 py-3 text-sm font-semibold text-zinc-950 hover:bg-indigo-100 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  <span>Send an Email</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex max-w-full items-center gap-2 rounded-xl border border-white/15 bg-zinc-900/90 px-4 py-3 font-mono text-xs text-zinc-200 hover:border-indigo-400/50 hover:text-white transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 shrink-0 text-emerald-400" aria-hidden="true" />
                      <span className="text-emerald-300">Copied Email</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5 shrink-0 text-zinc-400" aria-hidden="true" />
                      <span className="truncate">{PERSONAL_PROFILE.email}</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="lg:col-span-5 min-w-0 space-y-3">
              <a
                href={PERSONAL_PROFILE.links.email}
                className="flex items-center justify-between rounded-xl border border-white/[0.08] bg-zinc-950/70 p-4 hover:border-indigo-400/40 transition-colors group"
              >
                <div className="flex items-center gap-3">
                  <Mail className="h-5 w-5 text-indigo-400" aria-hidden="true" />
                  <div>
                    <p className="text-sm font-medium text-zinc-100">Email</p>
                    <p className="font-mono text-xs text-zinc-400">
                      {PERSONAL_PROFILE.email}
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 text-zinc-500 group-hover:text-zinc-200 transition-colors" />
              </a>

              <a
                href={PERSONAL_PROFILE.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-xl border border-white/[0.08] bg-zinc-950/70 p-4 hover:border-sky-400/40 transition-colors group"
              >
                <div className="flex items-center gap-3">
                  <Linkedin className="h-5 w-5 text-sky-400" aria-hidden="true" />
                  <div>
                    <p className="text-sm font-medium text-zinc-100">LinkedIn</p>
                    <p className="font-mono text-xs text-zinc-400">
                      sashank-sekhar-pandey
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 text-zinc-500 group-hover:text-zinc-200 transition-colors" />
              </a>

              <a
                href={PERSONAL_PROFILE.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-xl border border-white/[0.08] bg-zinc-950/70 p-4 hover:border-white/25 transition-colors group"
              >
                <div className="flex items-center gap-3">
                  <Github className="h-5 w-5 text-zinc-200" aria-hidden="true" />
                  <div>
                    <p className="text-sm font-medium text-zinc-100">GitHub</p>
                    <p className="font-mono text-xs text-zinc-400">
                      github.com/{PERSONAL_PROFILE.githubUsername}
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 text-zinc-500 group-hover:text-zinc-200 transition-colors" />
              </a>

              <a
                href={PERSONAL_PROFILE.links.leetcode}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-xl border border-white/[0.08] bg-zinc-950/70 p-4 hover:border-amber-400/40 transition-colors group"
              >
                <div className="flex items-center gap-3">
                  <Code2 className="h-5 w-5 text-amber-400" aria-hidden="true" />
                  <div>
                    <p className="text-sm font-medium text-zinc-100">LeetCode</p>
                    <p className="font-mono text-xs text-zinc-400">
                      @{PERSONAL_PROFILE.leetcodeUsername}
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 text-zinc-500 group-hover:text-zinc-200 transition-colors" />
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
