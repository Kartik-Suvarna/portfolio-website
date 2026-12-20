import { useCallback, useState } from 'react';

export type GameId = 'locator' | 'bugs' | 'boundary';

export interface BestScores {
  locator?: { score: number; total: number };
  bugs?: { score: number; total: number };
  boundary?: { score: number; total: number };
}

const STORAGE_KEY = 'ks_qalab_scores_v1';

function readScores(): BestScores {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as BestScores;
    return typeof parsed === 'object' && parsed !== null ? parsed : {};
  } catch {
    return {};
  }
}

export function useBestScores() {
  const [bestScores, setBestScores] = useState<BestScores>(readScores);

  const recordScore = useCallback((game: GameId, score: number, total: number) => {
    setBestScores((prev) => {
      const current = prev[game];
      if (current && current.score >= score) {
        return prev;
      }
      const next: BestScores = {
        ...prev,
        [game]: { score, total },
      };
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch {
        // ignore storage errors
      }
      return next;
    });
  }, []);

  return { bestScores, recordScore };
}
