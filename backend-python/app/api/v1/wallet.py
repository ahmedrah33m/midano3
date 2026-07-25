"""Wallet API"""
from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from app.core.database import get_db
from app.models.models import User, Wallet, Transaction
from app.api.v1.auth import get_current_user
from app.api.v1.posts import get_time_ago

router = APIRouter()


@router.get("")
async def get_wallet(
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    """الحصول على المحفظة"""
    wallet = db.query(Wallet).filter(Wallet.user_id == current_user.id).first()
    if not wallet:
        wallet = Wallet(user_id=current_user.id, balance=0)
        db.add(wallet)
        db.commit()
        db.refresh(wallet)

    transactions = db.query(Transaction).filter(
        Transaction.user_id == current_user.id
    ).order_by(Transaction.created_at.desc()).limit(20).all()

    return {
        "success": True,
        "data": {
            "balance": wallet.balance,
            "pending_balance": wallet.pending_balance,
            "transactions": [{
                "id": t.id,
                "type": t.type,
                "amount": t.amount,
                "status": t.status,
                "description": t.description,
                "created_at": t.created_at.isoformat(),
                "time_ago": get_time_ago(t.created_at),
            } for t in transactions],
        }
    }


@router.post("/deposit")
async def deposit(
    amount: float,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    """إيداع"""
    wallet = db.query(Wallet).filter(Wallet.user_id == current_user.id).first()
    if not wallet:
        wallet = Wallet(user_id=current_user.id, balance=0)
        db.add(wallet)
        db.commit()
        db.refresh(wallet)

    transaction = Transaction(
        wallet_id=wallet.id,
        user_id=current_user.id,
        type="DEPOSIT",
        amount=amount,
        status="COMPLETED",
        description=f"Deposit of ${amount}",
    )
    db.add(transaction)
    wallet.balance += amount
    wallet.total_deposited += amount
    db.commit()

    return {"success": True, "data": {"balance": wallet.balance}}


@router.post("/withdraw")
async def withdraw(
    amount: float,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    """سحب"""
    wallet = db.query(Wallet).filter(Wallet.user_id == current_user.id).first()
    if not wallet or wallet.balance < amount:
        raise HTTPException(status_code=400, detail="Insufficient balance")

    transaction = Transaction(
        wallet_id=wallet.id,
        user_id=current_user.id,
        type="WITHDRAWAL",
        amount=amount,
        status="PENDING",
        description=f"Withdrawal of ${amount}",
    )
    db.add(transaction)
    wallet.balance -= amount
    wallet.total_withdrawn += amount
    db.commit()

    return {"success": True, "data": {"balance": wallet.balance}}


from fastapi import HTTPException
