import type { LiveFeedConnection, LiveFeedMessage } from './types';

export function createWebSocketFeed(matchId: string, wsUrl: string): LiveFeedConnection {
  const listeners = new Set<(message: LiveFeedMessage) => void>();
  let ws: WebSocket | null = null;
  let paused = false;

  const connect = () => {
    if (ws) return;

    ws = new WebSocket(wsUrl);

    ws.onopen = () => {
      // Send subscription message
      ws!.send(JSON.stringify({ type: 'subscribe', matchId }));
    };

    ws.onmessage = (event) => {
      if (paused) return;

      try {
        const message: LiveFeedMessage = JSON.parse(event.data);
        listeners.forEach(listener => listener(message));
      } catch (error) {
        console.error('Failed to parse WebSocket message:', error);
      }
    };

    ws.onclose = () => {
      ws = null;
    };

    ws.onerror = (error) => {
      console.error('WebSocket error:', error);
    };
  };

  const disconnect = () => {
    if (ws) {
      ws.close();
      ws = null;
    }
  };

  return {
    subscribe(listener: (message: LiveFeedMessage) => void) {
      listeners.add(listener);
      return () => {
        listeners.delete(listener);
      };
    },
    connect,
    disconnect,
    isPaused: () => paused,
    setPaused(p: boolean) {
      paused = p;
    },
  };
}
