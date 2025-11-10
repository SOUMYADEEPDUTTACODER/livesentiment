# Real-Time Sentiment Analysis

A full-stack application for real-time sentiment analysis with a FastAPI backend and React frontend. This application provides REST API endpoints for sentiment prediction and WebSocket support for real-time sentiment streaming.

## 🚀 Features

### Backend
- **FastAPI REST API** with automatic OpenAPI documentation
- **WebSocket support** for real-time sentiment streaming
- **Transformer-based sentiment analysis** using DistilBERT
- **Multilingual support** with auto-detection and translation
- **Batch prediction** for processing multiple texts
- **Metrics tracking** (request count, latency, sentiment distribution)
- **CORS enabled** for frontend integration

### Frontend
- **React with TypeScript** for type-safe development
- **Real-time WebSocket connection** for live updates
- **Interactive sentiment charts** using Recharts
- **Responsive dashboard** with Tailwind CSS
- **Error handling** and connection status indicators
- **Modern UI** with dark theme

## 📁 Project Structure

```
sentiment/
├── app/                      # Backend (FastAPI)
│   ├── api/                  # API routes
│   │   └── routes.py         # REST endpoints
│   ├── core/                 # Configuration and logging
│   │   ├── config.py         # Application settings
│   │   └── logger.py         # Logging configuration
│   ├── models/               # ML models
│   │   └── sentiment_model.py # Sentiment analysis model
│   ├── utils/                # Utilities
│   │   └── preprocessor.py   # Text preprocessing
│   └── main.py               # FastAPI application entry point
├── frontend/                 # Frontend (React + TypeScript)
│   ├── src/
│   │   ├── components/       # React components
│   │   │   ├── Dashboard.tsx
│   │   │   ├── Navbar.tsx
│   │   │   ├── SentimentChart.tsx
│   │   │   └── MetricCard.tsx
│   │   ├── config/           # Configuration
│   │   │   └── api.ts        # API configuration
│   │   ├── hooks/            # Custom React hooks
│   │   │   └── useSentimentStream.ts
│   │   ├── services/         # API services
│   │   │   └── api.ts        # REST API functions
│   │   ├── types/            # TypeScript types
│   │   │   └── sentiment.ts
│   │   ├── App.tsx
│   │   └── main.tsx
│   ├── package.json
│   └── vite.config.ts
├── requirements.txt          # Python dependencies
├── Dockerfile               # Docker configuration
├── docker-compose.yml       # Docker Compose configuration
└── README.md               # This file
```

## 🛠️ Prerequisites

### Backend
- Python 3.8 or higher
- pip (Python package manager)
- (Optional) CUDA-enabled GPU for faster inference

### Frontend
- Node.js 16 or higher
- npm or yarn

## 📦 Installation

### Backend Setup

1. **Clone the repository** (if applicable):
   ```bash
   git clone <repository-url>
   cd sentiment
   ```

2. **Create a virtual environment** (recommended):
   ```bash
   python -m venv venv
   
   # On Windows
   venv\Scripts\activate
   
   # On macOS/Linux
   source venv/bin/activate
   ```

3. **Install dependencies**:
   ```bash
   pip install -r requirements.txt
   ```

4. **Create logs directory** (if it doesn't exist):
   ```bash
   mkdir logs
   ```

### Frontend Setup

1. **Navigate to the frontend directory**:
   ```bash
   cd frontend
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

## 🚀 Running the Application

### Development Mode

#### Start Backend

```bash
# From the root directory
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

The backend will be available at:
- API: `http://localhost:8000`
- API Documentation: `http://localhost:8000/docs`
- ReDoc: `http://localhost:8000/redoc`

#### Start Frontend

```bash
# From the frontend directory
cd frontend
npm run dev
```

The frontend will be available at `http://localhost:5173`

### Using Docker

1. **Build and run with Docker Compose**:
   ```bash
   docker-compose up --build
   ```

2. **Or build and run individually**:
   ```bash
   # Build the image
   docker build -t sentiment-api .
   
   # Run the container
   docker run -p 8000:8000 sentiment-api
   ```

## 📡 API Endpoints

### REST API

#### Health Check
```http
GET /
```
Returns API health status.

#### Predict Sentiment (Single Text)
```http
POST /api/v1/predict/
Content-Type: application/json

{
  "text": "I love this product!"
}
```

**Response:**
```json
{
  "sentiment": "positive",
  "score": 0.9998,
  "text": "I love this product!"
}
```

#### Predict Sentiment (Batch)
```http
POST /api/v1/predict_batch/
Content-Type: application/json

{
  "texts": ["I love this!", "I hate bugs!"]
}
```

**Response:**
```json
{
  "results": [
    {
      "text": "I love this!",
      "sentiment": "positive",
      "score": 0.9995
    },
    {
      "text": "I hate bugs!",
      "sentiment": "negative",
      "score": 0.9987
    }
  ],
  "batch_size": 2
}
```

#### Get Metrics
```http
GET /api/v1/metrics/
```

**Response:**
```json
{
  "total_requests": 42,
  "average_latency_sec": 0.032,
  "sentiment_distribution": {
    "positive": 28,
    "negative": 14
  }
}
```

### WebSocket

#### Real-Time Sentiment Stream
```websocket
ws://localhost:8000/ws/sentiment_stream
```

**Data Format:**
```json
{
  "time": "14:30:45",
  "positive": 15,
  "negative": 5
}
```

## 🔧 Configuration

### Backend Environment Variables

Create a `.env` file in the root directory (optional):

```env
APP_NAME=Real-Time Sentiment Analysis API
APP_VERSION=1.0.0
DEBUG=True
LOG_LEVEL=INFO
MODEL_NAME=distilbert-base-uncased-finetuned-sst-2-english
```

### Frontend Environment Variables

Create a `.env` file in the `frontend` directory (optional):

```env
VITE_API_BASE_URL=http://localhost:8000
VITE_WS_URL=ws://localhost:8000/ws/sentiment_stream
```

If not specified, the defaults are used.

## 🧪 Testing the API

### Using cURL

```bash
# Health check
curl http://localhost:8000/

# Predict sentiment
curl -X POST "http://localhost:8000/api/v1/predict/" \
  -H "Content-Type: application/json" \
  -d '{"text": "I love this product!"}'

# Get metrics
curl http://localhost:8000/api/v1/metrics/
```

### Using Python

```python
import requests

# Predict sentiment
response = requests.post(
    "http://localhost:8000/api/v1/predict/",
    json={"text": "I love this product!"}
)
print(response.json())
```

### Using the Frontend API Service

```typescript
import { predictSentiment, getMetrics } from './services/api';

// Predict sentiment
const result = await predictSentiment("I love this product!");
console.log(result);

// Get metrics
const metrics = await getMetrics();
console.log(metrics);
```

## 📊 Frontend Features

### Real-Time Dashboard
- Live sentiment metrics
- Interactive charts showing sentiment trends over time
- Connection status indicator
- Error handling with user-friendly messages

### WebSocket Integration
- Automatic reconnection on disconnect
- Real-time data updates
- Connection status monitoring
- Error handling and recovery

## 🐛 Troubleshooting

### Backend Issues

**Issue: Module not found errors**
- Solution: Ensure you're in the virtual environment and all dependencies are installed
- Run: `pip install -r requirements.txt`

**Issue: Model download fails**
- Solution: Check internet connection. The model is downloaded from Hugging Face on first run
- The model will be cached in `~/.cache/huggingface/` after first download

**Issue: Port already in use**
- Solution: Change the port in the uvicorn command: `--port 8001`

### Frontend Issues

**Issue: CORS errors**
- Solution: Ensure the backend CORS middleware is properly configured
- Check that the backend is running on the correct port

**Issue: WebSocket connection fails**
- Solution: Verify the backend is running and the WebSocket URL is correct
- Check browser console for connection errors
- Ensure no firewall is blocking WebSocket connections

**Issue: Port already in use**
- Solution: Change the port in `vite.config.ts` or use: `npm run dev -- --port 5174`

### General Issues

**Issue: Dependencies not installing**
- Solution: Update pip/npm to the latest version
- For Python: `pip install --upgrade pip`
- For Node: `npm install -g npm@latest`

## 📝 Development

### Backend Development

- The backend uses FastAPI with auto-reload enabled (`--reload` flag)
- Logs are written to `logs/app.log` and stdout
- API documentation is auto-generated at `/docs`
- Hot reload is enabled for development

### Frontend Development

- Uses Vite for fast development with HMR (Hot Module Replacement)
- TypeScript for type safety
- ESLint for code quality
- Tailwind CSS for styling

### Code Structure

- **Backend**: Follows FastAPI best practices with separated routes, models, and utilities
- **Frontend**: Component-based architecture with custom hooks and services
- **Type Safety**: TypeScript on frontend, type hints on backend

## 🚢 Production Deployment

### Backend

1. **Update CORS settings** in `app/main.py`:
   ```python
   allow_origins=["https://your-frontend-domain.com"]
   ```

2. **Set environment variables**:
   ```env
   DEBUG=False
   LOG_LEVEL=WARNING
   ```

3. **Run with production server**:
   ```bash
   uvicorn app.main:app --host 0.0.0.0 --port 8000 --workers 4
   ```

### Frontend

1. **Build for production**:
   ```bash
   cd frontend
   npm run build
   ```

2. **Serve the built files**:
   ```bash
   npm run preview
   ```

3. **Or deploy to a static hosting service** (Vercel, Netlify, etc.)

### Docker Production

```bash
# Build production image
docker build -t sentiment-api:production .

# Run with environment variables
docker run -p 8000:8000 \
  -e DEBUG=False \
  -e LOG_LEVEL=WARNING \
  sentiment-api:production
```

## 📚 Additional Resources

- [FastAPI Documentation](https://fastapi.tiangolo.com/)
- [React Documentation](https://react.dev/)
- [TypeScript Documentation](https://www.typescriptlang.org/)
- [Tailwind CSS Documentation](https://tailwindcss.com/)
- [Recharts Documentation](https://recharts.org/)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙏 Acknowledgments

- [Hugging Face](https://huggingface.co/) for the pre-trained sentiment analysis model
- [FastAPI](https://fastapi.tiangolo.com/) for the amazing web framework
- [React](https://react.dev/) for the frontend framework
- [Tailwind CSS](https://tailwindcss.com/) for the utility-first CSS framework

---

**Note**: Make sure to create the `app/main.py` file if it doesn't exist. This file should contain the FastAPI application setup with CORS middleware and WebSocket endpoint configuration.

