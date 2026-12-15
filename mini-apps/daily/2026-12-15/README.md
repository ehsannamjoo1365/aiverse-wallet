# Public Address Hygiene Coach

**تاریخ طرح:** 2026-12-15  
**وضعیت:** ایده و مشخصات پیشنهادی؛ هنوز کد MVP، تست یا استقرار انجام نشده است.

## مسئله و ارزش پیشنهادی
کاربر watch-only برای هر آدرس عمومی نیاز دارد شبکه، برچسب و یادداشت را درست و امن مدیریت کند؛ پروژه فعلی فقط قالب پایه را بررسی می‌کند و موجودی زنجیره‌ای ندارد.

راهنمای مرحله‌ای برای تمیزسازی دفترچه آدرس: نوع شبکه، برچسب، یادداشت، هشدار قالب نامعتبر و توصیه‌های حفظ حریم خصوصی؛ همه‌چیز محلی و بدون اتصال زنجیره.

## مخاطب و سن مناسب
۱۸+؛ ابزار آموزشی مالی، بدون جمع‌آوری کلید یا seed

## تحقیق بازار و رقبا
بازار watch-only و ابزارهای portfolio tracker رقابتی است: CoinGecko توضیح می‌دهد ردیابی آدرس عمومی بدون اتصال/امضا ممکن است؛ Coldhold نمونه رایگان watch-only چندشبکه‌ای است. این پروژه نباید ادعای هم‌سطح آن‌ها کند، چون هنوز chain lookup ندارد.

**رقبا:** CoinGecko Wallet Tracking؛ Coldhold؛ CoinMarketCap Portfolio. مزیت پیشنهادی: آموزش و نظم‌دهی محلی فارسی، نه portfolio valuation.

## جریان صفحات و UX
صفحه معرفی محدودیت‌ها → انتخاب شبکه → افزودن آدرس عمومی → بررسی قالب پایه → برچسب/یادداشت → چک‌لیست امنیت → خروجی محلی/حذف داده.

## ویژگی‌های MVP و مرزبندی قابلیت‌ها
فقط UI و اعتبارسنجی پایه موجود؛ ایده توسعه: چک‌لیست آموزشی، فیلتر و برچسب محلی، هشدار روشن درباره نبود checksum و on-chain data. هیچ API explorer در MVP.

## مدل درآمد و قیمت‌گذاری
نسخه پایه رایگان؛ بعداً فروش سازمانی/white-label یا پشتیبانی آموزشی فقط پس از بررسی قانونی و تقاضا. پرداخت در محصول فعلاً غیرفعال؛ درآمد نزدیک‌مدت قابل اتکا نیست.

## هزینه، ریسک و حریم خصوصی
هزینه ساخت پایین تا متوسط؛ بدون API بیرونی. ریسک اصلی افشای فهرست آدرس‌ها در localStorage و برداشت اشتباه از اعتبارسنجی.

## معیارهای موفقیت
تکمیل وظیفه ثبت/برچسب‌گذاری؛ نرخ خطای قالب؛ نرخ خروج در هشدارهای امنیت؛ صفر جمع‌آوری seed/private key.

## مشخصات فنی و معماری
Static HTML/JS؛ localStorage فقط؛ بدون backend و بدون RPC. تست address-validation موجود باید گسترش یابد؛ تست حریم خصوصی و export/delete لازم.

## دیتابیس و API
بدون DB سرور؛ schema محلی {id,network,publicAddress,label,tag,createdAt}. API ندارد.

## نقشه راه
روز ۱: UX محدودیت‌ها و هشدار؛ روز ۲–۳: تست قالب و فیلتر؛ روز ۴: بررسی دسترس‌پذیری و export/delete؛ روز ۵: تست امنیتی. عدم افزودن زنجیره تا طراحی جداگانه.

## منابع تحقیق
- Sprout Social, 2026 Social Media Content Strategy Report: https://sproutsocial.com/insights/data/2026-social-media-content-strategy-report/
- Telegram Mini Apps Terms: https://telegram.org/tos/mini-apps
- Telegram Bot Features and Monetization: https://core.telegram.org/bots/features/
- Telegram Stars payments for digital goods: https://core.telegram.org/bots/payments-stars
- CoinGecko wallet tracking explainer: https://www.coingecko.com/learn/coingecko-wallet-tracking
- Coldhold watch-only product: https://coldhold.app/about/

منابع عمومی بالا فقط برای جهت‌دهی به مسئله/رقابت استفاده شده‌اند؛ آمار بازار اختصاصی، willingness-to-pay و تبدیل فروش هنوز اندازه‌گیری نشده و باید با مصاحبه و pilot بدون هزینه بررسی شود.

## محدودیت اجرا
هیچ secret یا داده حساس لازم نیست. هیچ تراکنش، درگاه، خرید، اشتراک، deploy یا انتشار انجام نشده است. هر پرداخت دیجیتال درون Telegram باید با سیاست رسمی Stars تطبیق داده شود. این سند ادعای قابلیت پیاده‌سازی‌شده ندارد.
