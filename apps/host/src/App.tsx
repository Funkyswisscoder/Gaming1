import { lazy, Suspense, useState } from 'react';
import { MATCH_OPTIONS } from './data/matches';
import { LoadingMessage, Heading } from 'ui-components';
import * as styles from './App.module.css';

const Dashboard = lazy(() => import('scoreboard/Dashboard'));

export default function App() {
  const defaultMatchId = MATCH_OPTIONS[0].matchId;
  const [selectedMatchId, setSelectedMatchId] = useState(defaultMatchId);
  const [isFeedStopped, setIsFeedStopped] = useState(false);
  const [restartToken, setRestartToken] = useState(0);
  const matchIds = MATCH_OPTIONS.map(match => match.matchId);

  function toggleLiveFeed() {
    if (isFeedStopped) {
      setRestartToken(token => token + 1);
      setIsFeedStopped(false);
      return;
    }

    setIsFeedStopped(true);
  }

  return (
    <div className={styles.root}>
      <header className={styles.header}>
        <div className={styles.headerTop}>
          <Heading level={1} className={styles.headerTitle}>
            Live Scoreboard
          </Heading>
          <button className={styles.feedControlButton} type="button" onClick={toggleLiveFeed}>
            {isFeedStopped ? 'Play' : 'Stop'}
          </button>
        </div>
        <div className={styles.headerBottom}>
          <nav className={styles.matchTabs} aria-label="Live matches">
            {MATCH_OPTIONS.map(match => {
              const isSelected = match.matchId === selectedMatchId;

              return (
                <button
                  className={isSelected ? styles.activeMatchTab : styles.matchTab}
                  type="button"
                  aria-current={isSelected ? 'page' : undefined}
                  onClick={() => setSelectedMatchId(match.matchId)}
                  key={match.matchId}
                >
                  <span className={styles.liveDot} aria-hidden="true" />
                  <span>
                    {match.homeTeam} vs {match.awayTeam}
                  </span>
                </button>
              );
            })}
          </nav>
        </div>
      </header>
      <main className={styles.main}>
        <Suspense fallback={<LoadingMessage>Loading dashboard…</LoadingMessage>}>
          <Dashboard
            matchId={selectedMatchId}
            matchIds={matchIds}
            paused={isFeedStopped}
            restartToken={restartToken}
          />
        </Suspense>
      </main>
    </div>
  );
}
