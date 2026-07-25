# 📋 Midan Platform — تحليل الموقع الحالي وخطة الربط مع التطبيق

> تحليل شامل لملفات الموقع المرفوعة (ISGOOG.zip) وخطة الربط الكاملة

---

## 🎯 ملخص الموقع الحالي

### 📊 الإحصائيات الفعلية

| المكون | العدد |
|--------|------|
| **الصفحات (Pages)** | 85 صفحة |
| **مسارات API** | 415 مسار |
| **جداول قاعدة البيانات** | 227 جدول |
| **المكونات (Components)** | 276 مكون |
| **الخدمات (Services)** | 9 خدمات |
| **اللغات المدعومة** | 3 (عربي، إنجليزي، كردي) |

---

## 🏗️ التقنيات المستخدمة في الموقع

| الطبقة | التقنية |
|--------|---------|
| **Frontend** | Next.js 16 (App Router), React 19, TypeScript |
| **Styling** | Tailwind CSS 4, shadcn/ui |
| **State** | Zustand, TanStack Query |
| **Backend** | Next.js API Routes (Route Handlers) |
| **Database** | PostgreSQL + Prisma ORM 6 |
| **Cache** | Redis (ioredis) |
| **Auth** | JWT (jose), bcryptjs, CSRF |
| **AI** | z-ai-web-dev-sdk |
| **i18n** | next-intl (3 لغات) |

---

## 📁 هيكل الموقع الحالي

```
ISGOOG/
├── src/
│   ├── app/
│   │   ├── (main)/               # 70+ صفحة رئيسية
│   │   │   ├── articles/         # المقالات
│   │   │   ├── jobs/             # الوظائف (مرشح/صاحب عمل)
│   │   │   ├── economy/          # الاقتصاد (مؤشرات، تقويم، محول)
│   │   │   ├── academy/          # الأكاديمية (دورات، اختبارات)
│   │   │   ├── experts/          # الخبراء
│   │   │   ├── messages/         # الرسائل
│   │   │   ├── wallet/           # المحفظة
│   │   │   ├── dashboard/        # لوحة التحكم
│   │   │   ├── admin/            # لوحة الإدارة
│   │   │   ├── owner/            # لوحة المالك
│   │   │   └── ... (60+ صفحة أخرى)
│   │   ├── [locale]/             # صفحات متعددة اللغات
│   │   ├── api/                  # 415 مسار API
│   │   ├── login/
│   │   └── register/
│   ├── components/               # 276 مكون
│   ├── lib/                      # مكتبات (auth, redis, cache, ai, ...)
│   ├── services/                 # خدمات منطق الأعمال
│   ├── repositories/
│   ├── hooks/
│   └── types/
├── prisma/schema.prisma          # 227 جدول
├── package.json
├── Dockerfile
├── docker-compose.yml
└── .env.example
```

---

## 🔌 مسارات API (415 مسار) — حسب الفئة

| الفئة | العدد | أمثلة |
|------|------|------|
| `features/` | 86 | ميزات متعددة |
| `admin/` | 33 | إدارة المنصة |
| `auth/` | 21 | مصادقة، 2FA، Google OAuth |
| `owner/` | 17 | لوحة المالك |
| `academy/` | 16 | دورات، اختبارات، شهادات |
| `expert-market/` | 15 | سوق الخبراء |
| `jobs/` | 12 | وظائف، تقديم، مقابلات |
| `ai/` | 10 | مساعد AI، تلخيص، ترجمة |
| `wallet/` | 9 | محفظة، معاملات |
| `security/` | 9 | أمان، CSRF، rate limit |
| `investment-bank/` | 9 | بنك الاستثمار |
| `education/` | 9 | تعليم |
| `finance/` | 8 | تمويل |
| `dictionary/` | 8 | قاموس اقتصادي |
| `cv-builder/` | 8 | بناء السيرة |
| `research/` | 7 | أبحاث |
| `questions/` | 7 | أسئلة وأجوبة |
| `users/` | 6 | مستخدمون |
| `economy/` | 6 | اقتصاد |
| `assessment/` | 6 | تقييمات |
| `polls/` | 5 | استطلاعات |
| `notifications/` | 5 | إشعارات |
| `events/` | 5 | فعاليات |
| `consultations/` | 5 | استشارات |
| + 30 فئة أخرى | ~100 | مدفوعات، إعلانات، تحليلات... |

---

## 🗄️ قاعدة البيانات (227 جدول)

النماذج الرئيسية:

### المستخدمون والمصادقة
- `User`, `Account`, `Session`, `VerificationToken`
- `Connection`, `Follow`, `Block`
- `Profile`, `ProfessionalProfile`

### المحتوى
- `Article`, `Discussion`, `Question`, `Poll`, `Event`, `Research`
- `Comment`, `Like`, `Bookmark`, `Share`, `Repost`
- `Tag`, `Hashtag`, `Mention`

### الوظائف
- `Job`, `JobApplication`, `Interview`, `Offer`
- `Company`, `CompanyReview`, `Employee`

### الخبراء والاستشارات
- `Expert`, `Consultation`, `ConsultationReview`
- `ExpertVerification`, `Specialty`

### الاقتصاد
- `EconomicIndicator`, `CurrencyRate`, `Commodity`
- `EconomicEvent`, `InflationRate`, `GDP`

### التعليم
- `Course`, `Enrollment`, `Lesson`, `Quiz`, `Certificate`
- `LearningPath`, `Assessment`

### المحفظة والمدفوعات
- `Wallet`, `Transaction`, `Subscription`, `Payment`
- `PaymentMethod`, `Coupon`, `Commission`

### الإشعارات والرسائل
- `Notification`, `Message`, `Conversation`, `ChatRoom`

### الأمان
- `AuditLog`, `SecurityEvent`, `ApiRateLimit`

---

## 🔐 نظام المصادقة الحالي

### المميزات الموجودة:
- ✅ JWT (access + refresh tokens)
- ✅ bcryptjs لتشفير كلمات المرور
- ✅ 2FA (Two-Factor Authentication)
- ✅ Google OAuth
- ✅ Magic Links
- ✅ CSRF protection (double-submit)
- ✅ Rate limiting
- ✅ Session management مع Redis

### ملفات المصادقة:
```
src/lib/auth.ts              # المنطق الأساسي
src/app/api/auth/            # 21 مسار API
middleware.ts                # حماية الصفحات
```

---

## 🌍 دعم اللغات (i18n)

### اللغات المدعومة:
1. **العربية (ar)** — اللغة الافتراضية (RTL)
2. **الإنجليزية (en)** — (LTR)
3. **الكردية (ku)** — (RTL)

### آلية العمل:
- `middleware.ts` يكتشف اللغة من الـ URL أو الـ Accept-Language header
- `/ar/...`, `/en/...`, `/ku/...` — روابط مترجمة
- ملفات الترجمة في `src/lib/locales/`

---

## 🤖 ميزات الذكاء الاصطناعي

| الميزة | الوصف |
|--------|------|
| **مساعد محادثة** | AI Chatbot للاستفسارات الاقتصادية |
| **تلخيص المقالات** | تلخيص تلقائي للمحتوى الطويل |
| **ترجمة** | ترجمة بين العربية والإنجليزية |
| **تحليل المشاعر** | لتحليل التعليقات |
| **تحسين الكتابة** | تحسين جودة المقالات |
| **توصيات** | توصية بمحتوى مخصص |

---

## 💰 نظام المدفوعات

| الميزة | الوصف |
|--------|------|
| **محفظة رقمية** | رصيد للمستخدمين |
| **اشتراكات** | Premium, Pro, Enterprise |
| **دفع الاستشارات** | دفع مقابل استشارات الخبراء |
| **دفع الدورات** | شراء الدورات التدريبية |
| **عمولات** | نظام عمولات للمنصة |
| **كوبونات** | أكواد خصم |

---

## 📱 خطة الربط مع التطبيق (Flutter)

### الخطوة 1: تحديد نقاط الربط (Endpoints)

التطبيق سيستخدم **نفس مسارات API** التي يستخدمها الموقع:

```dart
// في Flutter - api_client.dart
static const String baseUrl = 'https://midan.iq/api';
// نفس الـ API الذي يستخدمه الموقع!
```

### الخطوة 2: نقاط الربط المطلوبة للتطبيق

#### المصادقة (موجودة بالفعل):
- ✅ `POST /api/auth/register` — تسجيل
- ✅ `POST /api/auth/login` — دخول
- ✅ `POST /api/auth/logout` — خروج
- ✅ `GET /api/auth/me` — بيانات المستخدم
- ✅ `POST /api/auth/refresh` — تجديد token
- ✅ `POST /api/auth/2fa/enable` — تفعيل 2FA
- ✅ `POST /api/auth/google` — Google OAuth

#### المحتوى (موجودة بالفعل):
- ✅ `GET /api/feed` — الـ feed الرئيسي
- ✅ `GET /api/articles` — المقالات
- ✅ `GET /api/articles/[id]` — تفاصيل مقال
- ✅ `POST /api/articles` — إنشاء مقال
- ✅ `POST /api/likes` — إعجاب
- ✅ `POST /api/comments` — تعليق
- ✅ `POST /api/bookmarks` — حفظ

#### الوظائف (موجودة بالفعل):
- ✅ `GET /api/jobs` — قائمة الوظائف
- ✅ `GET /api/jobs/[id]` — تفاصيل وظيفة
- ✅ `POST /api/jobs/[id]/apply` — تقديم
- ✅ `GET /api/jobs/candidate/applied` — طلباتي

#### الاقتصاد (موجودة بالفعل):
- ✅ `GET /api/economy/indicators` — المؤشرات
- ✅ `GET /api/economy/calendar` — التقويم
- ✅ `GET /api/economy/converter` — محول العملات
- ✅ `GET /api/economy/market` — السوق

#### الخبراء (موجودة بالفعل):
- ✅ `GET /api/experts` — قائمة الخبراء
- ✅ `POST /api/consultations` — حجز استشارة
- ✅ `GET /api/consultations` — استشاراتي

#### المحفظة (موجودة بالفعل):
- ✅ `GET /api/wallet` — الرصيد
- ✅ `POST /api/wallet/deposit` — إيداع
- ✅ `POST /api/wallet/withdraw` — سحب
- ✅ `GET /api/wallet/transactions` — المعاملات

---

## 🔄 تدفق البيانات (الموقع + التطبيق)

```
                    المستخدم
          ┌────────────┼─────────────┐
          │            │             │
      Website      Android App    iPhone App
   (Next.js 16)    (Flutter)      (Flutter)
          │            │             │
          └────────────┼─────────────┘
                       │
                       │ HTTPS + JWT
                       │
                 ┌─────▼─────┐
                 │   Nginx   │ (Reverse Proxy + SSL)
                 └─────┬─────┘
                       │
          ┌────────────┼────────────┐
          │            │            │
    ┌─────▼─────┐ ┌───▼────┐ ┌────▼─────┐
    │  Next.js  │ │  API   │ │  Static  │
    │  Website  │ │ Routes │ │  Files   │
    │  (Port 3300) │ (415)  │ (Uploads) │
    └─────┬─────┘ └───┬────┘ └────┬─────┘
          │            │            │
          └────────────┼────────────┘
                       │
                 ┌─────▼─────┐
                 │   Redis   │ (Cache + Sessions)
                 └─────┬─────┘
                       │
                 ┌─────▼─────┐
                 │ PostgreSQL │
                 │  (227 جدول)│
                 └───────────┘
```

### ✅ النتيجة:
- **نفس المستخدم** يعمل في الموقع + التطبيق
- **نفس المنشور** يظهر في كل المنصات فوراً
- **نفس الوظائف** متاحة للجميع
- **نفس المحفظة** في كل مكان
- **نفس الإشعارات** تصل للجميع

---

## 📋 خطة التنفيذ

### المرحلة 1: إعداد الخادم (1-2 يوم)
- [ ] نسخ ملفات الموقع إلى `/var/www/midan`
- [ ] إعداد `.env` بالإعدادات الصحيحة
- [ ] تشغيل PostgreSQL + Redis
- [ ] تشغيل `prisma db push` لإنشاء الجداول
- [ ] تشغيل `npm run db:seed` لتعبئة البيانات
- [ ] تشغيل `npm run create-admin` لإنشاء مدير

### المرحلة 2: تشغيل الموقع (1 يوم)
- [ ] `npm run build` لبناء الموقع
- [ ] `npm run start` لتشغيل الموقع
- [ ] إعداد Nginx كـ Reverse Proxy
- [ ] تثبيت شهادة SSL (Let's Encrypt)
- [ ] اختبار `https://midan.iq`

### المرحلة 3: ربط التطبيق (2-3 أيام)
- [ ] تحديث `api_client.dart` في Flutter:
  ```dart
  static const String baseUrl = 'https://midan.iq/api';
  ```
- [ ] اختبار جميع نقاط الـ API من التطبيق
- [ ] ضبط CORS للسماح بالتطبيق
- [ ] اختبار تسجيل الدخول من التطبيق
- [ ] اختبار الـ feed من التطبيق

### المرحلة 4: اختبار شامل (2-3 أيام)
- [ ] اختبار نشر منشور من الموقع → يظهر في التطبيق
- [ ] اختبار نشر منشور من التطبيق → يظهر في الموقع
- [ ] اختبار تعديل منشور → يتحدّث في كل مكان
- [ ] اختبار حذف منشور → يختفي من كل مكان
- [ ] اختبار نفس الحساب في الموقع + التطبيق

### المرحلة 5: النشر النهائي (1 يوم)
- [ ] بناء APK release للتطبيق
- [ ] رفع الموقع على الخادم
- [ ] تفعيل HTTPS
- [ ] مراقبة السجلات

---

## 🔧 ما يحتاج تعديلاً في الموقع

### 1. CORS Configuration
إضافة السماح للتطبيق بالاتصال:
```typescript
// في middleware.ts أو next.config.ts
const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
  'Access-Control-Allow-Headers': 'Authorization, Content-Type',
};
```

### 2. API Response Format
التأكد من توحيد صيغة الاستجابة:
```json
{
  "success": true,
  "data": { ... },
  "meta": { "page": 1, "total": 100 }
}
```

### 3. Authentication Header
التطبيق سيستخدم:
```dart
options.headers['Authorization'] = 'Bearer $token';
```
الموقع يدعم هذا بالفعل.

---

## 📊 مقارنة الموقع vs التطبيق

| الميزة | الموقع (Next.js) | التطبيق (Flutter) |
|--------|------------------|-------------------|
| **عدد الصفحات** | 85 | 7 (حالياً) |
| **مسارات API** | 415 | يستخدم نفسها |
| **المصادقة** | JWT + 2FA + OAuth | JWT |
| **اللغات** | 3 (ar, en, ku) | 2 (ar, en) |
| **قاعدة البيانات** | PostgreSQL (227 جدول) | لا يوجد (يستخدم API) |
| **AI** | نعم | عبر API |
| **المدفوعات** | نعم | عبر API |

---

## ✅ الخلاصة

الموقع الحالي **جاهز بالكامل** ويحتوي على:
- ✅ 415 مسار API جاهز للاستخدام من التطبيق
- ✅ 227 جدول في قاعدة البيانات
- ✅ نظام مصادقة كامل (JWT + 2FA + OAuth)
- ✅ دعم 3 لغات
- ✅ ميزات AI
- ✅ نظام مدفوعات
- ✅ لوحات تحكم (Admin, Owner, Company)

**كل ما نحتاجه هو:**
1. تشغيل الموقع على الخادم
2. تحديث `baseUrl` في تطبيق Flutter
3. اختبار الربط

---

*الموقع جاهز للربط المباشر مع التطبيق — قاعدة بيانات واحدة، API واحد، مزامنة فورية*
