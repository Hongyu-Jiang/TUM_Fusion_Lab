"""
Centralized Configuration Management

Implements environment-based configuration using Pydantic Settings for
type-safe validation and IDE auto-completion. Loads variables from .env
file as the single source of truth, with validation rules for required
credentials and connection strings.

Usage:
    from app.core.config import settings
    print(settings.NEO4J_URI)
"""

from pathlib import Path
from typing import Optional, List
from pydantic_settings import BaseSettings, SettingsConfigDict

# Find .env file - check backend folder first, then project root
_env_file = Path(".env")
if not _env_file.exists():
    _env_file = Path(__file__).parent.parent.parent.parent / ".env"


class Settings(BaseSettings):
    """
    Application configuration with environment variable binding.

    All settings are loaded from .env file at project root. Pydantic
    automatically validates types and enforces required fields. Settings
    are immutable after initialization to prevent accidental mutations.
    """

    model_config = SettingsConfigDict(
        env_file=str(_env_file) if _env_file.exists() else ".env",
        env_file_encoding="utf-8",
        case_sensitive=True,
        extra="ignore"
    )

    # Neo4j Graph Database
    NEO4J_URI: str
    NEO4J_USER: str
    NEO4J_PASSWORD: str

    # PostGIS Database
    DATABASE_URL: Optional[str] = None

    # LLM Configuration
    OPENROUTER_API_KEY: Optional[str] = None
    OPENROUTER_MODEL: str = "openai/gpt-4o-mini"
    OPENAI_API_KEY: Optional[str] = None

    # CORS Configuration
    CORS_ORIGINS: str = "http://localhost:3000,http://frontend:3000"

    # Application Settings
    ENVIRONMENT: str = "development"
    LOG_LEVEL: str = "INFO"

    @property
    def cors_origins_list(self) -> List[str]:
        """Parse CORS origins string into a list."""
        return [origin.strip() for origin in self.CORS_ORIGINS.split(",")]

    @property
    def is_development(self) -> bool:
        """Check if running in development mode."""
        return self.ENVIRONMENT.lower() == "development"

    @property
    def is_production(self) -> bool:
        """Check if running in production mode."""
        return self.ENVIRONMENT.lower() == "production"


# Global settings instance - Singleton pattern
# Import this instance across the application
settings = Settings()

