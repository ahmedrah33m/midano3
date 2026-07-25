"""Users API"""
from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.orm import Session
from app.core.database import get_db
from app.models.models import User, Follow, Skill
from app.schemas.schemas import UserResponse, SuccessResponse
from app.api.v1.auth import get_current_user
from app.api.v1.posts import get_time_ago

router = APIRouter()


def format_user(user: User, is_following: bool = False) -> dict:
    return {
        "id": user.id,
        "email": user.email,
        "first_name": user.first_name,
        "last_name": user.last_name,
        "full_name": f"{user.first_name} {user.last_name}",
        "avatar_url": user.avatar_url,
        "cover_url": user.cover_url,
        "bio": user.bio,
        "title": user.title,
        "company": user.company,
        "location": user.location,
        "city": user.city,
        "website": user.website,
        "role": user.role,
        "status": user.status,
        "verified": user.verified,
        "language": user.language,
        "theme": user.theme,
        "follower_count": user.follower_count,
        "following_count": user.following_count,
        "post_count": user.post_count,
        "profile_view_count": user.profile_view_count,
        "wallet_balance": user.wallet_balance,
        "created_at": user.created_at.isoformat(),
        "is_following": is_following,
    }


@router.get("/me")
async def get_profile(
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    """الحصول على الملف الشخصي"""
    skills = db.query(Skill).filter(Skill.user_id == current_user.id).all()
    user_data = format_user(current_user)
    user_data["skills"] = [s.name for s in skills]
    return {"success": True, "data": user_data}


@router.get("/{user_id}")
async def get_user(
    user_id: str,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    """الحصول على مستخدم بالـ ID"""
    user = db.query(User).filter(User.id == user_id, User.deleted_at == None).first()
    if not user:
        raise HTTPException(status_code=404, detail="User not found")

    # زيادة عدد المشاهدات
    user.profile_view_count += 1
    db.commit()

    # التحقق من المتابعة
    is_following = db.query(Follow).filter(
        Follow.follower_id == current_user.id,
        Follow.following_id == user_id,
    ).first() is not None

    skills = db.query(Skill).filter(Skill.user_id == user.id).all()
    user_data = format_user(user, is_following)
    user_data["skills"] = [s.name for s in skills]

    return {"success": True, "data": user_data}


@router.post("/{user_id}/follow")
async def toggle_follow(
    user_id: str,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    """متابعة / إلغاء متابعة"""
    if current_user.id == user_id:
        raise HTTPException(status_code=400, detail="Cannot follow yourself")

    existing = db.query(Follow).filter(
        Follow.follower_id == current_user.id,
        Follow.following_id == user_id,
    ).first()

    if existing:
        db.delete(existing)
        current_user.following_count -= 1
        target = db.query(User).filter(User.id == user_id).first()
        if target:
            target.follower_count -= 1
        db.commit()
        return {"success": True, "data": {"following": False}}
    else:
        follow = Follow(follower_id=current_user.id, following_id=user_id)
        db.add(follow)
        current_user.following_count += 1
        target = db.query(User).filter(User.id == user_id).first()
        if target:
            target.follower_count += 1
        db.commit()
        return {"success": True, "data": {"following": True}}
