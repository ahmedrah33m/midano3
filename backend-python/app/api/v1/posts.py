"""Posts API - المنشورات"""
from fastapi import APIRouter, Depends, HTTPException, Query, status
from sqlalchemy.orm import Session
from typing import List, Optional
from datetime import datetime, timedelta

from app.core.database import get_db
from app.core.security import create_access_token
from app.models.models import User, Post, Comment, Like, Save, Tag
from app.schemas.schemas import (
    PostCreate, PostResponse, CommentCreate, CommentResponse,
    PaginationMeta, SuccessResponse
)
from app.api.v1.auth import get_current_user

router = APIRouter()


def get_time_ago(date: datetime) -> str:
    """حساب الوقت المنقضي"""
    now = datetime.utcnow()
    diff = now - date
    if diff.days > 7:
        return date.strftime("%Y-%m-%d")
    if diff.days > 0:
        return f"{diff.days}d ago"
    if diff.seconds > 3600:
        return f"{diff.seconds // 3600}h ago"
    if diff.seconds > 60:
        return f"{diff.seconds // 60}m ago"
    return "just now"


def format_post(post: Post, current_user_id: Optional[str] = None) -> dict:
    """تنسيق المنشور للresponse"""
    return {
        "id": post.id,
        "type": post.type,
        "category": post.category,
        "title": post.title,
        "summary": post.summary,
        "content": post.content,
        "image_url": post.image_url,
        "video_url": post.video_url,
        "tags": [t.name for t in post.tags] if post.tags else [],
        "author": {
            "id": post.author.id,
            "email": post.author.email,
            "first_name": post.author.first_name,
            "last_name": post.author.last_name,
            "full_name": f"{post.author.first_name} {post.author.last_name}",
            "avatar_url": post.author.avatar_url,
            "title": post.author.title,
            "verified": post.author.verified,
            "follower_count": post.author.follower_count,
            "following_count": post.author.following_count,
            "post_count": post.author.post_count,
            "role": post.author.role,
            "status": post.author.status,
            "language": post.author.language,
            "theme": post.author.theme,
            "profile_view_count": post.author.profile_view_count,
            "wallet_balance": post.author.wallet_balance,
            "created_at": post.author.created_at.isoformat(),
            "bio": post.author.bio,
            "company": post.author.company,
            "location": post.author.location,
            "city": post.author.city,
            "website": post.author.website,
            "cover_url": post.author.cover_url,
        } if post.author else None,
        "like_count": post.like_count,
        "comment_count": post.comment_count,
        "share_count": post.share_count,
        "view_count": post.view_count,
        "is_featured": post.is_featured,
        "is_breaking": post.is_breaking,
        "liked": any(l.user_id == current_user_id for l in post.likes) if post.likes else False,
        "saved": any(s.user_id == current_user_id for s in post.saves) if post.saves else False,
        "published_at": post.published_at.isoformat(),
        "time_ago": get_time_ago(post.published_at),
    }


@router.get("/feed")
async def get_feed(
    page: int = Query(1, ge=1),
    limit: int = Query(10, ge=1, le=100),
    category: str = "all",
    type: Optional[str] = None,
    db: Session = Depends(get_db),
):
    """الحصول على الـ feed"""
    query = db.query(Post).filter(
        Post.visibility == "PUBLIC",
        Post.deleted_at == None,
    )

    if category != "all":
        query = query.filter(Post.category == category)
    if type:
        query = query.filter(Post.type == type)

    total = query.count()
    posts = query.order_by(Post.published_at.desc()).offset((page - 1) * limit).limit(limit).all()

    return {
        "success": True,
        "data": [format_post(p) for p in posts],
        "meta": {
            "page": page,
            "limit": limit,
            "total": total,
            "total_pages": (total + limit - 1) // limit,
            "has_more": page * limit < total,
        }
    }


@router.get("/{post_id}")
async def get_post(
    post_id: str,
    db: Session = Depends(get_db),
):
    """الحصول على منشور بالتفصيل"""
    post = db.query(Post).filter(Post.id == post_id, Post.deleted_at == None).first()
    if not post:
        raise HTTPException(status_code=404, detail="Post not found")

    # زيادة عدد المشاهدات
    post.view_count += 1
    db.commit()

    return {"success": True, "data": format_post(post)}


@router.post("")
async def create_post(
    post_data: PostCreate,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    """إنشاء منشور جديد"""
    post = Post(
        author_id=current_user.id,
        type=post_data.type,
        category=post_data.category,
        title=post_data.title,
        summary=post_data.summary,
        content=post_data.content,
        image_url=post_data.image_url,
        video_url=post_data.video_url,
        visibility=post_data.visibility,
    )
    db.add(post)
    db.commit()
    db.refresh(post)

    # إضافة الوسوم
    for tag_name in post_data.tags:
        tag = db.query(Tag).filter(Tag.name == tag_name).first()
        if not tag:
            tag = Tag(name=tag_name, slug=tag_name.lower().replace(" ", "-"))
            db.add(tag)
            db.commit()
            db.refresh(tag)
        post.tags.append(tag)

    # زيادة عدد منشورات المستخدم
    current_user.post_count += 1
    db.commit()

    return {"success": True, "data": format_post(post, current_user.id)}


@router.post("/{post_id}/like")
async def toggle_like(
    post_id: str,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    """إعجاب / إلغاء إعجاب"""
    existing = db.query(Like).filter(
        Like.post_id == post_id,
        Like.user_id == current_user.id,
    ).first()

    if existing:
        db.delete(existing)
        post = db.query(Post).filter(Post.id == post_id).first()
        if post:
            post.like_count -= 1
        db.commit()
        return {"success": True, "data": {"liked": False}}
    else:
        like = Like(post_id=post_id, user_id=current_user.id)
        db.add(like)
        post = db.query(Post).filter(Post.id == post_id).first()
        if post:
            post.like_count += 1
        db.commit()
        return {"success": True, "data": {"liked": True}}


@router.post("/{post_id}/save")
async def toggle_save(
    post_id: str,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    """حفظ / إلغاء حفظ"""
    existing = db.query(Save).filter(
        Save.post_id == post_id,
        Save.user_id == current_user.id,
    ).first()

    if existing:
        db.delete(existing)
        db.commit()
        return {"success": True, "data": {"saved": False}}
    else:
        save = Save(post_id=post_id, user_id=current_user.id)
        db.add(save)
        db.commit()
        return {"success": True, "data": {"saved": True}}


@router.get("/{post_id}/comments")
async def get_comments(
    post_id: str,
    page: int = Query(1, ge=1),
    limit: int = Query(20, ge=1, le=100),
    db: Session = Depends(get_db),
):
    """الحصول على التعليقات"""
    query = db.query(Comment).filter(
        Comment.post_id == post_id,
        Comment.parent_id == None,
        Comment.deleted_at == None,
    )
    total = query.count()
    comments = query.order_by(Comment.created_at.desc()).offset((page - 1) * limit).limit(limit).all()

    return {
        "success": True,
        "data": [{
            "id": c.id,
            "content": c.content,
            "author": {
                "id": c.author.id,
                "first_name": c.author.first_name,
                "last_name": c.author.last_name,
                "full_name": f"{c.author.first_name} {c.author.last_name}",
                "avatar_url": c.author.avatar_url,
                "verified": c.author.verified,
            },
            "like_count": c.like_count,
            "created_at": c.created_at.isoformat(),
            "time_ago": get_time_ago(c.created_at),
        } for c in comments],
        "meta": {"page": page, "limit": limit, "total": total}
    }


@router.post("/{post_id}/comments")
async def add_comment(
    post_id: str,
    comment_data: CommentCreate,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    """إضافة تعليق"""
    comment = Comment(
        post_id=post_id,
        author_id=current_user.id,
        content=comment_data.content,
        parent_id=comment_data.parent_id,
    )
    db.add(comment)

    # زيادة عدد التعليقات
    post = db.query(Post).filter(Post.id == post_id).first()
    if post:
        post.comment_count += 1

    db.commit()
    db.refresh(comment)

    return {
        "success": True,
        "data": {
            "id": comment.id,
            "content": comment.content,
            "author": {
                "id": current_user.id,
                "first_name": current_user.first_name,
                "last_name": current_user.last_name,
                "full_name": f"{current_user.first_name} {current_user.last_name}",
                "avatar_url": current_user.avatar_url,
                "verified": current_user.verified,
            },
            "like_count": comment.like_count,
            "created_at": comment.created_at.isoformat(),
        }
    }
