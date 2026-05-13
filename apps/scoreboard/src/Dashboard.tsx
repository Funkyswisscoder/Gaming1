import { lazy, Suspense, useState, useEffect } from 'react';
import { LoadingMessage } from 'ui-components';
import { LiveEventFeed } from './components/LiveEventFeed';
import { MatchOverview } from './components/MatchOverview';
import { createWebSocketFeed, type LiveFeedMessage } from './liveFeed';
import type { MatchState } from './types';
import styles from './Dashboard.module.css';

const StatsPanel = lazy(() => import('statsPanel/StatsPanel'));

const initialState: MatchState = {
  matchId: 'match-1',
  homeTeam: 'Star Team',
  awayTeam: 'B Team',
  scoreHome: 0,
  scoreAway: 0,
  minute: 0,
  status: 'upcoming',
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

export interface DashboardProps {
  matchId?: string;
}

/**
 * Scoreboard dashboard: overview, events feed, and stats.
 * Consumed by the host via Module Federation
 */
export function Dashboard({ matchId = 'match-1' }: DashboardProps) {
  const [state, setState] = useState<MatchState>(initialState);
  const wsUrl = import.meta.env.VITE_WS_URL || 'ws://localhost:8080';

  useEffect(() => {
    const feed = createWebSocketFeed(matchId, wsUrl);

    const unsubscribe = feed.subscribe((message: LiveFeedMessage) => {
      if (message.type === 'match_state') {
        setState(message.payload);
      }
    });

    feed.connect();

    return () => {
      unsubscribe();
      feed.disconnect();
    };
  }, [matchId, wsUrl]);

  return (
    <div className={styles.root}>
      <MatchOverview state={state} />
      <LiveEventFeed events={state.events} />
      <div className={styles.grid}>
        <Suspense fallback={<LoadingMessage>Loading stats…</LoadingMessage>}>
          <StatsPanel stats={state.stats} />
        </Suspense>
      </div>
    </div>
  );
}

export default Dashboard;
