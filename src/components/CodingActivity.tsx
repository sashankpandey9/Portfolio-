import { motion } from 'framer-motion';
import {
  AlertCircle,
  Award,
  Code2,
  ExternalLink,
  Flame,
  FolderGit2,
  GitFork,
  Github,
  RefreshCw,
  Star,
  Trophy,
} from 'lucide-react';
import { PERSONAL_PROFILE } from '../data/profile';
import { useGitHubStats } from '../hooks/useGitHubStats';
import { useLeetCodeStats } from '../hooks/useLeetCodeStats';
import {
  formatNumber,
  formatRelativeDate,
  getLeetCodeBadgeUrl,
} from '../utils/formatters';
import { SectionHeading } from './SectionHeading';

const LANG_COLORS: Record<string, string> = {
  JavaScript: 'bg-amber-400',
  Python: 'bg-sky-400',
  HTML: 'bg-orange-400',
  CSS: 'bg-indigo-400',
  Java: 'bg-rose-400',
  'C++': 'bg-violet-400',
  TypeScript: 'bg-blue-400',
};

export function CodingActivity() {
  const leetcode = useLeetCodeStats(PERSONAL_PROFILE.leetcodeUsername);
  const github = useGitHubStats(PERSONAL_PROFILE.githubUsername);

  const acNums = leetcode.data?.submitStats?.acSubmissionNum ?? [];
  const totalSolved = acNums.find((x) => x.difficulty === 'All')?.count ?? 0;
  const easySolved = acNums.find((x) => x.difficulty === 'Easy')?.count ?? 0;
  const mediumSolved = acNums.find((x) => x.difficulty === 'Medium')?.count ?? 0;
  const hardSolved = acNums.find((x) => x.difficulty === 'Hard')?.count ?? 0;

  // Merge Python & Python3 cleanly if both exist
  const languageSummary = (() => {
    const counts = new Map<string, number>();
    (leetcode.data?.languageProblemCount ?? []).forEach((item) => {
      const normalized =
        item.languageName === 'Python3' ? 'Python' : item.languageName;
      counts.set(normalized, (counts.get(normalized) ?? 0) + item.problemsSolved);
    });
    return Array.from(counts.entries())
      .map(([name, count]) => ({ name, count }))
      .sort((a, b) => b.count - a.count);
  })();

  const githubLangEntries = (() => {
    const entries = Object.entries(github.languages);
    const total = entries.reduce((sum, [, val]) => sum + val, 0);
    if (total === 0) return [];
    return entries
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5)
      .map(([name, value]) => ({
        name,
        percent: Math.max(1, Math.round((value / total) * 100)),
      }));
  })();

  const displayRepos = github.repos.filter(
    (r) =>
      r.name.toLowerCase() !== PERSONAL_PROFILE.githubUsername.toLowerCase(),
  );

  return (
    <section
      id="activity"
      className="py-24 relative border-t border-white/[0.05]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Engineering Activity"
          title="Live Problem-Solving & Open-Source Telemetry"
          description="Real-time metrics fetched directly from LeetCode and the official GitHub REST API with graceful fallbacks."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* LeetCode Panel */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 min-w-0 surface-card rounded-2xl p-6 sm:p-7 flex flex-col justify-between"
          >
            <div>
              <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-white/[0.07]">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-amber-400/25 bg-amber-500/10 text-amber-300">
                    <Code2 className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="font-[family-name:var(--font-display)] text-lg font-semibold text-zinc-100">
                      LeetCode Profile
                    </h3>
                    <p className="font-mono text-xs text-zinc-400">
                      @{PERSONAL_PROFILE.leetcodeUsername}
                    </p>
                  </div>
                </div>

                <a
                  href={PERSONAL_PROFILE.links.leetcode}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-amber-400/30 bg-amber-500/10 px-3 py-1.5 text-xs font-medium text-amber-200 hover:bg-amber-500/20 transition-colors"
                >
                  <span>View My LeetCode Profile</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>

              {/* Loading Skeleton */}
              {leetcode.loading && (
                <div className="py-8 space-y-4 animate-pulse" aria-busy="true">
                  <div className="grid grid-cols-3 gap-3">
                    <div className="h-20 rounded-xl bg-zinc-800/70" />
                    <div className="h-20 rounded-xl bg-zinc-800/70" />
                    <div className="h-20 rounded-xl bg-zinc-800/70" />
                  </div>
                  <div className="h-24 rounded-xl bg-zinc-800/60" />
                  <div className="h-14 rounded-xl bg-zinc-800/50" />
                </div>
              )}

              {/* Graceful Fallback when live API unavailable */}
              {!leetcode.loading && leetcode.error && (
                <div className="my-6 rounded-xl border border-white/[0.08] bg-zinc-900/70 p-5 space-y-4">
                  <div className="flex items-start gap-3">
                    <AlertCircle
                      className="h-5 w-5 text-amber-400 shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-sm font-medium text-zinc-100">
                        Live LeetCode feed temporarily unavailable
                      </p>
                      <p className="mt-1 text-xs text-zinc-400 leading-relaxed">
                        Verified resume baseline: 340+ algorithmic problems solved
                        across Java, Python, C++, and SQL. Visit the profile directly
                        for real-time submissions and badges.
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={leetcode.refetch}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-zinc-800 px-3 py-1.5 text-xs font-medium text-zinc-200 hover:bg-zinc-700 transition-colors cursor-pointer"
                  >
                    <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Retry Live Sync</span>
                  </button>
                </div>
              )}

              {/* Live LeetCode Data */}
              {!leetcode.loading && leetcode.data && (
                <div className="mt-5 space-y-5">
                  {/* Top Metric Row */}
                  <div className="grid grid-cols-3 gap-3">
                    <div className="rounded-xl border border-white/[0.07] bg-zinc-950/70 p-3.5">
                      <span className="font-mono text-[11px] text-zinc-500">
                        Total Solved
                      </span>
                      <p className="mt-1 font-[family-name:var(--font-display)] text-2xl font-bold text-zinc-50">
                        {formatNumber(totalSolved)}
                      </p>
                    </div>

                    <div className="rounded-xl border border-white/[0.07] bg-zinc-950/70 p-3.5">
                      <span className="inline-flex items-center gap-1 font-mono text-[11px] text-zinc-500">
                        <Flame className="h-3 w-3 text-amber-400" aria-hidden="true" />
                        Streak
                      </span>
                      <p className="mt-1 font-[family-name:var(--font-display)] text-2xl font-bold text-zinc-50">
                        {leetcode.data.userCalendar?.streak ?? 0}d
                      </p>
                    </div>

                    <div className="rounded-xl border border-white/[0.07] bg-zinc-950/70 p-3.5">
                      <span className="inline-flex items-center gap-1 font-mono text-[11px] text-zinc-500">
                        <Trophy className="h-3 w-3 text-indigo-400" aria-hidden="true" />
                        Active Days
                      </span>
                      <p className="mt-1 font-[family-name:var(--font-display)] text-2xl font-bold text-zinc-50">
                        {leetcode.data.userCalendar?.totalActiveDays ?? 0}
                      </p>
                    </div>
                  </div>

                  {/* Difficulty Distribution */}
                  <div className="rounded-xl border border-white/[0.07] bg-zinc-950/60 p-4 space-y-3">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-mono text-zinc-400">
                        Difficulty Breakdown
                      </span>
                      {leetcode.data.profile.ranking && (
                        <span className="font-mono text-zinc-400">
                          Rank #{formatNumber(leetcode.data.profile.ranking)}
                        </span>
                      )}
                    </div>

                    {/* Segmented Distribution Bar */}
                    {totalSolved > 0 && (
                      <div className="flex h-2 w-full overflow-hidden rounded-full bg-zinc-800">
                        <div
                          style={{ width: `${(easySolved / totalSolved) * 100}%` }}
                          className="bg-emerald-400"
                          title={`Easy: ${easySolved}`}
                        />
                        <div
                          style={{ width: `${(mediumSolved / totalSolved) * 100}%` }}
                          className="bg-amber-400"
                          title={`Medium: ${mediumSolved}`}
                        />
                        <div
                          style={{ width: `${(hardSolved / totalSolved) * 100}%` }}
                          className="bg-rose-400"
                          title={`Hard: ${hardSolved}`}
                        />
                      </div>
                    )}

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 pt-1 text-xs">
                      <div className="flex items-center justify-between rounded-lg bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-1.5">
                        <span className="text-emerald-300">Easy</span>
                        <span className="font-mono font-semibold text-zinc-100">
                          {easySolved}
                        </span>
                      </div>
                      <div className="flex items-center justify-between rounded-lg bg-amber-500/10 border border-amber-500/20 px-2.5 py-1.5">
                        <span className="text-amber-300">Medium</span>
                        <span className="font-mono font-semibold text-zinc-100">
                          {mediumSolved}
                        </span>
                      </div>
                      <div className="flex items-center justify-between rounded-lg bg-rose-500/10 border border-rose-500/20 px-2.5 py-1.5">
                        <span className="text-rose-300">Hard</span>
                        <span className="font-mono font-semibold text-zinc-100">
                          {hardSolved}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Language Distribution */}
                  {languageSummary.length > 0 && (
                    <div>
                      <p className="font-mono text-[11px] uppercase tracking-wider text-zinc-500 mb-2">
                        Languages Used
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {languageSummary.map((lang) => (
                          <span
                            key={lang.name}
                            className="inline-flex items-center gap-1.5 rounded-md border border-white/[0.08] bg-zinc-900/80 px-2.5 py-1 font-mono text-xs text-zinc-200"
                          >
                            <span>{lang.name}</span>
                            <span className="text-indigo-300">{lang.count}</span>
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Badges */}
                  {leetcode.data.badges.length > 0 && (
                    <div>
                      <p className="font-mono text-[11px] uppercase tracking-wider text-zinc-500 mb-2">
                        Earned Badges ({leetcode.data.badges.length})
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {leetcode.data.badges.slice(0, 6).map((badge) => {
                          const iconUrl = getLeetCodeBadgeUrl(badge.icon);
                          return (
                            <div
                              key={badge.id}
                              className="inline-flex items-center gap-2 rounded-lg border border-white/[0.08] bg-zinc-900/75 px-2.5 py-1.5 text-xs text-zinc-200"
                            >
                              {iconUrl ? (
                                <img
                                  src={iconUrl}
                                  alt=""
                                  loading="lazy"
                                  className="h-4 w-4 rounded-sm object-contain"
                                />
                              ) : (
                                <Award
                                  className="h-3.5 w-3.5 text-amber-300"
                                  aria-hidden="true"
                                />
                              )}
                              <span>{badge.displayName}</span>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>

            <p className="mt-5 pt-3 border-t border-white/[0.06] font-mono text-[11px] text-zinc-500">
              Source: LeetCode Public Profile · Live GraphQL Sync
            </p>
          </motion.div>

          {/* GitHub Panel */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 min-w-0 surface-card rounded-2xl p-6 sm:p-7 flex flex-col justify-between"
          >
            <div>
              <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-white/[0.07]">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-indigo-400/25 bg-indigo-500/10 text-indigo-300">
                    <Github className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="font-[family-name:var(--font-display)] text-lg font-semibold text-zinc-100">
                      GitHub Activity
                    </h3>
                    <p className="font-mono text-xs text-zinc-400">
                      @{PERSONAL_PROFILE.githubUsername}
                    </p>
                  </div>
                </div>

                <a
                  href={PERSONAL_PROFILE.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-zinc-900 px-3 py-1.5 text-xs font-medium text-zinc-200 hover:border-indigo-400/40 hover:text-white transition-colors"
                >
                  <span>View GitHub Profile</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>

              {/* Loading Skeleton */}
              {github.loading && (
                <div className="py-8 space-y-4 animate-pulse" aria-busy="true">
                  <div className="grid grid-cols-3 gap-3">
                    <div className="h-20 rounded-xl bg-zinc-800/70" />
                    <div className="h-20 rounded-xl bg-zinc-800/70" />
                    <div className="h-20 rounded-xl bg-zinc-800/70" />
                  </div>
                  <div className="h-24 rounded-xl bg-zinc-800/60" />
                  <div className="h-24 rounded-xl bg-zinc-800/50" />
                </div>
              )}

              {/* Graceful Error State */}
              {!github.loading && github.error && (
                <div className="my-6 rounded-xl border border-white/[0.08] bg-zinc-900/70 p-5 space-y-4">
                  <div className="flex items-start gap-3">
                    <AlertCircle
                      className="h-5 w-5 text-indigo-400 shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-sm font-medium text-zinc-100">
                        GitHub REST API temporarily unavailable
                      </p>
                      <p className="mt-1 text-xs text-zinc-400 leading-relaxed">
                        {github.error} You can explore public repositories like{' '}
                        <span className="font-mono text-zinc-200">ecoaudit</span> and{' '}
                        <span className="font-mono text-zinc-200">EqWell</span>{' '}
                        directly on GitHub.
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={github.refetch}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-zinc-800 px-3 py-1.5 text-xs font-medium text-zinc-200 hover:bg-zinc-700 transition-colors cursor-pointer"
                  >
                    <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Retry GitHub Sync</span>
                  </button>
                </div>
              )}

              {/* Live GitHub Data */}
              {!github.loading && github.user && (
                <div className="mt-5 space-y-5">
                  <div className="grid grid-cols-3 gap-3">
                    <div className="rounded-xl border border-white/[0.07] bg-zinc-950/70 p-3.5">
                      <span className="inline-flex items-center gap-1 font-mono text-[11px] text-zinc-500">
                        <FolderGit2 className="h-3 w-3 text-indigo-400" aria-hidden="true" />
                        Public Repos
                      </span>
                      <p className="mt-1 font-[family-name:var(--font-display)] text-2xl font-bold text-zinc-50">
                        {github.user.public_repos}
                      </p>
                    </div>

                    <div className="rounded-xl border border-white/[0.07] bg-zinc-950/70 p-3.5">
                      <span className="font-mono text-[11px] text-zinc-500">
                        Followers
                      </span>
                      <p className="mt-1 font-[family-name:var(--font-display)] text-2xl font-bold text-zinc-50">
                        {github.user.followers}
                      </p>
                    </div>

                    <div className="rounded-xl border border-white/[0.07] bg-zinc-950/70 p-3.5">
                      <span className="font-mono text-[11px] text-zinc-500">
                        Following
                      </span>
                      <p className="mt-1 font-[family-name:var(--font-display)] text-2xl font-bold text-zinc-50">
                        {github.user.following}
                      </p>
                    </div>
                  </div>

                  {/* Repository Language Breakdown */}
                  {githubLangEntries.length > 0 && (
                    <div className="rounded-xl border border-white/[0.07] bg-zinc-950/60 p-4 space-y-3">
                      <p className="font-mono text-xs text-zinc-400">
                        Repository Language Distribution
                      </p>
                      <div className="flex h-2 w-full overflow-hidden rounded-full bg-zinc-800">
                        {githubLangEntries.map((lang) => (
                          <div
                            key={lang.name}
                            style={{ width: `${lang.percent}%` }}
                            className={LANG_COLORS[lang.name] ?? 'bg-zinc-400'}
                            title={`${lang.name}: ${lang.percent}%`}
                          />
                        ))}
                      </div>
                      <div className="flex flex-wrap gap-x-4 gap-y-1.5 text-xs">
                        {githubLangEntries.map((lang) => (
                          <span
                            key={lang.name}
                            className="inline-flex items-center gap-1.5 text-zinc-300"
                          >
                            <span
                              className={`h-2 w-2 rounded-full ${
                                LANG_COLORS[lang.name] ?? 'bg-zinc-400'
                              }`}
                              aria-hidden="true"
                            />
                            <span>{lang.name}</span>
                            <span className="font-mono text-zinc-500">
                              {lang.percent}%
                            </span>
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Featured Public Repositories */}
                  <div className="space-y-2.5">
                    <p className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                      Public Project Repositories
                    </p>
                    {displayRepos.map((repo) => (
                      <a
                        key={repo.id}
                        href={repo.html_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block rounded-xl border border-white/[0.07] bg-zinc-950/70 p-3.5 hover:border-indigo-400/35 transition-colors group"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <div className="flex items-center gap-2">
                            <span className="font-mono text-sm font-semibold text-zinc-100 group-hover:text-indigo-300 transition-colors">
                              {repo.name}
                            </span>
                            {repo.fork ? (
                              <span className="inline-flex items-center gap-1 rounded border border-violet-400/30 bg-violet-500/10 px-1.5 py-0.5 font-mono text-[10px] text-violet-300">
                                <GitFork className="h-2.5 w-2.5" aria-hidden="true" />
                                Fork
                              </span>
                            ) : (
                              <span className="rounded border border-emerald-400/30 bg-emerald-500/10 px-1.5 py-0.5 font-mono text-[10px] text-emerald-300">
                                Owner
                              </span>
                            )}
                          </div>

                          <div className="flex items-center gap-3 text-xs font-mono text-zinc-500">
                            <span className="inline-flex items-center gap-1">
                              <Star className="h-3 w-3" aria-hidden="true" />
                              {repo.stargazers_count}
                            </span>
                            <span>{formatRelativeDate(repo.pushed_at)}</span>
                          </div>
                        </div>

                        <div className="mt-2 flex flex-wrap items-center justify-between gap-2 text-xs text-zinc-400">
                          <span>
                            {repo.language
                              ? `Primary: ${repo.language}`
                              : 'Multi-language repository'}
                          </span>
                          {repo.homepage && (
                            <span className="font-mono text-[11px] text-sky-400 truncate max-w-[220px]">
                              {repo.homepage.replace(/^https?:\/\//, '')}
                            </span>
                          )}
                        </div>
                      </a>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <p className="mt-5 pt-3 border-t border-white/[0.06] font-mono text-[11px] text-zinc-500">
              Source: Official GitHub REST API (Unauthenticated Public Read)
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
