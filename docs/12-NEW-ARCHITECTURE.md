# 🏗️ Midan — New Architecture Blueprint

> **Single Source of Truth** — منصة موحدة: موقع + تطبيق موبايل + API واحد + قاعدة بيانات واحدة

---

## 📊 الهيكلية الجديدة (الموصى بها)

```
                   المستخدم (User)

          ┌────────────┼─────────────┐
          │            │             │
      Website      Android App    iPhone App
     (Next.js)     (Flutter)      (Flutter)
          │            │             │
          └────────────┼─────────────┘
                       │
                       │ HTTPS
                       │
                 ┌─────▼─────┐
                 │   Nginx   │  (Reverse Proxy + SSL)
                 │  (Port 80/443)  │
                 └─────┬─────┘
                       │
          ┌────────────┼────────────┐
          │            │            │
    ┌─────▼─────┐ ┌───▼────┐ ┌────▼─────┐
    │  Next.js  │ │ FastAPI │ │  Static  │
    │  Website  │ │ Backend │ │  Files   │
    │  (Port 3000) │ (Port 8000) │ (Uploads)│
    └─────┬─────┘ └───┬────┘ └────┬─────┘
          │            │            │
          │            │            │
          └────────────┼────────────┘
                       │
                ┌──────▼──────┐
                │ PostgreSQL  │
                │  Database   │
                │  (Port 5432)│
                └─────────────┘
```

---

## 🎯 المبادئ الأساسية

### 1️⃣ **قاعدة بيانات واحدة فقط**
```
PostgreSQL (قاعدة بيانات واحدة)
├── users (مستخدمون)
├── posts (منشورات)
├── news (أخبار)
├── jobs (وظائف)
├── companies (شركات)
├── experts (خبراء)
├── events (فعاليات)
├── courses (دورات)
├── comments (تعليقات)
├── likes (إعجابات)
├── notifications (إشعارات)
├── messages (رسائل)
├── wallet (محفظة)
└── payments (مدفوعات)
```

❌ **لا يوجد**: Website DB, Android DB, iPhone DB
✅ **يوجد**: PostgreSQL واحدة فقط

### 2️⃣ **API واحد فقط**
- **FastAPI (Python)** هو الوسيط الوحيد بين قاعدة البيانات والمنصات
- الموقع، Android، iPhone — جميعها تستدعي نفس الـ API
- لا يوجد اتصال مباشر بين أي منصة وقاعدة البيانات

### 3️⃣ **مزامنة فورية**
عند نشر منشور من أي منصة:
```
المنصة (موقع/تطبيق)
    ↓
FastAPI Backend
    ↓
PostgreSQL Database
    ↓
✅ الموقع يعرض المنشور الجديد
✅ Android يعرض المنشور الجديد
✅ iPhone يعرض المنشور الجديد
```

### 4️⃣ **نفس المستخدم في كل المنصات**
- حساب واحد يعمل في الموقع + Android + iPhone
- تسجيل الدخول بـ JWT token صالح لجميع المنصات
- نفس الصلاحيات في كل مكان

### 5️⃣ **تخزين مركزي للملفات**
```
الصور والفيديو والملفات
    ↓
تُرفع إلى السيرفر (Object Storage)
    ↓
يُحفظ الرابط فقط في قاعدة البيانات
    ↓
جميع المنصات تطلب الصورة من نفس الرابط
```

---

## 🔄 مقارنة الهيكلية القديمة vs الجديدة

| المعيار | الهيكلية القديمة | الهيكلية الجديدة |
|---------|-----------------|-----------------|
| **Backend** | Next.js API Routes (TypeScript) | FastAPI (Python) |
| **Database** | SQLite | PostgreSQL |
| **الموقع** | Next.js (frontend + API) | Next.js (frontend فقط) |
| **API** | جزء من Next.js | منفصل (FastAPI) |
| **المزامنة** | محدودة | فورية وكاملة |
| **الأداء** | متوسط | عالي (Python أسرع للـ API) |
| **التوسع** | صعب | سهل (microservices-ready) |
| **قاعدة البيانات** | واحدة لكل بيئة | واحدة مشتركة |

---

## 📁 هيكل المشروع الجديد

```
midan-project/
│
├── website/                    # الموقع (Next.js - Frontend فقط)
│   ├── src/
│   │   ├── app/               # الصفحات
│   │   ├── components/        # المكونات
│   │   └── lib/
│   │       └── api-client.ts  # يتصل بـ FastAPI
│   ├── package.json
│   └── next.config.ts
│
├── backend-python/             # الـ API (FastAPI)
│   ├── app/
│   │   ├── main.py            # نقطة الدخول
│   │   ├── api/
│   │   │   └── v1/
│   │   │       ├── auth.py
│   │   │       ├── users.py
│   │   │       ├── posts.py
│   │   │       ├── jobs.py
│   │   │       ├── economic.py
│   │   │       └── ...
│   │   ├── core/
│   │   │   ├── config.py      # إعدادات
│   │   │   ├── database.py    # اتصال PostgreSQL
│   │   │   └── security.py    # JWT + تشفير
│   │   ├── models/            # نماذج SQLAlchemy
│   │   ├── schemas/           # Pydantic schemas
│   │   └── services/          # منطق الأعمال
│   ├── requirements.txt
│   └── alembic/               # migrations
│
├── flutter/                    # تطبيق الموبايل (Flutter)
│   ├── lib/
│   │   ├── core/
│   │   │   └── services/
│   │   │       └── api_client.dart  # يتصل بـ FastAPI
│   │   └── features/
│   └── pubspec.yaml
│
├── deployment/                 # ملفات النشر
│   ├── docker-compose.yml     # تشغيل كل شيء
│   ├── nginx/
│   │   └── midan.conf         # إعدادات Nginx
│   ├── systemd/               # خدمات Linux
│   └── .env.example
│
└── docs/                       # التوثيق
```

---

## 🐍 لماذا FastAPI (Python)؟

| الميزة | الفائدة |
|--------|---------|
| **الأداء** | أسرع من Node.js و Django (Asynchronous) |
| **التوثيق التلقائي** | Swagger UI / ReDoc مجاني |
| **Type Safety** | Pydantic للتحقق من البيانات |
| **السرعة في التطوير** | كود أقل، إنتاجية أعلى |
| **دعم WebSocket** | مدمج للرسائل الفورية |
| **الجاهزية للإنتاج** | يستخدم في Uber, Netflix, Microsoft |
| **دعم ML/AI** | سهولة دمج الذكاء الاصطناعي مستقبلاً |

---

## 🗄️ لماذا PostgreSQL؟

| الميزة | الفائدة |
|--------|---------|
| **قابلية التوسع** | يتعامل مع ملايين السجلات |
| **ACID Compliance** | موثوقية عالية للمعاملات |
| **JSON Support** | تخزين البيانات شبه المنظمة |
| **Full-text Search** | بحث متقدم في الأخبار والمقالات |
| **Replication** | نسخ احتياطي تلقائي |
| **مجاني ومفتوح المصدر** | لا تكاليف ترخيص |

---

## 🔌 تدفق البيانات (أمثلة)

### مثال 1: نشر خبر من لوحة الإدارة (الموقع)

```
1. المدير يفتح الموقع → يضغط "نشر خبر"
2. Next.js يرسل POST /api/v1/news إلى FastAPI
3. FastAPI:
   ├── يتحقق من JWT token
   ├── يتحقق من الصلاحيات (admin)
   ├── يحفظ الخبر في PostgreSQL
   ├── يرفع الصورة إلى /uploads/news/
   └── يرجع response بنجاح
4. FastAPI يرسل إشعار للمشتركين (WebSocket)
5. النتيجة:
   ├── الموقع يعرض الخبر الجديد ✅
   ├── Android يعرض الخبر الجديد ✅
   └── iPhone يعرض الخبر الجديد ✅
```

### مثال 2: مستخدم ينشر منشوراً من Android

```
1. المستخدم يكتب منشوراً في Android
2. Flutter يرسل POST /api/v1/posts إلى FastAPI
3. FastAPI:
   ├── يتحقق من JWT token
   ├── يحفظ المنشور في PostgreSQL
   └── يرجع response بالمنشور
4. النتيجة:
   ├── Android يعرض المنشور ✅
   ├── الموقع يعرض المنشور ✅
   └── iPhone يعرض المنشور ✅
```

### مثال 3: تعديل راتب وظيفة

```
1. المدير يعدل الراتب من 500$ إلى 700$ في الموقع
2. Next.js يرسل PATCH /api/v1/jobs/55 إلى FastAPI
3. FastAPI:
   ├── يتحقق من الصلاحيات
   ├── يحدّف السجل في PostgreSQL (UPDATE jobs SET salary = 700 WHERE id = 55)
   └── يرجع response بالوظيفة المحدّثة
4. النتيجة:
   ├── الموقع يعرض الراتب الجديد ✅
   ├── Android يعرض الراتب الجديد ✅
   └── iPhone يعرض الراتب الجديد ✅
```

### مثال 4: حذف منشور

```
1. المستخدم يحذف منشوراً من iPhone
2. Flutter يرسل DELETE /api/v1/posts/123 إلى FastAPI
3. FastAPI:
   ├── يتحقق من الملكية
   ├── يحذف السجل من PostgreSQL
   └── يرجع 204 No Content
4. النتيجة:
   ├── الموقع: المنشور يختفي ✅
   ├── Android: المنشور يختفي ✅
   └── iPhone: المنشور يختفي ✅
```

### مثال 5: تسجيل الدخول الموحد

```
1. أحمد ينشئ حساباً من Android:
   POST /api/v1/auth/register
   ├── email: ahmed@midan.iq
   └── password: ********
2. FastAPI يحفظ في PostgreSQL (users table)
3. أحمد يفتح الموقع → يسجل الدخول بنفس البريد وكلمة المرور
4. FastAPI يتحقق → يرجع JWT token
5. أحمد يستخدم نفس الحساب في:
   ├── الموقع ✅
   ├── Android ✅
   └── iPhone ✅
```

---

## 🔐 الأمان

### JWT Authentication
```
تسجيل الدخول
    ↓
FastAPI ينشئ JWT token
    ├── Access Token (15 دقيقة)
    └── Refresh Token (7 أيام)
    ↓
يُرجع للعميل (الموقع/التطبيق)
    ↓
يُحفظ:
    ├── الموقع: httpOnly cookie
    └── التطبيق: flutter_secure_storage
    ↓
كل طلب يحمل: Authorization: Bearer <token>
```

### CORS Configuration
```python
# FastAPI يسمح بالاتصال من:
ALLOWED_ORIGINS = [
    "https://midan.iq",           # الموقع
    "https://www.midan.iq",
    "http://localhost:3000",      # تطوير الموقع
    # لا نحتاج لإضافة التطبيق لأنه يستخدم HTTPS مباشرة
]
```

---

## 🚀 النشر على Ubuntu Server

### المتطلبات
- Ubuntu 24.04 LTS
- 4GB RAM (الحد الأدنى)
- 40GB SSD
- Domain name (midan.iq)

### الخطوات (ملخص)
1. تثبيت Docker + Docker Compose
2. استنساخ المشروع من GitHub
3. إنشاء ملف `.env` بالإعدادات
4. تشغيل `docker-compose up -d`
5. إعداد Nginx كـ Reverse Proxy
6. تثبيت شهادة SSL (Let's Encrypt)

التفاصيل الكاملة في ملف `deployment/DEPLOYMENT.md`

---

## 📦 Docker Compose (نظرة عامة)

```yaml
# docker-compose.yml
services:
  # قاعدة البيانات
  postgres:
    image: postgres:16
    volumes:
      - postgres_data:/var/lib/postgresql/data
    environment:
      POSTGRES_DB: midan
      POSTGRES_USER: midan_user
      POSTGRES_PASSWORD: ${DB_PASSWORD}

  # الـ Backend API
  backend:
    build: ./backend-python
    ports:
      - "8000:8000"
    depends_on:
      - postgres
    environment:
      DATABASE_URL: postgresql://midan_user:${DB_PASSWORD}@postgres:5432/midan

  # الموقع
  website:
    build: ./website
    ports:
      - "3000:3000"
    depends_on:
      - backend
    environment:
      NEXT_PUBLIC_API_URL: http://backend:8000

  # Nginx (Reverse Proxy)
  nginx:
    image: nginx:alpine
    ports:
      - "80:80"
      - "443:443"
    volumes:
      - ./nginx:/etc/nginx/conf.d
      - ./uploads:/var/www/uploads
    depends_on:
      - backend
      - website

volumes:
  postgres_data:
  uploads:
```

---

## ✅ مزايا الهيكلية الجديدة

| الميزة | الفائدة |
|--------|---------|
| ✅ **قاعدة بيانات واحدة** | لا تكرار، لا مزامنة |
| ✅ **API واحد** | صيانة أسهل، أخطاء أقل |
| ✅ **مزامنة فورية** | أي تغيير يظهر في كل المنصات |
| ✅ **حساب موحد** | نفس المستخدم في كل مكان |
| ✅ **أداء عالي** | FastAPI + PostgreSQL |
| ✅ **توسع سهل** | يمكن إضافة منصات جديدة بسهولة |
| ✅ **أمان قوي** | JWT + HTTPS + CORS |
| ✅ **نشر مبسط** | Docker Compose |
| ✅ **نسخ احتياطي** | PostgreSQL replication |

---

## 📋 خطة التنفيذ

| المرحلة | المدة | الحالة |
|---------|------|--------|
| 1. إنشاء FastAPI Backend | 3-5 أيام | 📋 جاهز للبدء |
| 2. إنشاء PostgreSQL Schema | 1-2 يوم | 📋 جاهز للبدء |
| 3. تحديث Flutter App | 2-3 أيام | 📋 جاهز للبدء |
| 4. تحديث Next.js Website | 2-3 أيام | 📋 جاهز للبدء |
| 5. إعداد Docker | 1 يوم | 📋 جاهز للبدء |
| 6. النشر على Ubuntu | 1-2 يوم | 📋 جاهز للبدء |
| 7. الاختبار النهائي | 2-3 أيام | 📋 جاهز للبدء |

**الإجمالي: 12-19 يوم عمل**

---

*هذه الهيكلية تتبع أفضل الممارسات العالمية للمنصات متعددة المنصات مثل Twitter, Instagram, LinkedIn*
