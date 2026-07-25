# Midan — Flutter Application

> تطبيق الموبايل لمنصة ميدان — متصل بالكامل مع موقع ميدان

## 🔗 الربط مع الموقع

التطبيق يستخدم **نفس API الموقع** (415 مسار) — قاعدة بيانات واحدة، مزامنة فورية.

```
الموقع (Next.js)  ←──→  API (415 مسار)  ←──→  PostgreSQL (227 جدول)
                              ↑
                      تطبيق Flutter
```

## 🚀 التشغيل السريع

### المتطلبات
- Flutter SDK 3.24+
- Dart 3.5+
- خادم ميدان يعمل (الموقع + API)

### التثبيت

```bash
cd flutter
flutter pub get
flutter run
```

### إعداد عنوان الـ API

عدّل ملف `lib/core/services/api_client.dart`:

```dart
// للإنتاج (Production):
static const String baseUrl = 'https://midan.iq/api';

// للتطوير المحلي (Development):
// Android Emulator:
static const String baseUrl = 'http://10.0.2.2:3300/api';

// iOS Simulator:
static const String baseUrl = 'http://localhost:3300/api';

// جهاز حقيقي (بدّل IP):
static const String baseUrl = 'http://192.168.1.100:3300/api';
```

### بيانات الدخول التجريبية

```
البريد: ahmed@midan.iq
كلمة المرور: password123
```

## 📁 هيكل المشروع

```
flutter/
├── lib/
│   ├── main.dart                    # نقطة الدخول
│   ├── app.dart                     # MaterialApp
│   ├── core/
│   │   ├── theme/                   # نظام التصميم
│   │   │   ├── midan_colors.dart    # الألوان
│   │   │   ├── midan_typography.dart # الخطوط
│   │   │   ├── midan_spacing.dart   # التباعد
│   │   │   └── midan_theme.dart     # ThemeData
│   │   ├── widgets/                 # المكونات
│   │   │   ├── midan_widgets.dart   # Avatar, Button, Tag, etc.
│   │   │   └── layout_widgets.dart  # GlassHeader, BottomNav
│   │   ├── models/                  # نماذج البيانات
│   │   │   └── models.dart          # User, Post, Job, Comment
│   │   ├── services/                # خدمات الـ API
│   │   │   ├── api_client.dart      # عميل HTTP (Dio)
│   │   │   ├── auth_service.dart    # مصادقة
│   │   │   └── services.dart        # Post, Job, Economic, etc.
│   │   ├── providers/               # Riverpod
│   │   │   └── providers.dart       # Auth, Theme, Feed, etc.
│   │   └── navigation/              # التنقل
│   │       ├── routes.dart
│   │       ├── app_router.dart
│   │       └── main_shell.dart
│   └── features/                    # الميزات
│       ├── auth/                    # مصادقة
│       │   └── presentation/screens/
│       │       ├── splash_screen.dart
│       │       ├── welcome_screen.dart
│       │       ├── login_screen.dart
│       │       └── register_screen.dart
│       ├── feed/                    # المنشورات
│       │   └── presentation/screens/
│       │       ├── home_feed_screen.dart
│       │       └── post_detail_screen.dart
│       └── profile/                 # الملف الشخصي
│           └── presentation/screens/
│               └── profile_screen.dart
├── pubspec.yaml
└── README.md
```

## 🔌 نقاط الـ API المستخدمة

### المصادقة
| Endpoint | Method | الوصف |
|----------|--------|--------|
| `/api/auth/register` | POST | تسجيل مستخدم جديد |
| `/api/auth/login` | POST | تسجيل الدخول |
| `/api/auth/me` | GET | بيانات المستخدم |
| `/api/auth/refresh` | POST | تجديد token |
| `/api/auth/logout` | POST | تسجيل الخروج |
| `/api/auth/google` | POST | Google OAuth |
| `/api/auth/forgot-password` | POST | نسيت كلمة المرور |
| `/api/auth/reset-password` | POST | إعادة تعيين كلمة المرور |

### المنشورات
| Endpoint | Method | الوصف |
|----------|--------|--------|
| `/api/feed` | GET | الـ feed الرئيسي |
| `/api/articles/{id}` | GET | تفاصيل مقال |
| `/api/articles` | POST | إنشاء مقال |
| `/api/likes` | POST | إعجاب |
| `/api/bookmarks` | POST | حفظ |
| `/api/comments` | GET/POST | تعليقات |

### الوظائف
| Endpoint | Method | الوصف |
|----------|--------|--------|
| `/api/jobs` | GET | قائمة الوظائف |
| `/api/jobs/{id}` | GET | تفاصيل وظيفة |
| `/api/jobs/{id}/apply` | POST | التقديم |
| `/api/jobs/candidate/applied` | GET | طلباتي |

### الاقتصاد
| Endpoint | Method | الوصف |
|----------|--------|--------|
| `/api/economy/indicators` | GET | المؤشرات |
| `/api/economy/calendar` | GET | التقويم |
| `/api/economy/converter` | GET | محول العملات |
| `/api/economy/market` | GET | السوق |

### الخبراء
| Endpoint | Method | الوصف |
|----------|--------|--------|
| `/api/experts` | GET | قائمة الخبراء |
| `/api/consultations` | POST | حجز استشارة |
| `/api/consultations` | GET | استشاراتي |

### المحفظة
| Endpoint | Method | الوصف |
|----------|--------|--------|
| `/api/wallet` | GET | الرصيد |
| `/api/wallet/deposit` | POST | إيداع |
| `/api/wallet/withdraw` | POST | سحب |
| `/api/wallet/transactions` | GET | المعاملات |

### الإشعارات
| Endpoint | Method | الوصف |
|----------|--------|--------|
| `/api/notifications` | GET | الإشعارات |
| `/api/notifications/unread-count` | GET | عدد غير المقروء |
| `/api/notifications/read-all` | PATCH | تعليم كمقروء |

## 🎨 نظام التصميم

- **الألوان**: `#C1121F` (أحمر), `#003049` (أزرق داكن), `#669BBC` (سماوي)
- **الخطوط**: Inter (إنجليزي) + IBM Plex Sans Arabic (عربي)
- **التباعد**: نظام 8px
- **الانحناءات**: 16-24px

## 🌍 دعم اللغات

- ✅ English (LTR)
- ✅ العربية (RTL)

## 🔐 الأمان

- JWT tokens محفوظة في `flutter_secure_storage`
- Auto-refresh للـ token عند انتهاء الصلاحية
- HTTPS فقط في الإنتاج

## 📱 الشاشات المنفذة

| الشاشة | الحالة | API مستخدم |
|--------|--------|------------|
| Splash | ✅ | - |
| Welcome | ✅ | - |
| Login | ✅ | `/api/auth/login` |
| Register | ✅ | `/api/auth/register` |
| Home Feed | ✅ | `/api/feed` |
| Post Detail | ✅ | `/api/articles/{id}` |
| Profile | ✅ | `/api/users/me` |

## 🚀 البناء

### Android APK
```bash
flutter build apk --release
# النتيجة: build/app/outputs/flutter-apk/app-release.apk
```

### Android App Bundle (للرفع على Google Play)
```bash
flutter build appbundle --release
# النتيجة: build/app/outputs/bundle/release/app-release.aab
```

### iOS
```bash
flutter build ios --release
# ثم افتع Xcode للأرشفة
```

## 🔄 المزامنة مع الموقع

| السيناريو | النتيجة |
|-----------|---------|
| نشر خبر من الموقع | ✅ يظهر فوراً في التطبيق |
| منشور من التطبيق | ✅ يظهر فوراً في الموقع |
| تعديل منشور | ✅ يتحدّث في كل المنصات |
| حذف منشور | ✅ يختفي من كل المنصات |
| تسجيل دخول | ✅ نفس الحساب في الموقع + التطبيق |

## 📚 توثيق إضافي

- [تحليل الموقع](../docs/13-WEBSITE-ANALYSIS.md)
- [الهيكلية الجديدة](../docs/12-NEW-ARCHITECTURE.md)
- [دليل النشر](../deployment/DEPLOYMENT.md)

---

© 2026 Midan — منصة ميدان
