# 🚀 Midan Platform — Deployment Guide

> دليل كامل لنشر منصة ميدان على Ubuntu Server

---

## 📋 المتطلبات

| المتطلب | الحد الأدنى | الموصى به |
|--------|------------|-----------|
| **OS** | Ubuntu 22.04 LTS | Ubuntu 24.04 LTS |
| **RAM** | 4GB | 8GB+ |
| **CPU** | 2 cores | 4+ cores |
| **Storage** | 40GB SSD | 100GB+ SSD |
| **Domain** | اسم نطاق (midan.iq) | + شهادة SSL |

---

## 1️⃣ إعداد الخادم (Ubuntu Server)

### تثبيت Docker + Docker Compose

```bash
# تحديث النظام
sudo apt update && sudo apt upgrade -y

# تثبيت Docker
curl -fsSL https://get.docker.com | sudo sh

# إضافة المستخدم لمجموعة docker
sudo usermod -aG docker $USER

# تسجيل خروج ودخول مرة أخرى
exit
# ثم سجل دخول من جديد

# تثبيت Docker Compose
sudo apt install docker-compose-plugin -y

# التحقق
docker --version
docker compose version
```

### تثبيت أدوات مساعدة

```bash
sudo apt install -y git curl wget ufw certbot python3-certbot-nginx
```

---

## 2️⃣ استنساخ المشروع

```bash
# الذهاب إلى مجلد الويب
cd /var/www

# استنساخ المشروع
git clone https://github.com/your-username/midan.git
cd midan

# أو رفع الملفات يدفياً
# scp -r ./midan user@server-ip:/var/www/
```

---

## 3️⃣ إعداد متغيرات البيئة

```bash
# نسخ ملف المثال
cp deployment/.env.example .env

# تحرير الملف
nano .env
```

**عدّل القيم التالية:**
```env
DB_PASSWORD=اختر_كلمة_مرور_قوية_جداً
SECRET_KEY=شغّل_python -c "import secrets; print(secrets.token_hex(32))"
DATABASE_URL=postgresql://midan_user:كلمة_المرور_الجديدة@localhost:5432/midan
```

---

## 4️⃣ إعداد الجدار الناري (UFW)

```bash
# السماح بالمنافذ المطلوبة
sudo ufw allow 22/tcp       # SSH
sudo ufw allow 80/tcp       # HTTP
sudo ufw allow 443/tcp      # HTTPS

# تفعيل الجدار
sudo ufw enable

# التحقق
sudo ufw status
```

---

## 5️⃣ الحصول على شهادة SSL (Let's Encrypt)

```bash
# إيقاف nginx مؤقتاً
sudo systemctl stop nginx 2>/dev/null

# الحصول على شهادة
sudo certbot certonly --standalone -d midan.iq -d www.midan.iq -d api.midan.iq

# نسخ الشهادات لمجلد nginx
sudo mkdir -p /var/www/midan/deployment/nginx/ssl
sudo cp /etc/letsencrypt/live/midan.iq/fullchain.pem /var/www/midan/deployment/nginx/ssl/
sudo cp /etc/letsencrypt/live/midan.iq/privkey.pem /var/www/midan/deployment/nginx/ssl/

# تجديد تلقائي للشهادة
sudo crontab -e
# أضف هذا السطر:
0 12 * * * /usr/bin/certbot renew --quiet && docker compose -f /var/www/midan/deployment/docker-compose.yml restart nginx
```

---

## 6️⃣ تشغيل المنصة

```bash
cd /var/www/midan/deployment

# بناء وتشغيل كل الخدمات
docker compose up -d --build

# متابعة السجلات
docker compose logs -f

# التحقق من حالة الخدمات
docker compose ps
```

**النتيجة المتوقعة:**
```
NAME                STATUS              PORTS
midan-postgres      Up (healthy)        5432/tcp
midan-redis          Up                  6379/tcp
midan-backend        Up                  0.0.0.0:8000->8000/tcp
midan-website        Up                  0.0.0.0:3000->3000/tcp
midan-nginx          Up                  0.0.0.0:80->80/tcp, 0.0.0.0:443->443/tcp
```

---

## 7️⃣ التحقق من العمل

```bash
# 1. فحص قاعدة البيانات
docker exec midan-postgres pg_isready -U midan_user

# 2. فحص الـ Backend API
curl http://localhost:8000/health
# المتوقع: {"status": "healthy", ...}

# 3. فحص توثيق الـ API
open http://localhost:8000/docs

# 4. فحص الموقع
curl http://localhost:3000

# 5. فحص Nginx
curl https://midan.iq
curl https://api.midan.iq/health
```

---

## 8️⃣ تعبئة قاعدة البيانات بالبيانات التجريبية

```bash
# الدخول لحاوية الـ Backend
docker exec -it midan-backend python seed.py
```

**النتيجة:**
```
✅ Seeded successfully:
   - 5 users
   - 4 posts
   - 3 jobs
   - 5 currencies
   - 5 commodities

🔑 Demo login: ahmed@midan.iq / password123
```

---

## 9️⃣ إعداد النسخ الاحتياطي

### نسخ احتياطي تلقائي لقاعدة البيانات

```bash
# إنشاء سكربت النسخ الاحتياطي
sudo nano /var/www/midan/backup.sh
```

```bash
#!/bin/bash
BACKUP_DIR="/var/backups/midan"
DATE=$(date +%Y%m%d_%H%M%S)
BACKUP_FILE="$BACKUP_DIR/midan_db_$DATE.sql.gz"

mkdir -p $BACKUP_DIR

# نسخة احتياطية مضغوطة
docker exec midan-postgres pg_dump -U midan_user midan | gzip > $BACKUP_FILE

# الاحتفاظ بآخر 7 نسخ فقط
find $BACKUP_DIR -name "midan_db_*.sql.gz" -type f -mtime +7 -delete

echo "✅ Backup created: $BACKUP_FILE"
```

```bash
# جعل السكربت تنفيذياً
sudo chmod +x /var/www/midan/backup.sh

# جدولة النسخ يومياً في 3 صباحاً
sudo crontab -e
# أضف:
0 3 * * * /var/www/midan/backup.sh >> /var/log/midan-backup.log 2>&1
```

---

## 🔟 مراقبة الخدمات

### أوامر مفيدة

```bash
# عرض حالة كل الخدمات
docker compose ps

# عرض سجلات خدمة معينة
docker compose logs -f backend
docker compose logs -f website
docker compose logs -f nginx

# إعادة تشغيل خدمة
docker compose restart backend

# إيقاف كل الخدمات
docker compose down

# إيقاف + حذف البيانات (احذر!)
docker compose down -v

# تحديث الكود
git pull origin main
docker compose up -d --build
```

---

## 📱 ربط التطبيق بالخادم

### تحديث عنوان الـ API في Flutter

في ملف `flutter/lib/core/services/api_client.dart`:

```dart
static const String baseUrl = 'https://api.midan.iq/api/v1';
```

### بناء APK وإصداره

```bash
cd flutter
flutter build apk --release
flutter build appbundle --release  # للرفع على Google Play
```

---

## 🔒 الأمان

### 1. تأمين PostgreSQL

```bash
# تعطيل الوصول الخارجي
sudo nano /var/www/midan/deployment/docker-compose.yml
# في قسم postgres، أزل: ports: - "5432:5432"
```

### 2. تغيير كلمات المرور الافتراضية

```bash
# توليد كلمات مرور قوية
openssl rand -hex 32  # للـ SECRET_KEY
openssl rand -hex 16  # للـ DB_PASSWORD
```

### 3. تفعيل Fail2Ban

```bash
sudo apt install fail2ban
sudo systemctl enable fail2ban
sudo systemctl start fail2ban
```

---

## 🆘 استكشاف الأخطاء

### المشكلة: المنصة لا تعمل

```bash
# 1. فحص السجلات
docker compose logs

# 2. فحص المنافذ المستخدمة
sudo netstat -tulpn | grep -E '80|443|3000|8000|5432'

# 3. إعادة تشغيل كل شيء
docker compose down
docker compose up -d --build
```

### المشكلة: قاعدة البيانات لا تتصل

```bash
# فحص اتصال PostgreSQL
docker exec midan-postgres psql -U midan_user -d midan -c "SELECT 1;"

# فحص الـ DATABASE_URL في الـ Backend
docker exec midan-backend env | grep DATABASE
```

### المشكلة: شهادة SSL منتهية

```bash
sudo certbot renew
docker compose restart nginx
```

---

## 📊 إحصائيات النشر

| الخدمة | المنفذ | الذاكرة | المعالج |
|--------|--------|--------|---------|
| PostgreSQL | 5432 | 512MB | 0.5 core |
| Redis | 6379 | 128MB | 0.1 core |
| FastAPI Backend | 8000 | 512MB | 1 core |
| Next.js Website | 3000 | 256MB | 0.5 core |
| Nginx | 80, 443 | 64MB | 0.1 core |
| **الإجمالي** | - | ~1.5GB | ~2.2 cores |

---

## ✅ قائمة التحقق النهائية

- [ ] Docker + Docker Compose مثبتان
- [ ] المشروع مستنسخ في `/var/www/midan`
- [ ] ملف `.env` مُعد بقيم آمنة
- [ ] الجدار الناري مُفعّل (UFW)
- [ ] شهادة SSL مُثبتة (Let's Encrypt)
- [ ] `docker compose up -d` يعمل بنجاح
- [ ] قاعدة البيانات معبأة (`python seed.py`)
- [ ] `https://midan.iq` يعمل
- [ ] `https://api.midan.iq/docs` يعرض Swagger
- [ ] النسخ الاحتياطي مجدول
- [ ] التطبيق يشير إلى `https://api.midan.iq`

---

**🎉 تهانينا! منصة ميدان تعمل الآن على خادمك**
