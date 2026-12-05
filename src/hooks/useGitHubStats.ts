import { useCallback, useEffect, useState } from 'react';
import type { GitHubRepo, GitHubUser } from '../types/portfolio';

interface GitHubState {
  user: GitHubUser | null;
  repos: GitHubRepo[];
  languages: Record<string, number>;
  loading: boolean;
  error: string | null;
  refetch: () => void;
}

export function useGitHubStats(username: string): GitHubState {
  const [user, setUser] = useState<GitHubUser | null>(null);
  const [repos, setRepos] = useState<GitHubRepo[]>([]);
  const [languages, setLanguages] = useState<Record<string, number>>({});
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [reloadTick, setReloadTick] = useState(0);

  const refetch = useCallback(() => {
    setReloadTick((t) => t + 1);
  }, []);

  useEffect(() => {
    const controller = new AbortController();

    async function fetchGitHub() {
      setLoading(true);
      setError(null);

      try {
        const [userRes, reposRes] = await Promise.all([
          fetch(`https://api.github.com/users/${encodeURIComponent(username)}`, {
            signal: controller.signal,
            headers: { Accept: 'application/vnd.github+json' },
          }),
          fetch(
            `https://api.github.com/users/${encodeURIComponent(username)}/repos?per_page=100&sort=updated`,
            {
              signal: controller.signal,
              headers: { Accept: 'application/vnd.github+json' },
            },
          ),
        ]);

        if (!userRes.ok || !reposRes.ok) {
          const status = !userRes.ok ? userRes.status : reposRes.status;
          throw new Error(
            status === 403
              ? 'GitHub public API rate limit reached for this IP.'
              : `GitHub API returned status ${status}.`,
          );
        }

        const userData: GitHubUser = await userRes.json();
        const reposData: GitHubRepo[] = await reposRes.json();

        // Aggregate primary languages from non-profile repos without extra burst calls
        const langCounts: Record<string, number> = {};
        reposData.forEach((repo) => {
          if (repo.language) {
            langCounts[repo.language] = (langCounts[repo.language] || 0) + 1;
          }
        });

        // Also fetch detailed language bytes for owned non-profile repos (max 4 calls)
        const projectRepos = reposData.filter(
          (r) => r.name.toLowerCase() !== username.toLowerCase(),
        );
        const byteTotals: Record<string, number> = {};

        await Promise.all(
          projectRepos.slice(0, 4).map(async (repo) => {
            try {
              const langRes = await fetch(
                `https://api.github.com/repos/${repo.full_name}/languages`,
                { signal: controller.signal },
              );
              if (langRes.ok) {
                const langMap: Record<string, number> = await langRes.json();
                Object.entries(langMap).forEach(([lang, bytes]) => {
                  byteTotals[lang] = (byteTotals[lang] || 0) + bytes;
                });
              }
            } catch {
              // Ignore per-repo failure so main cards still render
            }
          }),
        );

        setUser(userData);
        setRepos(reposData);
        setLanguages(Object.keys(byteTotals).length > 0 ? byteTotals : langCounts);
      } catch (err) {
        if ((err as Error).name === 'AbortError') return;
        setError(
          err instanceof Error ? err.message : 'Unable to reach GitHub right now.',
        );
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    fetchGitHub();
    return () => controller.abort();
  }, [username, reloadTick]);

  return { user, repos, languages, loading, error, refetch };
}
