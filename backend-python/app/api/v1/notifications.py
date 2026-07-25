"""Notifications API"""
from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from app.core.database import get_db
from app.models.models import User, Notification
from app.api.v1.auth import get_current_user
from app.api.v1.posts import get_time_ago

router = APIRouter()


@router.get("")
async def get_notifications(
    unread: bool = False,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    """الحصول على الإشعارات"""
    query = db.query(Notification).filter(Notification.user_id == current_user.id)
    if unread:
        query = query.filter(Notification.is_read == False)

    notifications = query.order_by(Notification.created_at.desc()).limit(50).all()
    unread_count = db.query(Notification).filter(
        Notification.user_id == current_user.id,
        Notification.is_read == False,
    ).count()

    return {
        "success": True,
        "data": [{
            "id": n.id,
            "type": n.type,
            "title": n.title,
            "body": n.body,
            "is_read": n.is_read,
            "created_at": n.created_at.isoformat(),
            "time_ago": get_time_ago(n.created_at),
        } for n in notifications],
        "meta": {"unread_count": unread_count}
    }


@router.patch("")
async def mark_all_read(
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    """تعليم الكل كمقروء"""
    db.query(Notification).filter(
        Notification.user_id == current_user.id,
        Notification.is_read == False,
    ).update({"is_read": True})
    db.commit()
    return {"success": True, "message": "All notifications marked as read"}
