# Electrical Systems — بورتفوليو أحمد مهران جبريل غرابيل
## Ahmed Mahran Gebril Gharabil — Senior Electrical Supervisor

موقع سيرة ذاتية وبورتفوليو شخصي متكامل **ثنائي اللغة (العربية RTL / الإنجليزية LTR)** يحمل الهوية البصرية المعمارية لقالب Wix المرجعي (`wh-1432`) مع اسم العلامة **`Electrical Systems`** وشعار **`Powering Your World`** / **`Expert electrical engineering and precision installations`**، وزر تبديل لغة ثابت `AR | EN` في الشريط العلوي، حفظ اختيار اللغة عبر `localStorage` ودعم `?lang=ar` و `?lang=en`، معرض تفاعلي للشهادات والمستندات الأصلية (Lightbox + فتح ملف PDF الأصلي)، ووضع طباعة / حفظ PDF نظيف متوافق مع أنظمة **ATS** باللغة المختارة حالياً.

---

## هيكلة ملفات المشروع

```text
├── index.html                        # الواجهة متعددة الصفحات (الرئيسية وجدول الخدمات + الأسعار + البروفايل + الخبرات + الشهادات + المهارات)
├── style.css                         # الهوية البصرية (#0E0D0B · #F37321 · #FFFFFF) + RTL/LTR + علامة مائية + @media print
├── script.js                         # بيانات ثنائية اللغة + برق الخلفية المتحرك + البحث والفلترة + Lightbox + ATS
├── Ahmed-Mahran-Portfolio-Mobile.html # نسخة ملف واحد تعمل مباشرة على التليفون بدون إنترنت
├── CNAME                             # مضبوط مسبقاً على النطاق: electrical-systems.org
├── README.md                         # هذا الدليل
└── assets/
    ├── cv.pdf                        # السيرة الذاتية العربية
    ├── cv-en.pdf                     # السيرة الذاتية الإنجليزية
    ├── cover-letter.pdf
    ├── profile/                      # شعار Electrical Systems الجديد (es_logo.svg / es_logo.png) + الصور المعمارية
    ├── services/                     # صور الأجهزة والمعدات الكهربائية (KNX/DALI، لوحات الكنترول، الإنارة، التأريض، IT/ELV، QA/QC) مختومة بشعار البراند
    ├── approvals/                    # اعتماد وزارة الطاقة السعودية والمجموعة الاستشارية
    ├── diploma/                      # شهادة الدبلوم الصناعي 2007
    ├── experience/                   # شهادات الخبرة المعتمدة من الشركات (وجا، مقامات، المسيليم، بيتكو، أندمار)
    ├── certificates/                 # جميع صور الشهادات والدورات التدريبية المعتمدة
    └── pdfs/                         # نسخ الـ PDF الأصلية المرتبطة بأزرار العرض
```

---

## 1) رفع الموقع مجاناً على GitHub Pages (أو البدائل المجانية)

### أ) GitHub Pages (موصى به)
1. أنشئ حساباً على [GitHub](https://github.com) وأنشئ مستودعاً عاماً (Public Repository) باسم `electrical-systems` أو `username.github.io`.
2. ارفع جميع الملفات والمجلدات (`index.html`, `style.css`, `script.js`, `README.md`, `CNAME`, ومجلد `assets/`) إلى الفرع `main`.
   - *(ملاحظة: إذا أردت التجربة على رابط `github.io` مؤقتاً قبل ربط النطاق، أزل ملف `CNAME` ثم أعد إضافته عند ربط `electrical-systems.org`.)*
3. افتح **Settings → Pages → Build and deployment**:
   - Source: `Deploy from a branch`
   - Branch: `main` — Folder: `/ (root)`
   - اضغط **Save**.

### ب) بدائل مجانية أسرع
- **Netlify Drop:** اسحب مجلد المشروع كاملاً وأفلته في `app.netlify.com/drop` للحصول على رابط فوري وشهادة HTTPS تلقائية.
- **Cloudflare Pages:** اربط مستودع GitHub مباشرة مع Cloudflare Pages (`Framework preset: None`, `Build output directory: /`).

---

## 2) ربط دومين `electrical-systems.org` من Hostinger إلى GitHub Pages

1. **من لوحة تحكم Hostinger → Domains → `electrical-systems.org` → DNS / Nameservers → DNS Records:**
   - احذف أي سجلات `A` قديمة تشير إلى IP افتراضي لـ Hostinger.
   - أضف سجلات `A` الأربعة الخاصة بـ GitHub Pages للدومين الرئيسي (`@`):
     ```text
     Type: A     | Name: @   | Content/Value: 185.199.108.153 | TTL: 3600
     Type: A     | Name: @   | Content/Value: 185.199.109.153 | TTL: 3600
     Type: A     | Name: @   | Content/Value: 185.199.110.153 | TTL: 3600
     Type: A     | Name: @   | Content/Value: 185.199.111.153 | TTL: 3600
     ```
   - وأضف سجل `CNAME` لربط `www`:
     ```text
     Type: CNAME | Name: www | Content/Value: <username>.github.io | TTL: 3600
     ```
2. **ملف `CNAME` في المشروع:**
   - مضبوط بالفعل على: `electrical-systems.org`
3. **تفعيل شهادة الأمان `HTTPS / SSL`:**
   - من مستودع GitHub افتح **Settings → Pages → Custom domain** وتأكد من وجود `electrical-systems.org`.
   - بعد نجاح فحص DNS (10 دقائق إلى بضع ساعات)، فعّل خيار **Enforce HTTPS**.

---

## 3) تجربة دومين محلي على جهازك (للتجربة فقط)

1. افتح المفكرة (Notepad) كمسؤول (Run as Administrator) وافتح الملف:
   `C:\Windows\System32\drivers\etc\hosts`
2. أضف السطر التالي واحفظ:
   ```text
   127.0.0.1   electrical-systems.local
   ```
3. شغّل سيرفراً محلياً داخل مجلد المشروع، ثم افتح `http://electrical-systems.local:8080`.

---

## 4) التواصل الرسمي والبريد الإلكتروني

- الموقع: `electrical-systems.org`
- البريد الرسمي: `ahmed.mahran@electrical-systems.org`
- البريد البديل: `Ahmad.m.ghrabil@gmail.com` · `elect.systms@gmail.com` · `elec.systems@gmail.com` · `ahmad.m.gh@outlook.sa`
- الهاتف / واتساب: `01080074617` (مصر) · `00966575451198` (السعودية)

© 2026 أحمد مهران جبريل غرابيل — جميع الحقوق محفوظة.
