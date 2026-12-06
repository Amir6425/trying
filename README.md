# Code-to-Video Kit

نسخهٔ جدید، بازسازی از ابتدا (v04): [ویدیوی کامل](videos/saddam-rebuilt-v04.mp4) · [زیرنویس فارسی](videos/saddam-rebuilt-v04.fa.srt) · [نماها و روش ساخت](src/v04/README.fa.md)

نسخهٔ قبلی (v03): [تماشای ویدیو](videos/saddam-simple-v03-full.mp4) · [زیرنویس فارسی](videos/saddam-simple-v03-full.fa.srt) · [جزئیات نسخه](src/v03/FULL-VIDEO.md)

۷۰ ثانیه، صدای اصلی رفرنس، کلمات فارسی زردشونده، صف ۴۰ نفره و نماهای کاخ، مجسمه و عکس‌های دیواری.
ساخت ویدیو با کد، کنار Claude Code.

## نصب
**روی کامپیوتر (ویندوز/مک/لینوکس):**
1. Node.js 20+ و Claude Code را نصب کن.
2. پوشه را باز کن و بزن: `npm install`
3. بزن `claude` و بگو: «یک ریلز ۱۵ ثانیه‌ای درباره‌ی ... بساز».
پیش‌نمایش زنده: `npm run dev`

**روی گوشی / Claude Code ابری:**
1. این پوشه را در یک ریپوی گیت‌هاب بگذار (محتوای پوشه در ریشه‌ی ریپو).
2. در claude.ai/code همان ریپو را انتخاب کن. اسکریپت `scripts/setup.sh` خودش اول هر جلسه همه‌چیز را نصب می‌کند.
3. بگو: «یک ویدیو بساز درباره‌ی ...».

## تست سریع
`npx remotion render Demo out/demo.mp4`

فونت فعال: IranSansX Pro از فایل `IranSansX Pro.rar` موجود در ریپو؛ DemiBold برای متن و Bold برای تیتر، با اعداد فارسی. مجوز این فونت متعلق به عرضه‌کنندهٔ آن است.

ویدیوی Demo: `videos/demo.mp4` (۸ ثانیه، 1080×1920، 30fps).
رندر مجدد: `npx remotion render Demo videos/demo.mp4`

اسکریپت setup کش npm را در مسیر موقت و Chrome را در `node_modules/.cache/cvk` نگه می‌دارد تا در محیط‌های بدون sudo هم قابل استفاده باشد.

## بازسازی رفرنس صدام

نسخهٔ بازسازی‌شده با شخصیت‌های اختصاصی، ۱۹ صحنهٔ انیمیشن دوبعدی، زیرنویس فارسی و صدای اصلی رفرنس:

- ویدیو: `videos/saddam-recreation-fa.mp4`
- زیرنویس جداگانه: `videos/saddam-recreation-fa.srt`
- شیت شخصیت‌ها: `assets/characters/saddam-cast.png`
- کد و راهنمای رندر: `src/v01/README.md`

```bash
npx remotion render Saddam-Recreation videos/saddam-recreation-fa.mp4 --concurrency=2
```

## نمونهٔ بازطراحی آغاز ویدیو

`videos/saddam-opening-v02.mp4`: نمونهٔ حدود ۱۰٫۸ ثانیه‌ای با طراحی تصویری تازه، چهار نما، صدای رفرنس و زیرنویس فارسی. راهنمای رندر و محدودهٔ نمونه در `src/v02/README.md` است.

## نسخهٔ کامل با طراحی تازه

`videos/saddam-complete-v02.mp4`: نسخهٔ کامل ۷۰ثانیه‌ای با شخصیت‌های نقاشی‌شده، حرکت مفصل‌های دست‌وپا، صدای اصلی رفرنس و زیرنویس فارسی. زیرنویس جداگانه در `videos/saddam-complete-v02.srt` و راهنمای کامل در `src/v02/FULL-VIDEO.md` است. تطبیق تمام بخش‌های روایت و حرکت‌های هر صحنه در `src/v02/storyboard.json` ثبت شده است.

## نمونهٔ سبک ساده نزدیک به رفرنس فانوس دریایی

`videos/saddam-simple-v03-opening.mp4`: نمونهٔ حدود ۱۰٫۸ثانیه‌ای داستان صدام با شخصیت‌های ساده و حرکت کنترل‌شدهٔ باز کردن دریچه. این نمونه برای بررسی سبک و حرکت است؛ راهنمای ساخت در `src/v03/README.md` قرار دارد.
