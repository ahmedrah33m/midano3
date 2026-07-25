# 🎯 Midan Platform — دليل التكامل الكامل

> كيفية ربط الموقع (Next.js) + التطبيق (Flutter) + قاعدة البيانات (PostgreSQL)

---

## ✅ الوضع الحالي

### الموقع (موجود في ISGOOG.zip)
- ✅ **85 صفحة** Next.js 16
- ✅ **415 مسار API** جاهز
- ✅ **227 جدول** PostgreSQL (Prisma)
- ✅ **276 مكون** React
- ✅ **3 لغات** (عربي، إنجليزي، كردي)
- ✅ مصادقة كاملة (JWT + 2FA + Google OAuth)
- ✅ ميزات AI
- ✅ نظام مدفوعات
- ✅ لوحات تحكم (Admin, Owner, Company)

### التطبيق (Flutter)
- ✅ **7 شاشات** منفذة
- ✅ نظام تصميم كامل
- ✅ Riverpod state management
- ✅ go_router navigation
- ✅ API client مهيأ للاتصال بالموقع
- ✅ دعم عربي/إنجليزي + RTL

---

## 🔧 خطوات الربط (5 خطوات)

### الخطوة 1: نشر الموقع على الخادم

```bash
# 1. انسخ ملفات الموقع
scp -r ISGOOG/ user@server:/var/www/midan

# 2. ادخل الخادم
ssh user@server
cd /var/www/midan

# 3. ثبّت dependencies
npm install

# 4. إعداد البيئة
cp .env.example .env
nano .env  # املأ القيم

# 5. إعداد قاعدة البيانات
npm run db:push
npm run db:seed
npm run create-admin

# 6. بناء وتشغيل
npm run build
npm run start
```

### الخطوة 2: إعداد Nginx + SSL

```bash
# إعداد Nginx
sudo nano /etc/nginx/sites-available/midan
```

```nginx
server {
    listen 80;
    server_name midan.iq www.midan.iq;
    return 301 https://$host$request_uri;
}

server {
    listen 443 ssl http2;
    server_name midan.iq www.midan.iq;

    ssl_certificate /etc/letsencrypt/live/midan.iq/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/midan.iq/privkey.pem;

    # API
    location /api/ {
        proxy_pass http://localhost:3300;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }

    # Website
    location / {
        proxy_pass http://localhost:3300;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
    }

    # Uploads
    location /uploads/ {
        alias /var/www/midan/uploads/;
        expires 30d;
    }
}
```

```bash
# تفعيل SSL
sudo certbot --nginx -d midan.iq -d www.midan.iq
```

### الخطوة 3: إعداد CORS في الموقع

في ملف `middleware.ts` أو `next.config.ts`:

```typescript
// next.config.ts
const nextConfig = {
  async headers() {
    return [
      {
        source: '/api/:path*',
        headers: [
          { key: 'Access-Control-Allow-Origin', value: '*' },
          { key: 'Access-Control-Allow-Methods', value: 'GET, POST, PUT, PATCH, DELETE, OPTIONS' },
          { key: 'Access-Control-Allow-Headers', value: 'Authorization, Content-Type, X-CSRF-Token' },
          { key: 'Access-Control-Allow-Credentials', value: 'true' },
        ],
      },
    ];
  },
};
```

### الخطوة 4: تحديث التطبيق (Flutter)

في ملف `flutter/lib/core/services/api_client.dart`:

```dart
// للإنتاج:
static const String baseUrl = 'https://midan.iq/api';

// للتطوير (إذا كان الموقع على نفس الجهاز):
// static const String baseUrl = 'http://10.0.2.2:3300/api';  // Android
// static const String baseUrl = 'http://localhost:3300/api'; // iOS
```

ثم ابنِ التطبيق:
```bash
cd flutter
flutter pub get
flutter build apk --release
```

### الخطوة 5: اختبار الربط

```bash
# 1. تأكد أن الموقع يعمل
curl https://midan.iq/api/health

# 2. سجّل دخول من التطبيق
# البريد: ahmed@midan.iq
# كلمة المرور: password123

# 3. انشر منشوراً من الموقع → يجب أن يظهر في التطبيق
# 4. انشر منشوراً من التطبيق → يجب أن يظهر في الموقع
```

---

## 📊 مخطط الربط النهائي

```
                    المستخدم
          ┌────────────┼─────────────┐
          │            │             │
      Website      Android App    iPhone App
   (Next.js 16)    (Flutter)      (Flutter)
    85 صفحة        7 شاشات        7 شاشات
          │            │             │
          └────────────┼─────────────┘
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

---

## ✅ قائمة التحقق النهائية

### الموقع
- [ ] الموقع يعمل على `https://midan.iq`
- [ ] API يعمل على `https://midan.iq/api`
- [ ] قاعدة البيانات منشأة (227 جدول)
- [ ] البيانات التجريبية معبأة
- [ ] مدير تم إنشاؤه
- [ ] SSL مفعّل
- [ ] CORS مُعد للتطبيق

### التطبيق
- [ ] `baseUrl` يشير إلى `https://midan.iq/api`
- [ ] التطبيق يبني بنجاح (`flutter build apk`)
- [ ] تسجيل الدخول يعمل
- [ ] الـ feed يعرض البيانات
- [ ] الإعجاب/التعليق يعمل
- [ ] الملف الشخصي يعرض البيانات

### التكامل
- [ ] منشور من الموقع → يظهر في التطبيق
- [ ] منشور من التطبيق → يظهر في الموقع
- [ ] تعديل → يتحدّث في كل مكان
- [ ] حذف → يختفي من كل مكان
- [ ] نفس الحساب في الموقع + التطبيق

---

## 🆘 استكشاف الأخطاء

### التطبيق لا يتصل بالـ API

```bash
# 1. تحقق أن الموقع يعمل
curl https://midan.iq/api/health

# 2. تحقق من CORS
curl -H "Origin: http://localhost:8080" \
     -H "Access-Control-Request-Method: POST" \
     -X OPTIONS \
     https://midan.iq/api/auth/login

# 3. تحقق من الـ token
curl -H "Authorization: Bearer YOUR_TOKEN" \
     https://midan.iq/api/auth/me
```

### خطأ 401 (Unauthorized)

```dart
// تحقق أن الـ token محفوظ
final token = await SharedPreferences.getInstance().getString('access_token');
print('Token: $token');

// تحقق أن الـ token لم تنتهِ صلاحيته
// (الـ ApiClient يتجدد تلقائياً عند 401)
```

### خطأ CORS

```typescript
// أضف هذا في next.config.ts
headers: [
  {
    source: '/api/:path*',
    headers: [
      { key: 'Access-Control-Allow-Origin', value: '*' },
    ],
  },
]
```

---

## 📞 الدعم

| المكون | الملفات | الحالة |
|--------|---------|--------|
| **الموقع** | ISGOOG.zip (4117 ملف) | ✅ جاهز |
| **التطبيق** | flutter/ (26 ملف Dart) | ✅ جاهز |
| **التوثيق** | docs/ (14 ملف) | ✅ كامل |
| **النشر** | deployment/ (4 ملفات) | ✅ جاهز |

---

**🎉 بهذا الربط، ستكون منصة ميدان جاهزة للإطلاق!**

- الموقع: `https://midan.iq`
- التطبيق: APK على Google Play
- API موحد: 415 مسار
- قاعدة بيانات واحدة: 227 جدول
- مزامنة فورية بين كل المنصات
