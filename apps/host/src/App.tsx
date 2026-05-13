import { lazy, Suspense } from 'react';
import { MATCH_OPTIONS } from './data/matches';
import { LoadingMessage, Heading } from 'ui-components';
import * as styles from './App.module.css';

const Dashboard = lazy(() => import('scoreboard/Dashboard'));

export default function App() {
  const defaultMatchId = MATCH_OPTIONS[0].matchId;

  return (
    <div className={styles.root}>
      <header className={styles.header}>
        <Heading level={1} className={styles.headerTitle}>
          Live Scoreboard
        </Heading>
        <p>
          Starter shell loaded.
        </p>
      </header>
      <main className={styles.main}>
          <Suspense fallback={<LoadingMessage>Loading dashboard…</LoadingMessage>}>
              <Dashboard matchId={defaultMatchId} />
          </Suspense>
      </main>
    </div>
  );
}
