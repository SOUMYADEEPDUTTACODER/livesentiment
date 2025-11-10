from loguru import logger
import sys
from app.core.config import settings

# Configure Loguru logger
logger.remove()  # Remove default handler
logger.add(
    sys.stdout,
    colorize=True,
    format="<green>{time:YYYY-MM-DD HH:mm:ss}</green> | "
           "<level>{level: <8}</level> | "
           "<cyan>{name}</cyan>:<cyan>{function}</cyan>:<cyan>{line}</cyan> - "
           "<level>{message}</level>",
    level=settings.LOG_LEVEL,
)

# Optional: log to file (comment out if not needed)
logger.add("logs/app.log", rotation="10 MB", level="INFO", enqueue=True)

# Example usage: logger.info("Server started")
