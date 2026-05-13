import { useEffect, useMemo, useRef, useSyncExternalStore } from 'react';
import {
  createInitialState,
  defaultMatchIds,
  ensureLiveFeed,
  getCachedMatchState,
  restartLiveFeeds,
  stopLiveFeeds,
  subscribeToMatchStore,
} from './matchStore';

export function useMatchState(
  matchId: string,
  wsUrl: string,
  matchIds = defaultMatchIds,
  paused = false,
  restartToken = 0
) {
  const previousRestartToken = useRef(restartToken);
  const liveMatchIds = useMemo(() => [...new Set([matchId, ...matchIds])], [matchId, matchIds]);
  const state = useSyncExternalStore(
    subscribeToMatchStore,
    () => getCachedMatchState(matchId),
    () => createInitialState(matchId)
  );

  useEffect(() => {
    if (previousRestartToken.current !== restartToken) {
      previousRestartToken.current = restartToken;
      restartLiveFeeds(liveMatchIds, wsUrl);
      return;
    }

    if (paused) {
      stopLiveFeeds();
      return;
    }

    liveMatchIds.forEach(liveMatchId => ensureLiveFeed(liveMatchId, wsUrl));
  }, [liveMatchIds, paused, restartToken, wsUrl]);

  return state;
}
