undefined

## ۸. ممیزی تکمیلی و اجرای فاز اول — ۲۰۲۶-۱۲-۰۱

این بخش snapshot جدید است؛ بخش‌های پیشین به‌عنوان تاریخچهٔ ممیزی حفظ شده‌اند.

### وضعیت ساختار و duplicateها

- درخت Git فعلی: **۵۳۵ entry**، شامل **۴۳۷ blob** و **۹۸ tree**؛ پاسخ recursive کامل و بدون truncation بود.
- **۱۷ گروه duplicate blob** وجود دارد: ۱۶ جفت تصویر/منبع که به‌صورت عمدی از `public/ava-assets` به drawableهای Android sync شده‌اند و یک جفت فونت Vazirmatn بین `public/fonts` و `android/app/src/main/res/font`. همهٔ این موارد خروجی generator هستند؛ هیچ‌کدام حذف نشدند.
- `metadata.json` ریشه حفظ شد: از اولین commit مخزن موجود است و metadata پلتفرمی Google AI Studio است؛ نبود import در کد به‌تنهایی دلیل کافی برای حذف نیست.
- `src/` و تنظیمات Vite حفظ شدند: build ریشه به آن‌ها وابسته است. build واقعی وب در CI موفق شد.
- `AvaUI.kt` و `ui/screens/Components.kt` تا پایان migration صفحه‌ها حفظ شدند. `DesignTokens.kt` و `AvaTokens.kt` نیز مسئولیت‌های متفاوت دارند.
- lockfileهای npm ریشه و pnpm در CMS مستقل باقی ماندند.
- بررسی مصرف اسکریپت‌ها، از جمله `strict_json.py`، مصرف‌کننده‌های واقعی در validatorها، migration، audit، docs یا harness نشان داد؛ اسکریپت حذف‌پذیرِ بدون مصرف‌کننده اثبات نشد.
- `PR #3` همچنان باز و merge‌نشده است؛ ۲۰ فایل را تغییر می‌دهد و با کامپوننت‌های Native، roadmap و audit هم‌پوشانی دارد. برای جلوگیری از مخلوط‌شدن فاز طراحی با repository hygiene، merge نشد.

### پیاده‌سازی‌های فاز اول

- workflow CI به چهار job مستقل گسترش یافت: audit/contract، build پروتوتایپ وب، Native tests/lint و CMS typecheck/tests/build.
- actionهای GitHub به نسل‌های سازگار با Node 24 ارتقا یافتند؛ JDK 17 و Android SDK 35 در job Native مشخص شدند.
- `README.md` ریشه برای معرفی معماری، وضعیت، راه‌اندازی و فرمان‌های معتبر اضافه شد.
- `.editorconfig` برای UTF-8، LF و newline نهایی اضافه شد؛ trailing whitespace در Markdown حفظ می‌شود تا line-breakهای مستندات آسیب نبینند.
- Dependabot برای GitHub Actions، npm ریشه، pnpm/NPM در CMS و Gradle اندروید تنظیم شد.
- `.gitignore` برای تمام فایل‌های `.env.*` به‌جز `.env.example`، پوشه‌های coverage و فایل‌های metadata سیستم‌عامل تقویت شد.
- خلاصهٔ JUnit به workflow افزوده شد تا اجرای بعدی تعداد تست واقعی، شکست، خطا و skip را از XML گزارش استخراج کند.
- وضعیت `PROJECT_STATE.md`، `PROGRESS_FA.md` و `NATIVE_VERIFICATION.json` با شواهد CI به‌روز شد.

### نتیجهٔ اجرای CI

اجرای [CI شمارهٔ 46612224736](https://github.com/MehdiGhouryani/AVA/actions/runs/46612224736) روی commit `1c9b8b35e426321ac58c5a443f42ad9ac03794a3` با نتیجهٔ کلی **success** تمام شد:

| Job | نتیجه |
|---|---|
| Audit، قراردادها، assetها و اسناد | موفق؛ docs checker با ۰ مشکل، ۷ تست Python پاس |
| Prototype وب | `npm ci` و `npm run build` موفق |
| Android Native | `testDebugUnitTest` و `lintDebug` هر دو `BUILD SUCCESSFUL` |
| Payload CMS | install frozen، typecheck، tests و build موفق |

در اجرای نخست، Gradle شمار JUnit را در خلاصهٔ job چاپ نکرد؛ عدد ۱۵۴ همچنان شمار test annotationهای موجود در سورس است، نه شمار اجرای اثبات‌شده. workflow اکنون گزارش شمار واقعی را در اجرای بعدی اضافه می‌کند. هیچ APK/AAB ساخته نشده است.

### محدودیت‌ها و گیت‌های خارج از فاز

- PostgreSQL/MinIO واقعی، upload خصوصی و signed download در integration test اجرا نشدند.
- QA گوشی/emulator، TalkBack، IME، عملکرد و بازبینی کودک/متخصص اجرا نشدند.
- گیت‌های human review، حقوق صوت و تأیید انتشار دست‌نخورده ماندند.
- در این مرحله کد محصول، محتوای canonical، artwork و design tokens تغییر نکردند؛ هویت Living Garden حفظ شد.

### یادداشت شفافیت تاریخچهٔ Git

در نخستین تلاش commit مربوط به workflow، tree بدون base tree ارسال شد و commit موقت `3914b6c15a4b4064349797ad2ae293154c0cc101` به‌اشتباه tree را حذف کرد. بلافاصله commit اصلاحی `1c9b8b35e426321ac58c5a443f42ad9ac03794a3` tree کامل baseline را بازیابی کرد و workflow را به‌روزرساند. مقایسهٔ tree نشان داد هر دو snapshot **۵۳۵ entry** دارند و تنها تفاوت نهایی، فایل `.github/workflows/repository-audit.yml` است. CI روی commit میانی شکست خورد؛ CI روی tree بازیابی‌شده با موفقیت کامل شد. این دو commit در تاریخچه باقی مانده‌اند؛ هیچ force-push یا بازنویسی تاریخچه انجام نشد.
