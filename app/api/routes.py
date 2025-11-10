# app/api/routes.py

from fastapi import APIRouter, HTTPException
from app.models.sentiment_model import SentimentModel

router = APIRouter(prefix="/api/v1", tags=["Sentiment"])
model = SentimentModel()


@router.post("/predict/")
async def predict_sentiment(payload: dict):
    """
    Single text sentiment prediction.
    Example input:
    {
      "text": "I love AI!"
    }
    """
    text = payload.get("text")
    if not text or not text.strip():
        raise HTTPException(status_code=400, detail="Text cannot be empty.")
    return model.predict_one(text)


@router.post("/predict_batch/")
async def predict_batch(payload: dict):
    """
    Batch sentiment prediction.
    Example input:
    {
      "texts": ["I love AI!", "I hate bugs!"]
    }
    """
    texts = payload.get("texts")
    if not texts or not isinstance(texts, list):
        raise HTTPException(
            status_code=400,
            detail="Provide 'texts' as a list of strings."
        )

    # ✅ `predict_batch` already returns {"results": [...], "batch_size": N}
    return model.predict_batch(texts)


@router.get("/metrics/")
async def get_metrics():
    """
    Returns usage metrics for the sentiment model.
    Example output:
    {
      "total_requests": 12,
      "average_latency_sec": 0.032,
      "sentiment_distribution": {"positive": 8, "negative": 4}
    }
    """
    return model.get_metrics()
