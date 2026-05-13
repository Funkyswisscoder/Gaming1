import { memo } from 'react';
import { Card, Heading } from 'ui-components';
import type { MatchStats } from './types';
import styles from './StatsPanel.module.css';

export interface StatsPanelProps {
  stats: MatchStats;
}

interface StatRow {
  label: string;
  home: number;
  away: number;
  format?: (value: number) => string;
}

const percent = (value: number) => `${value}%`;

function StatsPanelComponent({ stats }: StatsPanelProps) {
  const rows: StatRow[] = [
    {
      label: 'Possession',
      home: stats.possessionHome,
      away: stats.possessionAway,
      format: percent,
    },
    {
      label: 'Shots on target',
      home: stats.shotsOnTargetHome,
      away: stats.shotsOnTargetAway,
    },
    {
      label: 'Fouls',
      home: stats.foulsHome,
      away: stats.foulsAway,
    },
    {
      label: 'Corners',
      home: stats.cornersHome,
      away: stats.cornersAway,
    },
  ];

  return (
    <Card asChild>
      <section className={styles.panel} aria-label="Match statistics">
        <Heading level={2}>Statistics</Heading>
        <div className={styles.table} role="table" aria-label="Match statistics comparison">
          <div className={styles.header} role="row">
            <span role="columnheader">Home</span>
            <span role="columnheader">Stat</span>
            <span role="columnheader">Away</span>
          </div>

          {rows.map(row => {
            const format = row.format ?? String;

            return (
              <div className={styles.row} role="row" key={row.label}>
                <span className={styles.value} role="cell">
                  {format(row.home)}
                </span>
                <span className={styles.label} role="cell">
                  {row.label}
                </span>
                <span className={styles.value} role="cell">
                  {format(row.away)}
                </span>
              </div>
            );
          })}
        </div>
      </section>
    </Card>
  );
}

export const StatsPanel = memo(StatsPanelComponent);
export default StatsPanel;
