"""
Midan Backend API - Database Connection
اتصال PostgreSQL
"""
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker, declarative_base
from app.core.config import settings

# إنشاء محرك قاعدة البيانات
engine = create_engine(
    settings.DATABASE_URL,
    pool_size=20,
    max_overflow=10,
    pool_pre_ping=True,
    pool_recycle=3600,
    echo=settings.DEBUG,
)

# إنشاء Session
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)

# Base model
Base = declarative_base()


# Dependency للحصول على session
def get_db():
    """يعطي session لقاعدة البيانات لكل طلب"""
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()
