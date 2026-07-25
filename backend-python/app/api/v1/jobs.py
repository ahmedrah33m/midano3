"""Jobs API"""
from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.orm import Session
from app.core.database import get_db
from app.models.models import User, Job, Post, Application
from app.schemas.schemas import ApplicationCreate
from app.api.v1.auth import get_current_user
from app.api.v1.posts import get_time_ago

router = APIRouter()


def format_job(job: Job) -> dict:
    return {
        "id": job.id,
        "title": job.title,
        "description": job.description,
        "requirements": job.requirements or [],
        "skills": job.skills or [],
        "salary_min": job.salary_min,
        "salary_max": job.salary_max,
        "salary": f"${job.salary_min} - ${job.salary_max}" if job.salary_min and job.salary_max else None,
        "currency": job.currency,
        "location": job.location,
        "is_remote": job.is_remote,
        "type": job.type,
        "experience_years": job.experience_years,
        "status": job.status,
        "applicant_count": job.applicant_count,
        "created_at": job.created_at.isoformat(),
        "time_ago": get_time_ago(job.created_at),
        "company": {
            "id": job.post.author.id if job.post and job.post.author else None,
            "name": job.post.author.company if job.post and job.post.author else None,
            "logo_url": job.post.author.avatar_url if job.post and job.post.author else None,
        } if job.post and job.post.author else None,
    }


@router.get("")
async def get_jobs(
    page: int = Query(1, ge=1),
    limit: int = Query(20, ge=1, le=100),
    type: str = None,
    location: str = None,
    db: Session = Depends(get_db),
):
    """الحصول على الوظائف"""
    query = db.query(Job).filter(Job.status == "OPEN")
    if type:
        query = query.filter(Job.type == type)
    if location:
        query = query.filter(Job.location.contains(location))

    total = query.count()
    jobs = query.order_by(Job.created_at.desc()).offset((page - 1) * limit).limit(limit).all()

    return {
        "success": True,
        "data": [format_job(j) for j in jobs],
        "meta": {"page": page, "limit": limit, "total": total}
    }


@router.get("/{job_id}")
async def get_job(job_id: str, db: Session = Depends(get_db)):
    """تفاصيل وظيفة"""
    job = db.query(Job).filter(Job.id == job_id).first()
    if not job:
        raise HTTPException(status_code=404, detail="Job not found")
    return {"success": True, "data": format_job(job)}


@router.post("/{job_id}/applications")
async def apply_to_job(
    job_id: str,
    application_data: ApplicationCreate,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    """التقديم على وظيفة"""
    existing = db.query(Application).filter(
        Application.job_id == job_id,
        Application.user_id == current_user.id,
    ).first()
    if existing:
        raise HTTPException(status_code=409, detail="Already applied to this job")

    application = Application(
        job_id=job_id,
        user_id=current_user.id,
        cover_letter=application_data.cover_letter,
        resume_url=application_data.resume_url,
        answers=application_data.answers,
    )
    db.add(application)

    job = db.query(Job).filter(Job.id == job_id).first()
    if job:
        job.applicant_count += 1

    db.commit()
    db.refresh(application)

    return {
        "success": True,
        "data": {
            "id": application.id,
            "status": application.status,
            "applied_at": application.applied_at.isoformat(),
        }
    }
