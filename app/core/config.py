import os
from pydantic_settings import BaseSettings


class Settings(BaseSettings):
    APP_NAME: str = "Real-Time Sentiment Analysis API"
    APP_VERSION: str = "1.0.0"
    DEBUG: bool = True
    LOG_LEVEL: str = "INFO"
    MODEL_NAME: str = "distilbert-base-uncased-finetuned-sst-2-english"

    class Config:
        env_file = ".env"  # Load variables from .env file if present

settings = Settings()
