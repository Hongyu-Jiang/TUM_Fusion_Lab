import logging
from contextlib import asynccontextmanager

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.api.v1.endpoints import chat
from app.core.config import settings

# Configure logging
logging.basicConfig(
    level=getattr(logging, settings.LOG_LEVEL),
    format="%(asctime)s - %(name)s - %(levelname)s - %(message)s"
)
logger = logging.getLogger(__name__)


@asynccontextmanager
async def lifespan(app: FastAPI):
    """Application startup and shutdown lifecycle."""
    logger.info("HochvoltNexus API starting up")
    yield
    logger.info("HochvoltNexus API shutting down")


app = FastAPI(
    title="HochvoltNexus API",
    description="Multi-modal RAG API for BIM Digital Twin queries",
    version="1.0.0",
    lifespan=lifespan
)

# CORS middleware - use settings or fallback to defaults
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.cors_origins_list,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Register router
app.include_router(chat.router, prefix="/api/v1", tags=["Chat"])


@app.get("/")
def health_check():
    """Health check endpoint with service status."""
    return {
        "status": "healthy",
        "service": "HochvoltNexus API",
        "environment": settings.ENVIRONMENT
    }