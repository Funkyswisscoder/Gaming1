import { useEffect, useMemo, useSyncExternalStore } from 'react';
import {
  createInitialState,
  defaultMatchIds,
  ensureLiveFeed,
  getCachedMatchState,
  subscribeToMatchStore,
} from './matchStore';

export function useMatchState(matchId: string, wsUrl: string, matchIds = defaultMatchIds) {
  const liveMatchIds = useMemo(() => [...new Set([matchId, ...matchIds])], [matchId, matchIds]);
  const state = useSyncExternalStore(
    subscribeToMatchStore,
    () => getCachedMatchState(matchId),
    () => createInitialState(matchId)
  );

  useEffect(() => {
    liveMatchIds.forEach(liveMatchId => ensureLiveFeed(liveMatchId, wsUrl));
  }, [liveMatchIds, wsUrl]);

  return state;
}
