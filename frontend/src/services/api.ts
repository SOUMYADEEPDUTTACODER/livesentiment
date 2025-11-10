import { API_CONFIG, API_ENDPOINTS } from '../config/api';

export interface PredictResponse {
  sentiment: 'positive' | 'negative' | 'neutral';
  score: number;
  text?: string;
}

export interface PredictBatchResponse {
  results: Array<{
    text: string;
    sentiment: 'positive' | 'negative' | 'neutral';
    score: number;
  }>;
  batch_size: number;
}

export interface MetricsResponse {
  total_requests: number;
  average_latency_sec: number;
  sentiment_distribution: {
    positive: number;
    negative: number;
  };
}

/**
 * Predict sentiment for a single text
 */
export async function predictSentiment(text: string): Promise<PredictResponse> {
  const response = await fetch(`${API_CONFIG.BASE_URL}${API_ENDPOINTS.PREDICT}`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ text }),
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({ detail: 'Unknown error' }));
    throw new Error(error.detail || `HTTP error! status: ${response.status}`);
  }

  return response.json();
}

/**
 * Predict sentiment for multiple texts
 */
export async function predictBatchSentiment(texts: string[]): Promise<PredictBatchResponse> {
  const response = await fetch(`${API_CONFIG.BASE_URL}${API_ENDPOINTS.PREDICT_BATCH}`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ texts }),
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({ detail: 'Unknown error' }));
    throw new Error(error.detail || `HTTP error! status: ${response.status}`);
  }

  return response.json();
}

/**
 * Get sentiment analysis metrics
 */
export async function getMetrics(): Promise<MetricsResponse> {
  const response = await fetch(`${API_CONFIG.BASE_URL}${API_ENDPOINTS.METRICS}`);

  if (!response.ok) {
    const error = await response.json().catch(() => ({ detail: 'Unknown error' }));
    throw new Error(error.detail || `HTTP error! status: ${response.status}`);
  }

  return response.json();
}

/**
 * Health check endpoint
 */
export async function healthCheck(): Promise<{ message: string }> {
  const response = await fetch(`${API_CONFIG.BASE_URL}${API_ENDPOINTS.HEALTH}`);

  if (!response.ok) {
    throw new Error(`HTTP error! status: ${response.status}`);
  }

  return response.json();
}

