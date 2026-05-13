import { memo } from 'react';
import { Card } from 'ui-components';
import type { MatchEvent } from '../types';
import styles from './LiveEventFeed.module.css';

interface LiveEventFeedProps {
  events: MatchEvent[];
}

const eventLabel: Record<MatchEvent['type'], string> = {
  goal: 'Goal',
  yellow_card: 'Yellow card',
  red_card: 'Red card',
  substitution: 'Substitution',
};

const eventTone: Record<MatchEvent['type'], string> = {
  goal: styles.goal,
  yellow_card: styles.yellowCard,
  red_card: styles.redCard,
  substitution: styles.substitution,
};

const teamLabel: Record<MatchEvent['team'], string> = {
  home: 'Home',
  away: 'Away',
};

function formatMinute(minute: number) {
  return `${minute}'`;
}

function formatEventDetail(event: MatchEvent) {
  if (event.type === 'substitution' && event.secondary) {
    return `${event.playerName} for ${event.secondary}`;
  }

  return event.playerName;
}

function LiveEventFeedComponent({ events }: LiveEventFeedProps) {
  const sortedEvents = [...events].sort((a, b) => b.minute - a.minute);

  return (
    <Card asChild>
      <section className={styles.feed} aria-label="Live event feed">
        <div className={styles.header}>
          <h2 className={styles.title}>Live event feed</h2>
          <span className={styles.count}>{events.length}</span>
        </div>

        {sortedEvents.length > 0 ? (
          <ol className={styles.list}>
            {sortedEvents.map(event => (
              <li className={styles.event} key={event.id}>
                <span className={styles.minute}>{formatMinute(event.minute)}</span>
                <span className={`${styles.type} ${eventTone[event.type]}`}>
                  {eventLabel[event.type]}
                </span>
                <span className={styles.player}>{formatEventDetail(event)}</span>
                <span className={styles.team}>{teamLabel[event.team]}</span>
              </li>
            ))}
          </ol>
        ) : (
          <p className={styles.empty}>No events yet.</p>
        )}
      </section>
    </Card>
  );
}

export const LiveEventFeed = memo(LiveEventFeedComponent);
