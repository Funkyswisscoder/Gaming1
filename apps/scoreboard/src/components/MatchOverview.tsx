import { memo } from 'react';
import { Card } from 'ui-components';
import type { MatchState } from '../types';

interface MatchOverviewProps {
  state: MatchState;
}

function MatchOverviewComponent({ state }: MatchOverviewProps) {
  return (
    <Card asChild>
      <section aria-label="Match overview">
        <p>
          {state.homeTeam} vs {state.awayTeam}
        </p>
      </section>
    </Card>
  );
}

export const MatchOverview = memo(MatchOverviewComponent);
