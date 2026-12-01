# AVA — آوا

**AVA** یک اپلیکیشن سوادآموزی فارسی برای کودکان ۴ تا ۷ سال است. هویت محصول **Living Garden** است: تجربه‌ای آرام، مهربان و مبتنی بر رشد تدریجی؛ با حفظ فارسی، راست‌به‌چپ، فونت محلی Vazirmatn و artwork اختصاصی پروژه.

> وضعیت فعلی: نسخهٔ توسعه‌ای Native **۰٫۶٫۱**. محتوا هنوز برای انتشار تأیید نشده و این مخزن ادعای آمادگی انتشار یا اثربخشی آموزشی ندارد.

## معماری مخزن

| مسیر | مسئولیت |
|---|---|
| `android/` | محصول اصلی؛ Kotlin و Jetpack Compose |
| `design/` | منبع canonical محتوا، متن‌ها، توکن‌ها، manifest و قراردادهای release |
| `public/` | منابع اصلی artwork و فونت برای generator و prototype |
| `cms/payload/` | prototype مستقل CMS؛ ابزار authoring/review، نه backend متصل به اپ |
| `src/` و تنظیمات Vite ریشه | prototype تاریخی React؛ محصول Native نیست و فعلاً برای build مرجع حفظ شده |
| `scripts/` | generatorها، validatorها، audit و ابزارهای تحویل |
| `harness/` | roadmap، dependencyها، playbookها و worklog |
| `docs/` | اسناد معماری، طراحی، پیشرفت، آزمون و تصمیم‌ها |
| `.agents/` | مهارت‌های عامل با نسخه و hash قفل‌شده |

منابع Android تولیدی‌اند؛ فایل‌های generated را دستی ویرایش نکنید. منبع Sync آن‌ها `scripts/sync-android-resources.py` است.

## شروع سریع

### پیش‌نیازها

- Python 3.12 برای audit و validatorها
- JDK 17، Android SDK Platform 35 و Build Tools 36.0.0 برای Native (AGP 9.3.1 و Gradle Wrapper 9.7.0)
- Node.js 24 برای prototype وب و CMS
- pnpm 11.25.0 برای CMS

### ممیزی کامل مخزن

از ریشه:

```bash
python -m pip install -r scripts/requirements.txt
python scripts/audit-project.py
```

### Native Android

از پوشهٔ `android/`:

```bash
./gradlew testDebugUnitTest lintDebug --no-daemon
```

این فرمان تست و lint را اجرا می‌کند؛ APK/AAB تولید یا تحویل نمی‌دهد. ساخت بسته فقط با درخواست صریح مالک مجاز است.

### Prototype وب تاریخی

از ریشه:

```bash
npm ci
npm run build
```

### CMS prototype

از `cms/payload/`:

```bash
pnpm install --frozen-lockfile
pnpm typecheck
pnpm test
pnpm build
```

برای اجرای محلی متصل به PostgreSQL و MinIO، راهنمای `cms/payload/README_FA.md` و فایل `.env.example` را ببینید. مقادیر نمونه را برای محیط واقعی استفاده نکنید.

## اعتبارسنجی خودکار

GitHub Actions در هر push به `main` و هر Pull Request هدف‌گرفته به `main` چهار مسیر مستقل را بررسی می‌کند:

1. قرارداد محتوا، منابع، مهارت‌ها، harness و اسناد
2. typecheck و build پروتوتایپ وب
3. تست‌های unit/Compose و lint اندروید
4. typecheck، تست و build پروژهٔ CMS

وابستگی‌ها با Dependabot برای npm، pnpm، Gradle و GitHub Actions پایش می‌شوند.

## مرزهای مهم پروژه

- اپ Android مستقیماً به Payload، PostgreSQL، S3 یا GraphQL وصل نمی‌شود.
- ورود فعلی mock است؛ SMS واقعی و دسترسی شبکه بدون تصمیم و مجوز صریح اضافه نمی‌شوند.
- محتوای آموزشی تا بازبینی متخصص با `approvedForRelease=false` باقی می‌ماند.
- صوت انسانی تا تکمیل بازبینی فنی/آموزشی و تحویل معتبر قابل انتشار نیست.
- QA دستگاه، دسترس‌پذیری و بازبینی انسانی با تست CI جایگزین نمی‌شوند.
- هیچ secret، credential یا دادهٔ شخصی وارد Git نشود؛ فایل‌های `.env` محلی ignore هستند و فقط `.env.example` قابل commit است.

## راهنمای توسعه

- قرارداد اصلی مهندسی و محصول: [AGENTS.md](AGENTS.md)
- نقشهٔ اسناد: [docs/README.md](docs/README.md)
- وضعیت و گیت‌های باز: [docs/PROGRESS_FA.md](docs/PROGRESS_FA.md)
- معماری و نقشهٔ پروژه: [docs/PROJECT_MAP_FA.md](docs/PROJECT_MAP_FA.md)
- ممیزی و پاک‌سازی مخزن: [docs/REPOSITORY_HYGIENE_AUDIT_FA.md](docs/REPOSITORY_HYGIENE_AUDIT_FA.md)
- وضعیت واقعی Native: [docs/NATIVE_VERIFICATION.json](docs/NATIVE_VERIFICATION.json)

