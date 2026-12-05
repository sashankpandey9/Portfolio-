import { ArrowLeft, Terminal } from 'lucide-react';

export function NotFound({ onBackHome }: { onBackHome: () => void }) {
  return (
    <main className="min-h-screen bg-[#09090b] text-zinc-100 flex items-center justify-center px-4">
      <div className="surface-card max-w-md w-full rounded-2xl p-8 text-center space-y-5">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl border border-indigo-400/30 bg-indigo-500/10 text-indigo-300">
          <Terminal className="h-6 w-6" aria-hidden="true" />
        </div>
        <div>
          <p className="font-mono text-xs uppercase tracking-widest text-indigo-400">
            Error 404
          </p>
          <h1 className="mt-2 font-[family-name:var(--font-display)] text-2xl font-bold text-zinc-50">
            Route not found
          </h1>
          <p className="mt-2 text-sm text-zinc-400">
            The path you requested doesn&apos;t exist on this portfolio.
          </p>
        </div>
        <button
          type="button"
          onClick={onBackHome}
          className="inline-flex items-center gap-2 rounded-xl bg-zinc-50 px-4 py-2.5 text-sm font-semibold text-zinc-950 hover:bg-indigo-100 transition-colors cursor-pointer"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Return to Portfolio</span>
        </button>
      </div>
    </main>
  );
}
