"""
Seed Database - populate with initial data
تعبئة قاعدة البيانات ببيانات تجريبية
"""
import sys
import os
sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

from app.core.database import SessionLocal, engine, Base
from app.models.models import *
from app.core.security import get_password_hash

def seed():
    print("🌱 Seeding database...")

    # Create tables
    Base.metadata.create_all(bind=engine)

    db = SessionLocal()

    # Clear existing
    db.query(Transaction).delete()
    db.query(Wallet).delete()
    db.query(Notification).delete()
    db.query(Application).delete()
    db.query(Job).delete()
    db.query(Like).delete()
    db.query(Save).delete()
    db.query(Comment).delete()
    db.query(Tag).delete()
    db.query(Post).delete()
    db.query(Follow).delete()
    db.query(Skill).delete()
    db.query(EconomicEvent).delete()
    db.query(Commodity).delete()
    db.query(Currency).delete()
    db.query(User).delete()
    db.commit()

    # ============ Users ============
    password = get_password_hash("password123")

    users_data = [
        {
            "email": "ahmed@midan.iq", "password_hash": password,
            "first_name": "Ahmed", "last_name": "Al-Kadhimi",
            "avatar_url": "https://i.pravatar.cc/150?img=12",
            "title": "Senior Economic Analyst", "company": "Central Bank of Iraq",
            "location": "Baghdad, Iraq",
            "bio": "Senior Economic Analyst specializing in monetary policy and FX markets. 15 years of experience.",
            "verified": True, "follower_count": 12400, "following_count": 856, "post_count": 142,
            "wallet_balance": 3420.50, "role": "EXPERT",
        },
        {
            "email": "sara@midan.iq", "password_hash": password,
            "first_name": "Sara", "last_name": "Al-Obaidi",
            "avatar_url": "https://i.pravatar.cc/150?img=45",
            "title": "Investment Director", "company": "Baghdad Holding Group",
            "location": "Baghdad, Iraq",
            "bio": "Investment Director with expertise in portfolio management.",
            "verified": True, "follower_count": 8900, "following_count": 432, "post_count": 89,
        },
        {
            "email": "mohammed@midan.iq", "password_hash": password,
            "first_name": "Mohammed", "last_name": "Al-Jubouri",
            "avatar_url": "https://i.pravatar.cc/150?img=33",
            "title": "Oil & Gas Consultant", "company": "Basra Energy Co.",
            "location": "Basra, Iraq",
            "bio": "Oil & Gas industry consultant with 12+ years experience.",
            "verified": True, "follower_count": 15200, "following_count": 1200, "post_count": 234,
        },
        {
            "email": "noor@midan.iq", "password_hash": password,
            "first_name": "Noor", "last_name": "Al-Saadi",
            "avatar_url": "https://i.pravatar.cc/150?img=47",
            "title": "Fintech Founder & CEO", "company": "Zain Cash Iraq",
            "location": "Baghdad, Iraq",
            "bio": "Fintech entrepreneur building the future of digital payments.",
            "verified": True, "follower_count": 22100, "following_count": 678, "post_count": 178,
        },
        {
            "email": "admin@midan.iq", "password_hash": password,
            "first_name": "Admin", "last_name": "Midan",
            "title": "System Administrator", "role": "ADMIN",
        },
    ]

    users = []
    for data in users_data:
        user = User(**data)
        db.add(user)
        db.commit()
        db.refresh(user)
        users.append(user)

    # Add skills
    skills_data = [
        (users[0], ["Monetary Policy", "FX Analysis", "Risk Management", "CFA"]),
        (users[1], ["Portfolio Management", "Due Diligence", "MBA"]),
        (users[2], ["Petroleum Engineering", "HSE", "Reservoir Management"]),
    ]
    for user, skills in skills_data:
        for skill_name in skills:
            db.add(Skill(user_id=user.id, name=skill_name))
    db.commit()

    # ============ Posts ============
    posts_data = [
        {"author_id": users[0].id, "type": "NEWS", "category": "Economy",
         "title": "Iraqi Dinar stabilizes against USD as central bank interventions continue",
         "summary": "The Central Bank of Iraq announced new measures to stabilize the currency exchange rate.",
         "image_url": "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=800",
         "is_featured": True, "like_count": 1200, "comment_count": 234, "view_count": 24500},
        {"author_id": users[2].id, "type": "NEWS", "category": "Oil & Energy",
         "title": "Basra oil exports hit record high in Q3 2026",
         "summary": "Iraq's southern oil terminals exported a record 3.4 million barrels per day.",
         "image_url": "https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=800",
         "is_breaking": True, "like_count": 890, "comment_count": 156, "view_count": 18200},
        {"author_id": users[3].id, "type": "ARTICLE", "category": "Markets",
         "title": "Iraq Stock Exchange (ISX) index climbs 2.8% on banking sector rally",
         "summary": "Banking stocks led gains on the ISX as investor confidence grows.",
         "image_url": "https://images.unsplash.com/photo-1590283603385-17ffb3a7f29f?w=800",
         "like_count": 567, "comment_count": 89, "view_count": 12800},
        {"author_id": users[1].id, "type": "ARTICLE", "category": "Investment",
         "title": "Top 5 Investment Opportunities in Iraq for 2026",
         "summary": "From solar energy to tech startups, here are the most promising sectors.",
         "image_url": "https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?w=800",
         "like_count": 890, "comment_count": 134, "view_count": 15600},
    ]

    posts = []
    for data in posts_data:
        post = Post(**data)
        db.add(post)
        db.commit()
        db.refresh(post)
        posts.append(post)

    # ============ Jobs ============
    jobs_data = [
        {"post_id": posts[0].id, "title": "Senior Financial Analyst",
         "description": "Seeking a Senior Financial Analyst for Trade Bank of Iraq.",
         "requirements": ["CFA preferred", "5+ years experience"], "skills": ["Financial Modeling", "Excel", "CFA"],
         "salary_min": 3500, "salary_max": 5000, "location": "Baghdad", "type": "FULL_TIME",
         "experience_years": 5, "applicant_count": 47},
        {"post_id": posts[1].id, "title": "Investment Manager",
         "description": "Lead investment initiatives at Baghdad Holding Group.",
         "requirements": ["MBA preferred", "7+ years experience"], "skills": ["Portfolio Management", "MBA"],
         "salary_min": 5000, "salary_max": 7500, "location": "Baghdad", "type": "FULL_TIME",
         "experience_years": 7, "applicant_count": 23},
        {"post_id": posts[2].id, "title": "Oil & Gas Engineer",
         "description": "Join Basra Energy Co. as a Petroleum Engineer.",
         "requirements": ["Engineering degree", "4+ years experience"], "skills": ["Petroleum Engineering", "HSE"],
         "salary_min": 4000, "salary_max": 6000, "location": "Basra", "type": "FULL_TIME",
         "experience_years": 4, "applicant_count": 89},
    ]
    for data in jobs_data:
        db.add(Job(**data))
    db.commit()

    # ============ Currencies ============
    currencies_data = [
        {"pair": "USD/IQD", "base": "USD", "quote": "IQD", "rate": 1310, "change_24h": 0.15},
        {"pair": "EUR/IQD", "base": "EUR", "quote": "IQD", "rate": 1425, "change_24h": -0.32},
        {"pair": "GBP/IQD", "base": "GBP", "quote": "IQD", "rate": 1665, "change_24h": 0.08},
        {"pair": "TRY/IQD", "base": "TRY", "quote": "IQD", "rate": 38.5, "change_24h": -1.20},
        {"pair": "AED/IQD", "base": "AED", "quote": "IQD", "rate": 357, "change_24h": 0.05},
    ]
    for data in currencies_data:
        db.add(Currency(**data))
    db.commit()

    # ============ Commodities ============
    commodities_data = [
        {"name": "Brent Crude", "type": "OIL", "price": 84.50, "unit": "barrel", "change_24h": 1.8},
        {"name": "WTI Crude", "type": "OIL", "price": 80.25, "unit": "barrel", "change_24h": 1.5},
        {"name": "Gold (oz)", "type": "GOLD", "price": 2415, "unit": "oz", "change_24h": 0.6},
        {"name": "Silver (oz)", "type": "SILVER", "price": 28.45, "unit": "oz", "change_24h": -0.3},
        {"name": "Natural Gas", "type": "GAS", "price": 2.85, "unit": "MMBtu", "change_24h": 2.1},
    ]
    for data in commodities_data:
        db.add(Commodity(**data))
    db.commit()

    # ============ Economic Events ============
    from datetime import datetime, timedelta
    events_data = [
        {"title": "CBI Interest Rate Decision", "impact": "HIGH", "event_date": datetime.utcnow() + timedelta(days=1)},
        {"title": "Oil Production Report OPEC", "impact": "HIGH", "event_date": datetime.utcnow() + timedelta(days=2)},
        {"title": "Trade Balance Q2 2026", "impact": "MEDIUM", "event_date": datetime.utcnow() + timedelta(days=3)},
        {"title": "GDP Growth Rate Release", "impact": "HIGH", "event_date": datetime.utcnow() + timedelta(days=5)},
    ]
    for data in events_data:
        db.add(EconomicEvent(**data))
    db.commit()

    # ============ Notifications ============
    notifs_data = [
        {"user_id": users[0].id, "type": "JOB_MATCH", "title": "New job match", "body": "Senior Financial Analyst matches your profile", "is_read": False},
        {"user_id": users[0].id, "type": "COMMENT", "title": "New comment", "body": "Sara commented on your post", "is_read": False},
        {"user_id": users[0].id, "type": "LIKE", "title": "100+ likes", "body": "Your post is trending", "is_read": False},
        {"user_id": users[0].id, "type": "FOLLOW", "title": "New follower", "body": "Ali started following you", "is_read": True},
    ]
    for data in notifs_data:
        db.add(Notification(**data))
    db.commit()

    # ============ Wallets ============
    for user in users[:4]:
        db.add(Wallet(user_id=user.id, balance=user.wallet_balance))
    db.commit()

    print(f"✅ Seeded successfully:")
    print(f"   - {len(users)} users")
    print(f"   - {len(posts)} posts")
    print(f"   - {len(jobs_data)} jobs")
    print(f"   - {len(currencies_data)} currencies")
    print(f"   - {len(commodities_data)} commodities")
    print(f"   - {len(events_data)} economic events")
    print(f"\n🔑 Demo login: ahmed@midan.iq / password123")

    db.close()


if __name__ == "__main__":
    seed()
