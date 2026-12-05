import {
  Activity,
  Bot,
  Database,
  FileCheck2,
  GitBranch,
  Layers,
  MapPin,
  ShieldCheck,
  Waves,
} from 'lucide-react';
import type { ProjectVisualType } from '../types/portfolio';

export function ProjectIllustration({ type }: { type: ProjectVisualType }) {
  if (type === 'nirmansetu') {
    return (
      <div className="relative h-full w-full min-h-[250px] rounded-xl border border-white/[0.08] bg-[#0b0c10] p-4 sm:p-5 overflow-hidden flex flex-col justify-between">
        <div
          className="pointer-events-none absolute inset-0 bg-dot-matrix opacity-55"
          aria-hidden="true"
        />
        <div className="relative z-10 flex items-center justify-between text-[11px] font-mono text-zinc-400">
          <span className="inline-flex items-center gap-1.5 text-indigo-300">
            <Layers className="h-3.5 w-3.5" aria-hidden="true" />
            Hybrid GraphRAG Pipeline
          </span>
          <span className="rounded border border-emerald-500/30 bg-emerald-500/10 px-2 py-0.5 text-emerald-300">
            Zero-Retention
          </span>
        </div>

        {/* Architecture Flow */}
        <div className="relative z-10 my-4 space-y-2.5">
          <div className="flex items-center justify-between gap-2 rounded-lg border border-white/10 bg-zinc-900/90 px-3 py-2">
            <span className="font-mono text-[11px] text-zinc-200">
              Chrome MV3 Side Panel
            </span>
            <span className="font-mono text-[10px] text-sky-400">
              MutationObserver DOM
            </span>
          </div>

          <div className="flex justify-center">
            <div className="h-3 w-px bg-indigo-500/50" />
          </div>

          <div className="grid grid-cols-2 gap-2">
            <div className="rounded-lg border border-indigo-500/30 bg-indigo-500/10 p-2.5">
              <div className="font-mono text-[10px] text-indigo-300">Fast Intent</div>
              <div className="mt-0.5 text-xs font-semibold text-zinc-100">
                LLaMA 3.1 8B
              </div>
            </div>
            <div className="rounded-lg border border-sky-500/30 bg-sky-500/10 p-2.5">
              <div className="font-mono text-[10px] text-sky-300">Legal Reasoning</div>
              <div className="mt-0.5 text-xs font-semibold text-zinc-100">
                LLaMA 3.3 70B
              </div>
            </div>
          </div>

          <div className="flex justify-center">
            <div className="h-3 w-px bg-indigo-500/50" />
          </div>

          <div className="flex items-center justify-between gap-2 rounded-lg border border-white/10 bg-zinc-900/90 px-3 py-2">
            <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-zinc-200">
              <Database className="h-3.5 w-3.5 text-indigo-400" aria-hidden="true" />
              PgVector + Knowledge Graph
            </span>
            <span className="font-mono text-[10px] text-zinc-400">
              all-MiniLM-L6-v2
            </span>
          </div>
        </div>

        <div className="relative z-10 flex items-center justify-between text-[11px] font-mono text-zinc-500 border-t border-white/[0.06] pt-2.5">
          <span>Async FastAPI · SQLAlchemy 2.0</span>
          <span className="inline-flex items-center gap-1 text-zinc-300">
            <FileCheck2 className="h-3 w-3 text-indigo-400" aria-hidden="true" />
            Cited Filings
          </span>
        </div>
      </div>
    );
  }

  if (type === 'floatchat') {
    return (
      <div className="relative h-full w-full min-h-[250px] rounded-xl border border-white/[0.08] bg-[#0b0c10] p-4 sm:p-5 overflow-hidden flex flex-col justify-between">
        <div
          className="pointer-events-none absolute inset-0 bg-engineering-grid opacity-70"
          aria-hidden="true"
        />
        <div className="relative z-10 flex items-center justify-between text-[11px] font-mono text-zinc-400">
          <span className="inline-flex items-center gap-1.5 text-sky-300">
            <Waves className="h-3.5 w-3.5" aria-hidden="true" />
            ARGO NetCDF Explorer
          </span>
          <span className="rounded border border-sky-500/30 bg-sky-500/10 px-2 py-0.5 text-sky-300">
            SIH 2025
          </span>
        </div>

        <div className="relative z-10 my-4 space-y-3">
          <div className="rounded-lg border border-white/10 bg-zinc-900/90 px-3 py-2 font-mono text-[11px] text-zinc-300">
            <span className="text-sky-400">&gt;</span> &ldquo;Show salinity vs depth in Bay of Bengal&rdquo;
          </div>

          {/* Stylized Ocean Profile SVG */}
          <div className="rounded-lg border border-white/[0.08] bg-zinc-950/90 p-3">
            <div className="flex items-center justify-between text-[10px] font-mono text-zinc-500 mb-2">
              <span>Salinity (PSU) &amp; Temp (°C)</span>
              <span>QC Validated</span>
            </div>
            <svg viewBox="0 0 240 72" className="w-full h-16 overflow-visible" aria-hidden="true">
              <defs>
                <linearGradient id="oceanLine" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#38BDF8" />
                  <stop offset="100%" stopColor="#6366F1" />
                </linearGradient>
              </defs>
              <path
                d="M0 54 C 35 50, 55 24, 95 28 C 135 32, 165 14, 200 18 C 218 20, 230 12, 240 10"
                fill="none"
                stroke="url(#oceanLine)"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
              <path
                d="M0 24 C 45 28, 75 46, 120 42 C 165 38, 195 56, 240 52"
                fill="none"
                stroke="#818CF8"
                strokeWidth="1.5"
                strokeDasharray="4 4"
              />
              <circle cx="95" cy="28" r="3.5" fill="#38BDF8" />
              <circle cx="200" cy="18" r="3.5" fill="#6366F1" />
            </svg>
          </div>
        </div>

        <div className="relative z-10 flex items-center justify-between text-[11px] font-mono text-zinc-500 border-t border-white/[0.06] pt-2.5">
          <span>NLP Query · Geospatial Maps</span>
          <span className="text-zinc-300">Team Tek-Tonics</span>
        </div>
      </div>
    );
  }

  if (type === 'ecoaudit') {
    return (
      <div className="relative h-full w-full min-h-[250px] rounded-xl border border-white/[0.08] bg-[#0b0c10] p-4 sm:p-5 overflow-hidden flex flex-col justify-between">
        <div
          className="pointer-events-none absolute inset-0 bg-dot-matrix opacity-55"
          aria-hidden="true"
        />
        <div className="relative z-10 flex items-center justify-between text-[11px] font-mono text-zinc-400">
          <span className="inline-flex items-center gap-1.5 text-emerald-300">
            <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
            GPS-Verified Waste Logger
          </span>
          <span className="rounded border border-emerald-500/30 bg-emerald-500/10 px-2 py-0.5 text-emerald-300">
            Live App
          </span>
        </div>

        <div className="relative z-10 my-4 space-y-2.5">
          <div className="grid grid-cols-3 gap-2">
            <div className="rounded-lg border border-white/[0.08] bg-zinc-900/80 p-2.5">
              <div className="text-[10px] font-mono text-zinc-500">Plastic</div>
              <div className="mt-1 text-xs font-semibold text-sky-300">Logged</div>
            </div>
            <div className="rounded-lg border border-white/[0.08] bg-zinc-900/80 p-2.5">
              <div className="text-[10px] font-mono text-zinc-500">Organic</div>
              <div className="mt-1 text-xs font-semibold text-emerald-300">Logged</div>
            </div>
            <div className="rounded-lg border border-white/[0.08] bg-zinc-900/80 p-2.5">
              <div className="text-[10px] font-mono text-zinc-500">E-Waste</div>
              <div className="mt-1 text-xs font-semibold text-amber-300">Logged</div>
            </div>
          </div>

          <div className="rounded-lg border border-white/[0.08] bg-zinc-950/90 p-3 flex items-center justify-between">
            <div>
              <div className="text-[10px] font-mono text-zinc-500">
                Browser Geolocation + Leaflet
              </div>
              <div className="mt-0.5 font-mono text-xs text-zinc-200">
                Firestore `logs` Collection
              </div>
            </div>
            <div className="flex h-8 w-8 items-center justify-center rounded-full border border-emerald-400/30 bg-emerald-500/15 text-emerald-300">
              <MapPin className="h-4 w-4" aria-hidden="true" />
            </div>
          </div>
        </div>

        <div className="relative z-10 flex items-center justify-between text-[11px] font-mono text-zinc-500 border-t border-white/[0.06] pt-2.5">
          <span>React 19 · Tailwind v4 · Leaflet</span>
          <span className="text-zinc-300">Original Repo</span>
        </div>
      </div>
    );
  }

  return (
    <div className="relative h-full w-full min-h-[250px] rounded-xl border border-white/[0.08] bg-[#0b0c10] p-4 sm:p-5 overflow-hidden flex flex-col justify-between">
      <div
        className="pointer-events-none absolute inset-0 bg-engineering-grid opacity-70"
        aria-hidden="true"
      />
      <div className="relative z-10 flex items-center justify-between text-[11px] font-mono text-zinc-400">
        <span className="inline-flex items-center gap-1.5 text-violet-300">
          <Activity className="h-3.5 w-3.5" aria-hidden="true" />
          Multi-Signal Wellbeing Engine
        </span>
        <span className="inline-flex items-center gap-1 rounded border border-violet-500/30 bg-violet-500/10 px-2 py-0.5 text-violet-300">
          <GitBranch className="h-3 w-3" aria-hidden="true" />
          Collab Fork
        </span>
      </div>

      <div className="relative z-10 my-4 space-y-2.5">
        <div className="grid grid-cols-2 gap-2">
          <div className="rounded-lg border border-white/[0.08] bg-zinc-900/85 p-2.5">
            <div className="flex items-center gap-1.5 font-mono text-[10px] text-zinc-400">
              <ShieldCheck className="h-3 w-3 text-emerald-400" aria-hidden="true" />
              Consent-First
            </div>
            <div className="mt-1 text-xs font-medium text-zinc-200">
              Chrome MV3 Signals
            </div>
          </div>
          <div className="rounded-lg border border-white/[0.08] bg-zinc-900/85 p-2.5">
            <div className="flex items-center gap-1.5 font-mono text-[10px] text-zinc-400">
              <Bot className="h-3 w-3 text-indigo-400" aria-hidden="true" />
              AI Inference
            </div>
            <div className="mt-1 text-xs font-medium text-zinc-200">
              Hugging Face + Groq
            </div>
          </div>
        </div>

        <div className="rounded-lg border border-white/[0.08] bg-zinc-950/90 px-3 py-2.5 flex items-center justify-between">
          <span className="font-mono text-[11px] text-zinc-300">
            6 Role Workflows
          </span>
          <span className="font-mono text-[10px] text-zinc-500">
            Student · Counsellor · Proctor
          </span>
        </div>
      </div>

      <div className="relative z-10 flex items-center justify-between text-[11px] font-mono text-zinc-500 border-t border-white/[0.06] pt-2.5">
        <span>Flask + FastAPI · Vercel</span>
        <span className="text-zinc-300">SolvaThon</span>
      </div>
    </div>
  );
}
