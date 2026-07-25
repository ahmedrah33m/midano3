"""Economic Data API"""
import random
from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from app.core.database import get_db
from app.models.models import Currency, Commodity, EconomicEvent

router = APIRouter()


@router.get("/dashboard")
async def get_dashboard(db: Session = Depends(get_db)):
    """لوحة الاقتصاد"""
    currencies = db.query(Currency).order_by(Currency.pair).all()
    commodities = db.query(Commodity).order_by(Commodity.name).all()

    def sparkline(base, vol=0.02):
        return [base * (1 + (random.random() - 0.5) * vol * 2) for _ in range(7)]

    return {
        "success": True,
        "data": {
            "indices": [
                {"name": "ISX Index", "value": 612.45, "change": "+2.8%", "positive": True},
                {"name": "Inflation Rate", "value": "4.2%", "change": "-0.3%", "positive": True},
                {"name": "GDP Growth", "value": "3.8%", "change": "+0.5%", "positive": True},
                {"name": "Forex Reserves", "value": "$87B", "change": "+1.2%", "positive": True},
            ],
            "currencies": [{
                "pair": c.pair,
                "base": c.base,
                "quote": c.quote,
                "value": c.rate,
                "change_24h": c.change_24h,
                "positive": c.change_24h >= 0,
                "change_percent": f"{'+' if c.change_24h >= 0 else ''}{c.change_24h:.2f}%",
                "sparkline": sparkline(c.rate),
            } for c in currencies],
            "commodities": [{
                "name": c.name,
                "type": c.type,
                "price": c.price,
                "unit": c.unit,
                "change_24h": c.change_24h,
                "positive": c.change_24h >= 0,
                "change_percent": f"{'+' if c.change_24h >= 0 else ''}{c.change_24h:.2f}%",
                "sparkline": sparkline(c.price),
            } for c in commodities],
        }
    }


@router.get("/currencies")
async def get_currencies(db: Session = Depends(get_db)):
    """أسعار العملات"""
    currencies = db.query(Currency).order_by(Currency.pair).all()
    return {"success": True, "data": [{"pair": c.pair, "rate": c.rate, "change_24h": c.change_24h} for c in currencies]}


@router.get("/commodities")
async def get_commodities(db: Session = Depends(get_db)):
    """أسعار السلع"""
    commodities = db.query(Commodity).order_by(Commodity.name).all()
    return {"success": True, "data": [{"name": c.name, "price": c.price, "change_24h": c.change_24h} for c in commodities]}


@router.get("/calendar")
async def get_calendar(db: Session = Depends(get_db)):
    """التقويم الاقتصادي"""
    from datetime import datetime
    events = db.query(EconomicEvent).filter(
        EconomicEvent.event_date >= datetime.utcnow()
    ).order_by(EconomicEvent.event_date.asc()).limit(20).all()
    return {"success": True, "data": [{"title": e.title, "impact": e.impact, "event_date": e.event_date.isoformat()} for e in events]}
