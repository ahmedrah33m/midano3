# Midan Backend API (FastAPI + Python)

> الـ API الموحد لمنصة ميدان — يخدم الموقع والتطبيق معاً

## 🚀 التشغيل السريع

### الطريقة 1: Docker (موصى به)

```bash
# من مجلد deployment
cd deployment
docker compose up -d backend
```

### الطريقة 2: تشغيل مباشر

```bash
# 1. تثبيت PostgreSQL
sudo apt install postgresql postgresql-contrib
sudo -u postgres createuser midan_user --createdb
sudo -u postgres psql -c "ALTER USER midan_user WITH PASSWORD 'midan_password';"
sudo -u postgres createdb midan -O midan_user

# 2. تثبيت Python dependencies
cd backend-python
python -m venv venv
source venv/bin/activate
pip install -r requirements.txt

# 3. إعداد البيئة
cp ../deployment/.env.example .env
# عدّل قيم .env

# 4. تعبئة قاعدة البيانات
python seed.py

# 5. تشغيل الـ API
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

## 📚 التوثيق التلقائي

بعد التشغيل، افتح:

- **Swagger UI**: http://localhost:8000/docs
- **ReDoc**: http://localhost:8000/redoc
- **OpenAPI JSON**: http://localhost:8000/api/v1/openapi.json

## 🔌 الـ Endpoints

### Authentication
| Method | Path | الوصف |
|--------|------|--------|
| POST | `/api/v1/auth/register` | تسجيل مستخدم جديد |
| POST | `/api/v1/auth/login` | تسجيل الدخول |
| GET | `/api/v1/auth/me` | بيانات المستخدم الحالي |
| PATCH | `/api/v1/auth/me` | تحديث البيانات |
| POST | `/api/v1/auth/refresh` | تجديد الـ token |
| POST | `/api/v1/auth/logout` | تسجيل الخروج |

### Posts & Feed
| Method | Path | الوصف |
|--------|------|--------|
| GET | `/api/v1/posts/feed` | الـ feed الرئيسي |
| GET | `/api/v1/posts/{id}` | تفاصيل منشور |
| POST | `/api/v1/posts` | إنشاء منشور |
| POST | `/api/v1/posts/{id}/like` | إعجاب/إلغاء |
| POST | `/api/v1/posts/{id}/save` | حفظ/إلغاء |
| GET | `/api/v1/posts/{id}/comments` | التعليقات |
| POST | `/api/v1/posts/{id}/comments` | إضافة تعليق |

### Users
| Method | Path | الوصف |
|--------|------|--------|
| GET | `/api/v1/users/me` | الملف الشخصي |
| GET | `/api/v1/users/{id}` | مستخدم بالـ ID |
| POST | `/api/v1/users/{id}/follow` | متابعة/إلغاء |

### Jobs
| Method | Path | الوصف |
|--------|------|--------|
| GET | `/api/v1/jobs` | قائمة الوظائف |
| GET | `/api/v1/jobs/{id}` | تفاصيل وظيفة |
| POST | `/api/v1/jobs/{id}/applications` | التقديم |

### Economic
| Method | Path | الوصف |
|--------|------|--------|
| GET | `/api/v1/economic/dashboard` | لوحة الاقتصاد |
| GET | `/api/v1/economic/currencies` | العملات |
| GET | `/api/v1/economic/commodities` | السلع |
| GET | `/api/v1/economic/calendar` | التقويم الاقتصادي |

### Notifications & Wallet
| Method | Path | الوصف |
|--------|------|--------|
| GET | `/api/v1/notifications` | الإشعارات |
| PATCH | `/api/v1/notifications` | تعليم كمقروء |
| GET | `/api/v1/wallet` | المحفظة |
| POST | `/api/v1/wallet/deposit` | إيداع |
| POST | `/api/v1/wallet/withdraw` | سحب |

### Upload
| Method | Path | الوصف |
|--------|------|--------|
| POST | `/api/v1/upload/image` | رفع صورة |
| POST | `/api/v1/upload/video` | رفع فيديو |
| POST | `/api/v1/upload/pdf` | رفع PDF |

## 🔐 المصادقة

```bash
# تسجيل الدخول
curl -X POST http://localhost:8000/api/v1/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email": "ahmed@midan.iq", "password": "password123"}'

# استخدام الـ token
curl http://localhost:8000/api/v1/auth/me \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

## 🗄️ قاعدة البيانات

- **النوع**: PostgreSQL 16
- **ORM**: SQLAlchemy 2.0
- **Migrations**: Alembic (في `migrations/`)

### النماذج (Models)
- User, Follow, Skill
- Post, Tag, Comment, Like, Save
- Job, Application
- Currency, Commodity, EconomicEvent
- Notification
- Wallet, Transaction

## 🧪 الاختبار

```bash
# تشغيل الاختبارات
pytest tests/

# فحص الكود
flake8 app/
mypy app/
```

## 📁 هيكل المشروع

```
backend-python/
├── app/
│   ├── main.py              # نقطة الدخول
│   ├── api/v1/              # مسارات الـ API
│   ├── core/                # الإعدادات والأمان
│   ├── models/              # نماذج قاعدة البيانات
│   ├── schemas/             # Pydantic schemas
│   └── services/            # منطق الأعمال
├── migrations/              # SQL migrations
├── tests/                   # الاختبارات
├── seed.py                  # تعبئة البيانات
├── requirements.txt
└── Dockerfile
```

## 🔧 الإعدادات

عدّل ملف `app/core/config.py` أو استخدم متغيرات البيئة:

```env
DATABASE_URL=postgresql://user:pass@localhost:5432/midan
SECRET_KEY=your-secret-key
DEBUG=true
```

---

© 2026 Midan Platform
