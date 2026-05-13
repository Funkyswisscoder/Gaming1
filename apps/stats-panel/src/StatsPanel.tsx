import { memo } from 'react';
import { Card, Heading } from 'ui-components';
import type { MatchStats } from './types';
import styles from './StatsPanel.module.css';

export interface StatsPanelProps {
  stats: MatchStats;
}

function StatsPanelComponent({ stats }: StatsPanelProps) {
  return (
    <Card asChild>
      <section aria-label="Match statistics">
        <Heading level={2}>Statistics</Heading>
        <p className={styles.label}>Possession sample: {stats.possessionHome}% / {stats.possessionAway}%</p>
      </section>
    </Card>
  );
}

export const StatsPanel = memo(StatsPanelComponent);
export default StatsPanel;
