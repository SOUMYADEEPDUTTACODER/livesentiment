export interface SentimentData {
  timestamp: string;
  score: number;
  sentiment: 'positive' | 'negative' | 'neutral';
  message?: string;
}

export interface SentimentMetrics {
  current: 'positive' | 'negative' | 'neutral';
  averageScore: number;
  totalMessages: number;
}
