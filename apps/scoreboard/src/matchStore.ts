import { MATCHES, getMatchMeta } from './data/matchRegistry';
import { createWebSocketFeed, type LiveFeedMessage } from './liveFeed';
import type { MatchState } from './types';

export const defaultMatchId = 'match-1';
export const defaultMatchIds = MATCHES.map(match => match.matchId);

const matchStates = new Map<string, MatchState>();
const feedConnections = new Map<string, ReturnType<typeof createWebSocketFeed>>();
const storeListeners = new Set<() => void>();

export function createInitialState(matchId: string): MatchState {
  const meta = getMatchMeta(matchId);

  return {
    matchId,
    homeTeam: meta?.homeTeam ?? 'Home Team',
    awayTeam: meta?.awayTeam ?? 'Away Team',
    scoreHome: 0,
    scoreAway: 0,
    minute: 0,
    status: meta?.status ?? 'upcoming',
    events: [],
    stats: {
      possessionHome: 50,
      possessionAway: 50,
      shotsOnTargetHome: 0,
      shotsOnTargetAway: 0,
      foulsHome: 0,
      foulsAway: 0,
      cornersHome: 0,
      cornersAway: 0,
    },
  };
}

export function getCachedMatchState(matchId: string) {
  if (!matchStates.has(matchId)) {
    matchStates.set(matchId, createInitialState(matchId));
  }

  return matchStates.get(matchId)!;
}

export function subscribeToMatchStore(listener: () => void) {
  storeListeners.add(listener);

  return () => {
    storeListeners.delete(listener);
  };
}

function emitStoreChange() {
  storeListeners.forEach(listener => listener());
}

function applyLiveFeedMessage(matchId: string, message: LiveFeedMessage) {
  if (message.type === 'match_state') {
    matchStates.set(matchId, message.payload);
    emitStoreChange();
    return;
  }

  const currentState = getCachedMatchState(matchId);

  if (message.type === 'tick') {
    matchStates.set(matchId, { ...currentState, minute: message.payload.minute });
  }

  if (message.type === 'event') {
    matchStates.set(matchId, {
      ...currentState,
      events: [...currentState.events, message.payload],
    });
  }

  if (message.type === 'stats') {
    matchStates.set(matchId, { ...currentState, stats: message.payload });
  }

  emitStoreChange();
}

export function ensureLiveFeed(matchId: string, wsUrl: string) {
  if (feedConnections.has(matchId)) return;

  const feed = createWebSocketFeed(matchId, wsUrl);
  feed.subscribe(message => applyLiveFeedMessage(matchId, message));
  feed.connect();
  feedConnections.set(matchId, feed);
}

export function stopLiveFeeds() {
  feedConnections.forEach(feed => feed.disconnect());
  feedConnections.clear();
}

export function resetMatchStates(matchIds: string[]) {
  matchIds.forEach(matchId => {
    matchStates.set(matchId, createInitialState(matchId));
  });
  emitStoreChange();
}

export function restartLiveFeeds(matchIds: string[], wsUrl: string) {
  stopLiveFeeds();
  resetMatchStates(matchIds);
  matchIds.forEach(matchId => ensureLiveFeed(matchId, wsUrl));
}
