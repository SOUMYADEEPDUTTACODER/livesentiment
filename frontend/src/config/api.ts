// API Configuration
export const API_CONFIG = {
  // Backend API base URL - defaults to FastAPI default port
  BASE_URL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000',
  // WebSocket URL for real-time sentiment stream
  WS_URL: import.meta.env.VITE_WS_URL || 'ws://localhost:8000/ws/sentiment_stream',
};

// API Endpoints
export const API_ENDPOINTS = {
  HEALTH: '/',
  PREDICT: '/api/v1/predict/',
  PREDICT_BATCH: '/api/v1/predict_batch/',
  METRICS: '/api/v1/metrics/',
};

