import { memo } from 'react';
import { Badge, Card } from 'ui-components';
import type { MatchState } from '../types';
import styles from './MatchOverview.module.css';

interface MatchOverviewProps {
  state: MatchState;
}

const statusLabel: Record<MatchState['status'], string> = {
  upcoming: 'Upcoming',
  live: 'Live',
  finished: 'Finished',
};

function formatMinute(minute: number) {
  return `${minute}'`;
}

function MatchOverviewComponent({ state }: MatchOverviewProps) {
  return (
    <Card asChild>
      <section className={styles.overview} aria-label="Match overview">
        <div className={styles.matchup}>
          <div className={styles.team}>
            <span className={styles.teamName}>{state.homeTeam}</span>
            <span className={styles.score}>{state.scoreHome}</span>
          </div>
          <span className={styles.separator}>vs</span>
          <div className={styles.team}>
            <span className={styles.teamName}>{state.awayTeam}</span>
            <span className={styles.score}>{state.scoreAway}</span>
          </div>
        </div>

        <div className={styles.details} aria-label="Match status">
          <span className={styles.minute}>{formatMinute(state.minute)}</span>
          <Badge variant={state.status}>{statusLabel[state.status]}</Badge>
        </div>
      </section>
    </Card>
  );
}

export const MatchOverview = memo(MatchOverviewComponent);
