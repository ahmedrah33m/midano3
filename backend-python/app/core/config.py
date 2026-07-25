"""
Midan Backend API - Configuration
إعدادات الـ Backend
"""
from pydantic_settings import BaseSettings
from typing import List


class Settings(BaseSettings):
    """إعدادات التطبيق"""

    # Application
    APP_NAME: str = "Midan API"
    APP_VERSION: str = "1.0.0"
    DEBUG: bool = True
    API_V1_PREFIX: str = "/api/v1"

    # Database
    DATABASE_URL: str = "postgresql://midan_user:midan_password@localhost:5432/midan"

    # JWT
    SECRET_KEY: str = "midan-secret-key-change-in-production-2026"
    ALGORITHM: str = "HS256"
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 15
    REFRESH_TOKEN_EXPIRE_DAYS: int = 7

    # CORS
    BACKEND_CORS_ORIGINS: List[str] = [
        "http://localhost:3000",        # Next.js dev
        "http://localhost:8080",        # Flutter web
        "https://midan.iq",             # Production website
        "https://www.midan.iq",
        "https://api.midan.iq",         # Production API
    ]

    # File Upload
    UPLOAD_DIR: str = "/var/www/midan/uploads"
    MAX_UPLOAD_SIZE: int = 10 * 1024 * 1024  # 10MB
    ALLOWED_IMAGE_TYPES: List[str] = ["image/jpeg", "image/png", "image/webp", "image/gif"]
    ALLOWED_VIDEO_TYPES: List[str] = ["video/mp4", "video/webm"]
    ALLOWED_DOC_TYPES: List[str] = ["application/pdf"]

    # Redis (for caching & Celery)
    REDIS_URL: str = "redis://localhost:6379/0"

    # Pagination
    DEFAULT_PAGE_SIZE: int = 20
    MAX_PAGE_SIZE: int = 100

    # Rate Limiting
    RATE_LIMIT_PER_MINUTE: int = 100

    class Config:
        env_file = ".env"
        case_sensitive = True


settings = Settings()
