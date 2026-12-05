import { useCallback, useEffect, useState } from 'react';
import type { LeetCodeStats } from '../types/portfolio';

interface LeetCodeState {
  data: LeetCodeStats | null;
  loading: boolean;
  error: string | null;
  refetch: () => void;
}

export function useLeetCodeStats(username: string): LeetCodeState {
  const [data, setData] = useState<LeetCodeStats | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [reloadTick, setReloadTick] = useState(0);

  const refetch = useCallback(() => {
    setReloadTick((t) => t + 1);
  }, []);

  useEffect(() => {
    const controller = new AbortController();

    async function fetchLeetCode() {
      setLoading(true);
      setError(null);

      try {
        const res = await fetch(
          `/api/leetcode?username=${encodeURIComponent(username)}`,
          { signal: controller.signal },
        );

        if (!res.ok) {
          throw new Error(`LeetCode stats unavailable (${res.status})`);
        }

        const payload: LeetCodeStats = await res.json();
        if (!payload || !payload.submitStats) {
          throw new Error('Unexpected LeetCode response format');
        }
        setData(payload);
      } catch (err) {
        if ((err as Error).name === 'AbortError') return;
        setError(
          err instanceof Error
            ? err.message
            : 'Live LeetCode telemetry is currently unavailable.',
        );
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    fetchLeetCode();
    return () => controller.abort();
  }, [username, reloadTick]);

  return { data, loading, error, refetch };
}
