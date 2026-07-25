"""
Pydantic Schemas - Data Validation
"""
from pydantic import BaseModel, EmailStr, Field
from datetime import datetime
from typing import Optional, List, Any
from pydantic import ConfigDict


# ============ AUTH SCHEMAS ============

class UserCreate(BaseModel):
    first_name: str = Field(..., min_length=1, max_length=100)
    last_name: str = Field(..., min_length=1, max_length=100)
    email: EmailStr
    password: str = Field(..., min_length=6, max_length=100)
    phone: Optional[str] = None
    title: Optional[str] = None
    company: Optional[str] = None


class UserLogin(BaseModel):
    email: EmailStr
    password: str


class UserUpdate(BaseModel):
    first_name: Optional[str] = None
    last_name: Optional[str] = None
    bio: Optional[str] = None
    title: Optional[str] = None
    company: Optional[str] = None
    location: Optional[str] = None
    city: Optional[str] = None
    website: Optional[str] = None
    avatar_url: Optional[str] = None
    cover_url: Optional[str] = None
    language: Optional[str] = None
    theme: Optional[str] = None


class UserResponse(BaseModel):
    id: str
    email: str
    first_name: str
    last_name: str
    full_name: str
    avatar_url: Optional[str] = None
    cover_url: Optional[str] = None
    bio: Optional[str] = None
    title: Optional[str] = None
    company: Optional[str] = None
    location: Optional[str] = None
    city: Optional[str] = None
    website: Optional[str] = None
    role: str
    status: str
    verified: bool
    language: str
    theme: str
    follower_count: int
    following_count: int
    post_count: int
    profile_view_count: int
    wallet_balance: float
    created_at: datetime

    model_config = ConfigDict(from_attributes=True)

    @classmethod
    def from_orm(cls, obj):
        return cls(
            id=obj.id,
            email=obj.email,
            first_name=obj.first_name,
            last_name=obj.last_name,
            full_name=f"{obj.first_name} {obj.last_name}",
            avatar_url=obj.avatar_url,
            cover_url=obj.cover_url,
            bio=obj.bio,
            title=obj.title,
            company=obj.company,
            location=obj.location,
            city=obj.city,
            website=obj.website,
            role=obj.role,
            status=obj.status,
            verified=obj.verified,
            language=obj.language,
            theme=obj.theme,
            follower_count=obj.follower_count,
            following_count=obj.following_count,
            post_count=obj.post_count,
            profile_view_count=obj.profile_view_count,
            wallet_balance=obj.wallet_balance,
            created_at=obj.created_at,
        )


class TokenResponse(BaseModel):
    access_token: str
    refresh_token: str
    token_type: str = "bearer"
    expires_in: int
    user: UserResponse


# ============ POST SCHEMAS ============

class PostCreate(BaseModel):
    type: str = "ARTICLE"
    category: Optional[str] = None
    title: str = Field(..., min_length=1, max_length=500)
    summary: Optional[str] = None
    content: Optional[str] = None
    image_url: Optional[str] = None
    video_url: Optional[str] = None
    tags: List[str] = []
    visibility: str = "PUBLIC"


class PostResponse(BaseModel):
    id: str
    type: str
    category: Optional[str] = None
    title: str
    summary: Optional[str] = None
    content: Optional[str] = None
    image_url: Optional[str] = None
    video_url: Optional[str] = None
    tags: List[str] = []
    author: Optional[UserResponse] = None
    like_count: int
    comment_count: int
    share_count: int
    view_count: int
    is_featured: bool
    is_breaking: bool
    liked: bool = False
    saved: bool = False
    published_at: datetime
    time_ago: str = ""

    model_config = ConfigDict(from_attributes=True)


class CommentCreate(BaseModel):
    content: str = Field(..., min_length=1, max_length=2000)
    parent_id: Optional[str] = None


class CommentResponse(BaseModel):
    id: str
    content: str
    author: UserResponse
    like_count: int
    created_at: datetime
    time_ago: str = ""

    model_config = ConfigDict(from_attributes=True)


# ============ JOB SCHEMAS ============

class JobResponse(BaseModel):
    id: str
    title: str
    description: str
    requirements: List[str] = []
    skills: List[str] = []
    salary_min: Optional[float] = None
    salary_max: Optional[float] = None
    salary: Optional[str] = None
    currency: str
    location: str
    is_remote: bool
    type: str
    experience_years: int
    status: str
    applicant_count: int
    created_at: datetime
    time_ago: str = ""

    model_config = ConfigDict(from_attributes=True)


class ApplicationCreate(BaseModel):
    cover_letter: Optional[str] = None
    resume_url: Optional[str] = None
    answers: Optional[dict] = None


# ============ ECONOMIC SCHEMAS ============

class CurrencyResponse(BaseModel):
    pair: str
    base: str
    quote: str
    value: float
    change_24h: float
    positive: bool
    change_percent: str

    model_config = ConfigDict(from_attributes=True)


class CommodityResponse(BaseModel):
    name: str
    type: str
    price: float
    unit: str
    change_24h: float
    positive: bool
    change_percent: str

    model_config = ConfigDict(from_attributes=True)


# ============ NOTIFICATION SCHEMAS ============

class NotificationResponse(BaseModel):
    id: str
    type: str
    title: str
    body: str
    is_read: bool
    created_at: datetime
    time_ago: str = ""

    model_config = ConfigDict(from_attributes=True)


# ============ GENERIC SCHEMAS ============

class PaginationMeta(BaseModel):
    page: int
    limit: int
    total: int
    total_pages: int
    has_more: bool


class SuccessResponse(BaseModel):
    success: bool = True
    data: Any
    meta: Optional[PaginationMeta] = None


class ErrorResponse(BaseModel):
    success: bool = False
    error: dict
