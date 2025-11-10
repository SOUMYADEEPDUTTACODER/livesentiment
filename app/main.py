from fastapi import FastAPI, WebSocket, WebSocketDisconnect
from fastapi.middleware.cors import CORSMiddleware
from app.api.routes import router
import asyncio
import datetime

# Initialize FastAPI app
app = FastAPI(title="Real-Time Sentiment Analysis API")

# Enable CORS so frontend can connect
# In development: allow all origins for easy connection
# In production: specify exact frontend URL(s)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # For development - change to specific URLs in production
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include REST routes (/api/v1 endpoints)
app.include_router(router)


# In-memory storage for recent sentiment metrics
sentiment_stream = {
    "timestamp": [],
    "positive": [],
    "negative": []
}

# WebSocket clients set
connected_clients = set()


@app.get("/")
def root():
    """Health check endpoint."""
    return {"message": "✅ Sentiment Analysis API is running!"}


# --- WebSocket endpoint for live streaming sentiment metrics ---
@app.websocket("/ws/sentiment_stream")
async def websocket_sentiment_stream(websocket: WebSocket):
    """Broadcasts live sentiment trends to connected clients."""
    await websocket.accept()
    connected_clients.add(websocket)
    try:
        while True:
            # Every 3 seconds, send an update
            await asyncio.sleep(3)

            # Example data (you can connect this to your model.get_metrics())
            # In your production version, you'll fetch from model.get_metrics()
            current_time = datetime.datetime.now().strftime("%H:%M:%S")
            positive = len(sentiment_stream["positive"])
            negative = len(sentiment_stream["negative"])

            data = {
                "time": current_time,
                "positive": positive,
                "negative": negative
            }

            await websocket.send_json(data)
    except WebSocketDisconnect:
        connected_clients.remove(websocket)


# --- Utility function to push metrics after each prediction ---
def update_sentiment_stream(sentiment: str):
    """Called whenever model.predict_one() runs."""
    now = datetime.datetime.now().strftime("%H:%M:%S")

    # Append data points for trend visualization
    sentiment_stream["timestamp"].append(now)
    sentiment_stream[sentiment].append(1)


# Example: You can call this inside sentiment_model.predict_one() after determining sentiment:
# update_sentiment_stream(sentiment)

