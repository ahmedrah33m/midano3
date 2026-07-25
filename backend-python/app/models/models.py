"""
Midan Backend API - Database Models (SQLAlchemy)
نماذج قاعدة البيانات - PostgreSQL
"""
from sqlalchemy import (
    Column, String, Integer, Float, Boolean, DateTime, Text, ForeignKey,
    Table, JSON, Enum as SQLEnum
)
from sqlalchemy.orm import relationship
from datetime import datetime
from app.core.database import Base
import uuid


def generate_uuid():
    return str(uuid.uuid4())


# ============ جداول الربط (Many-to-Many) ============

post_tags = Table(
    'post_tags',
    Base.metadata,
    Column('post_id', String, ForeignKey('posts.id', ondelete='CASCADE'), primary_key=True),
    Column('tag_id', String, ForeignKey('tags.id', ondelete='CASCADE'), primary_key=True),
)


# ============ USERS ============

class User(Base):
    """المستخدمون"""
    __tablename__ = "users"

    id = Column(String, primary_key=True, default=generate_uuid)
    email = Column(String, unique=True, index=True, nullable=False)
    phone = Column(String, unique=True, nullable=True)
    password_hash = Column(String, nullable=False)
    first_name = Column(String, nullable=False)
    last_name = Column(String, nullable=False)
    avatar_url = Column(String, nullable=True)
    cover_url = Column(String, nullable=True)
    bio = Column(Text, nullable=True)
    title = Column(String, nullable=True)
    company = Column(String, nullable=True)
    location = Column(String, nullable=True)
    city = Column(String, nullable=True)
    website = Column(String, nullable=True)

    role = Column(String, default="USER")  # USER, EXPERT, COMPANY, ADMIN
    status = Column(String, default="ACTIVE")  # ACTIVE, INACTIVE, SUSPENDED
    verified = Column(Boolean, default=False)
    language = Column(String, default="en")
    theme = Column(String, default="system")

    follower_count = Column(Integer, default=0)
    following_count = Column(Integer, default=0)
    post_count = Column(Integer, default=0)
    profile_view_count = Column(Integer, default=0)
    wallet_balance = Column(Float, default=0.0)

    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)
    last_active_at = Column(DateTime, nullable=True)
    deleted_at = Column(DateTime, nullable=True)

    # Relations
    posts = relationship("Post", back_populates="author", cascade="all, delete-orphan")
    comments = relationship("Comment", back_populates="author", cascade="all, delete-orphan")
    likes = relationship("Like", back_populates="user", cascade="all, delete-orphan")
    saves = relationship("Save", back_populates="user", cascade="all, delete-orphan")
    skills = relationship("Skill", back_populates="user", cascade="all, delete-orphan")
    wallet = relationship("Wallet", back_populates="user", uselist=False, cascade="all, delete-orphan")
    notifications = relationship("Notification", back_populates="user", cascade="all, delete-orphan")


class Follow(Base):
    """المتابعون"""
    __tablename__ = "follows"

    id = Column(String, primary_key=True, default=generate_uuid)
    follower_id = Column(String, ForeignKey('users.id', ondelete='CASCADE'), nullable=False)
    following_id = Column(String, ForeignKey('users.id', ondelete='CASCADE'), nullable=False)
    created_at = Column(DateTime, default=datetime.utcnow)

    __table_args__ = (UniqueConstraint('follower_id', 'following_id', name='_follower_following_uc'),)


from sqlalchemy import UniqueConstraint


class Skill(Base):
    """المهارات"""
    __tablename__ = "skills"

    id = Column(String, primary_key=True, default=generate_uuid)
    user_id = Column(String, ForeignKey('users.id', ondelete='CASCADE'), nullable=False)
    name = Column(String, nullable=False)
    user = relationship("User", back_populates="skills")


# ============ POSTS ============

class Post(Base):
    """المنشورات"""
    __tablename__ = "posts"

    id = Column(String, primary_key=True, default=generate_uuid)
    author_id = Column(String, ForeignKey('users.id', ondelete='CASCADE'), nullable=False)
    type = Column(String, default="ARTICLE")  # NEWS, JOB, RESEARCH, INVESTMENT, ARTICLE, QUESTION, POLL, TENDER
    category = Column(String, nullable=True)
    title = Column(String, nullable=False)
    summary = Column(Text, nullable=True)
    content = Column(Text, nullable=True)
    image_url = Column(String, nullable=True)
    video_url = Column(String, nullable=True)
    pdf_url = Column(String, nullable=True)
    chart_data = Column(JSON, nullable=True)
    visibility = Column(String, default="PUBLIC")  # PUBLIC, FOLLOWERS, PRIVATE

    like_count = Column(Integer, default=0)
    comment_count = Column(Integer, default=0)
    share_count = Column(Integer, default=0)
    view_count = Column(Integer, default=0)
    save_count = Column(Integer, default=0)

    is_featured = Column(Boolean, default=False)
    is_breaking = Column(Boolean, default=False)
    published_at = Column(DateTime, default=datetime.utcnow)
    scheduled_at = Column(DateTime, nullable=True)

    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)
    deleted_at = Column(DateTime, nullable=True)

    # Relations
    author = relationship("User", back_populates="posts")
    comments = relationship("Comment", back_populates="post", cascade="all, delete-orphan")
    likes = relationship("Like", back_populates="post", cascade="all, delete-orphan")
    saves = relationship("Save", back_populates="post", cascade="all, delete-orphan")
    tags = relationship("Tag", secondary=post_tags, back_populates="posts")
    job = relationship("Job", back_populates="post", uselist=False, cascade="all, delete-orphan")


class Tag(Base):
    """الوسوم"""
    __tablename__ = "tags"

    id = Column(String, primary_key=True, default=generate_uuid)
    name = Column(String, unique=True, nullable=False)
    slug = Column(String, unique=True, nullable=False)
    post_count = Column(Integer, default=0)
    follower_count = Column(Integer, default=0)
    created_at = Column(DateTime, default=datetime.utcnow)

    posts = relationship("Post", secondary=post_tags, back_populates="tags")


class Comment(Base):
    """التعليقات"""
    __tablename__ = "comments"

    id = Column(String, primary_key=True, default=generate_uuid)
    post_id = Column(String, ForeignKey('posts.id', ondelete='CASCADE'), nullable=False)
    author_id = Column(String, ForeignKey('users.id', ondelete='CASCADE'), nullable=False)
    parent_id = Column(String, ForeignKey('comments.id', ondelete='CASCADE'), nullable=True)
    content = Column(Text, nullable=False)
    like_count = Column(Integer, default=0)
    reply_count = Column(Integer, default=0)

    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)
    deleted_at = Column(DateTime, nullable=True)

    # Relations
    post = relationship("Post", back_populates="comments")
    author = relationship("User", back_populates="comments")
    replies = relationship("Comment", backref="parent", remote_side=[id])


class Like(Base):
    """الإعجابات"""
    __tablename__ = "likes"

    id = Column(String, primary_key=True, default=generate_uuid)
    post_id = Column(String, ForeignKey('posts.id', ondelete='CASCADE'), nullable=False)
    user_id = Column(String, ForeignKey('users.id', ondelete='CASCADE'), nullable=False)
    created_at = Column(DateTime, default=datetime.utcnow)

    __table_args__ = (UniqueConstraint('post_id', 'user_id', name='_post_user_like_uc'),)

    post = relationship("Post", back_populates="likes")
    user = relationship("User", back_populates="likes")


class Save(Base):
    """المحفوظات"""
    __tablename__ = "saves"

    id = Column(String, primary_key=True, default=generate_uuid)
    post_id = Column(String, ForeignKey('posts.id', ondelete='CASCADE'), nullable=False)
    user_id = Column(String, ForeignKey('users.id', ondelete='CASCADE'), nullable=False)
    created_at = Column(DateTime, default=datetime.utcnow)

    __table_args__ = (UniqueConstraint('post_id', 'user_id', name='_post_user_save_uc'),)

    post = relationship("Post", back_populates="saves")
    user = relationship("User", back_populates="saves")


# ============ JOBS ============

class Job(Base):
    """الوظائف"""
    __tablename__ = "jobs"

    id = Column(String, primary_key=True, default=generate_uuid)
    post_id = Column(String, ForeignKey('posts.id', ondelete='CASCADE'), unique=True, nullable=False)
    title = Column(String, nullable=False)
    title_ar = Column(String, nullable=True)
    description = Column(Text, nullable=False)
    requirements = Column(JSON, default=list)  # ["CFA preferred", "5+ years"]
    skills = Column(JSON, default=list)
    salary_min = Column(Float, nullable=True)
    salary_max = Column(Float, nullable=True)
    currency = Column(String, default="USD")
    location = Column(String, nullable=False)
    location_ar = Column(String, nullable=True)
    is_remote = Column(Boolean, default=False)
    type = Column(String, default="FULL_TIME")  # FULL_TIME, PART_TIME, CONTRACT, INTERNSHIP, REMOTE
    experience_years = Column(Integer, default=0)
    status = Column(String, default="OPEN")  # OPEN, CLOSED, DRAFT, EXPIRED
    applicant_count = Column(Integer, default=0)
    deadline = Column(DateTime, nullable=True)
    created_at = Column(DateTime, default=datetime.utcnow)

    post = relationship("Post", back_populates="job")
    applications = relationship("Application", back_populates="job", cascade="all, delete-orphan")


class Application(Base):
    """طلبات التوظيف"""
    __tablename__ = "applications"

    id = Column(String, primary_key=True, default=generate_uuid)
    job_id = Column(String, ForeignKey('jobs.id', ondelete='CASCADE'), nullable=False)
    user_id = Column(String, ForeignKey('users.id', ondelete='CASCADE'), nullable=False)
    cover_letter = Column(Text, nullable=True)
    resume_url = Column(String, nullable=True)
    status = Column(String, default="PENDING")  # PENDING, REVIEWING, INTERVIEW, OFFERED, REJECTED, WITHDRAWN
    answers = Column(JSON, nullable=True)
    applied_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)
    withdrawn_at = Column(DateTime, nullable=True)

    __table_args__ = (UniqueConstraint('job_id', 'user_id', name='_job_user_app_uc'),)

    job = relationship("Job", back_populates="applications")


# ============ ECONOMIC DATA ============

class Currency(Base):
    """أسعار العملات"""
    __tablename__ = "currencies"

    id = Column(String, primary_key=True, default=generate_uuid)
    pair = Column(String, unique=True, nullable=False)  # "USD/IQD"
    base = Column(String, nullable=False)
    quote = Column(String, nullable=False)
    rate = Column(Float, nullable=False)
    change_24h = Column(Float, default=0)
    high_24h = Column(Float, nullable=True)
    low_24h = Column(Float, nullable=True)
    updated_at = Column(DateTime, default=datetime.utcnow)


class Commodity(Base):
    """أسعار السلع"""
    __tablename__ = "commodities"

    id = Column(String, primary_key=True, default=generate_uuid)
    name = Column(String, unique=True, nullable=False)
    name_ar = Column(String, nullable=True)
    type = Column(String, nullable=False)  # GOLD, OIL, SILVER, GAS
    price = Column(Float, nullable=False)
    unit = Column(String, nullable=False)
    change_24h = Column(Float, default=0)
    updated_at = Column(DateTime, default=datetime.utcnow)


class EconomicEvent(Base):
    """الأحداث الاقتصادية"""
    __tablename__ = "economic_events"

    id = Column(String, primary_key=True, default=generate_uuid)
    title = Column(String, nullable=False)
    title_ar = Column(String, nullable=True)
    description = Column(Text, nullable=True)
    country = Column(String, default="IQ")
    impact = Column(String, default="MEDIUM")  # HIGH, MEDIUM, LOW
    event_date = Column(DateTime, nullable=False)
    created_at = Column(DateTime, default=datetime.utcnow)


# ============ NOTIFICATIONS ============

class Notification(Base):
    """الإشعارات"""
    __tablename__ = "notifications"

    id = Column(String, primary_key=True, default=generate_uuid)
    user_id = Column(String, ForeignKey('users.id', ondelete='CASCADE'), nullable=False)
    type = Column(String, nullable=False)  # JOB_MATCH, COMMENT, LIKE, MENTION, MESSAGE, SYSTEM
    title = Column(String, nullable=False)
    body = Column(Text, nullable=False)
    data = Column(JSON, default=dict)
    is_read = Column(Boolean, default=False)
    created_at = Column(DateTime, default=datetime.utcnow)
    read_at = Column(DateTime, nullable=True)

    user = relationship("User", back_populates="notifications")


# ============ WALLET ============

class Wallet(Base):
    """المحفظة"""
    __tablename__ = "wallets"

    id = Column(String, primary_key=True, default=generate_uuid)
    user_id = Column(String, ForeignKey('users.id', ondelete='CASCADE'), unique=True, nullable=False)
    balance = Column(Float, default=0.0)
    pending_balance = Column(Float, default=0.0)
    total_deposited = Column(Float, default=0.0)
    total_withdrawn = Column(Float, default=0.0)
    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)

    user = relationship("User", back_populates="wallet")
    transactions = relationship("Transaction", back_populates="wallet", cascade="all, delete-orphan")


class Transaction(Base):
    """المعاملات المالية"""
    __tablename__ = "transactions"

    id = Column(String, primary_key=True, default=generate_uuid)
    wallet_id = Column(String, ForeignKey('wallets.id', ondelete='CASCADE'), nullable=False)
    user_id = Column(String, ForeignKey('users.id', ondelete='CASCADE'), nullable=False)
    type = Column(String, nullable=False)  # DEPOSIT, WITHDRAWAL, CONSULTATION, COURSE, SUBSCRIPTION, REFUND
    amount = Column(Float, nullable=False)
    status = Column(String, default="PENDING")  # PENDING, COMPLETED, FAILED, REFUNDED
    description = Column(String, nullable=True)
    metadata = Column(JSON, default=dict)
    reference = Column(String, unique=True, nullable=True)
    created_at = Column(DateTime, default=datetime.utcnow)
    completed_at = Column(DateTime, nullable=True)

    wallet = relationship("Wallet", back_populates="transactions")
