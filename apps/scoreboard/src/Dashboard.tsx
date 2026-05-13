import { lazy, Suspense } from 'react';
import { LoadingMessage } from 'ui-components';
import { LiveEventFeed } from './components/LiveEventFeed';
import { MatchOverview } from './components/MatchOverview';
import { defaultMatchId, defaultMatchIds } from './matchStore';
import { useMatchState } from './useMatchState';
import styles from './Dashboard.module.css';

const StatsPanel = lazy(() => import('statsPanel/StatsPanel'));

export interface DashboardProps {
  matchId?: string;
  matchIds?: string[];
  paused?: boolean;
  restartToken?: number;
}

/**
 * Scoreboard dashboard: overview, events feed, and stats.
 * Consumed by the host via Module Federation
 */
export function Dashboard({
  matchId = defaultMatchId,
  matchIds = defaultMatchIds,
  paused = false,
  restartToken = 0,
}: DashboardProps) {
  const wsUrl = import.meta.env.VITE_WS_URL || 'ws://localhost:8080';
  const state = useMatchState(matchId, wsUrl, matchIds, paused, restartToken);

  return (
    <div className={styles.root}>
      <div className={styles.leftColumn}>
        <MatchOverview state={state} />
        <LiveEventFeed events={state.events} />
      </div>
      <aside className={styles.rightColumn} aria-label="Statistics panel">
        <Suspense fallback={<LoadingMessage>Loading stats…</LoadingMessage>}>
          <StatsPanel stats={state.stats} />
        </Suspense>
      </aside>
    </div>
  );
}

export default Dashboard;
