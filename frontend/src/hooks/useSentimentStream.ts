import { useState, useEffect } from 'react';
import { SentimentData, SentimentMetrics } from '../types/sentiment';

const BACKEND_URL = 'http://127.0.0.1:8000/stream';
const MAX_DATA_POINTS = 50;

export function useSentimentStream() {
  const [data, setData] = useState<SentimentData[]>([]);
  const [metrics, setMetrics] = useState<SentimentMetrics>({
    current: 'neutral',
    averageScore: 0,
    totalMessages: 0,
  });
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let eventSource: EventSource | null = null;
    let reconnectTimeout: NodeJS.Timeout;

    const connectToStream = () => {
      try {
        eventSource = new EventSource(BACKEND_URL);

        eventSource.onopen = () => {
          setIsLoading(false);
          setError(null);
        };

        eventSource.onmessage = (event) => {
          try {
            const newData: SentimentData = JSON.parse(event.data);

            setData((prevData) => {
              const updated = [...prevData, newData];
              return updated.slice(-MAX_DATA_POINTS);
            });

            setMetrics((prevMetrics) => {
              const totalMessages = prevMetrics.totalMessages + 1;
              const averageScore =
                (prevMetrics.averageScore * prevMetrics.totalMessages + newData.score) /
                totalMessages;

              return {
                current: newData.sentiment,
                averageScore,
                totalMessages,
              };
            });
          } catch (err) {
            console.error('Error parsing data:', err);
          }
        };

        eventSource.onerror = () => {
          setError('Connection lost. Retrying...');
          eventSource?.close();
          reconnectTimeout = setTimeout(connectToStream, 3000);
        };
      } catch (err) {
        setError('Failed to connect to backend');
        setIsLoading(false);
      }
    };

    connectToStream();

    return () => {
      eventSource?.close();
      clearTimeout(reconnectTimeout);
    };
  }, []);

  return { data, metrics, isLoading, error };
}
