# بازسازی فارسی رفرنس صدام

نسخهٔ مستقلِ داستان و ترتیب صحنه‌های `uploads/references/saddam/reference.mp4`، با شخصیت‌ها و محیط‌های SVG اختصاصی. از تصویر یا صدای رفرنس در خروجی استفاده نشده است. طراحی کاراکترها بر اساس تیپ‌های شیت اولیه به مدل‌های سادهٔ قابل‌انیمیشن تبدیل شده است.

- خروجی: `videos/saddam-recreation-fa.mp4`؛ ۷۰ ثانیه، 1080×1920، 30fps، H.264.
- بدون گویندگی، موسیقی و افکت صوتی، طبق انتخاب کاربر.
- زیرنویس فارسی روی تصویر، با IranSansX Pro؛ متن و زمان صحنه‌ها در `timeline.ts`.
- `Characters.tsx`: هشت مدل قابل‌استفادهٔ مجدد، با حرکت دست و پا، پلک زدن و تغییر حالت دهان.
- `World.tsx`: کاخ، مزرعه، نخل، دریچه و پول.
- `SaddamRecreation.tsx`: ۱۹ صحنه، نقشه، نور چراغ، مخفیگاه مقطعی، رودخانه و حرکت دوربین.
- شیت شخصیت‌های واقعیِ استفاده‌شده در فیلم: `assets/characters/saddam-cast.png`.

رندر مجدد:

```bash
npx remotion render Saddam-Recreation videos/saddam-recreation-fa.mp4 --concurrency=2
npx remotion still Saddam-Characters assets/characters/saddam-cast.png
```

این بازسازی، انیمیشن دوبعدی مستقل است و کپی فریم‌به‌فریمِ حرکت دوربین یا جزئیات گرافیکی رفرنس نیست.
