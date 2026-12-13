# وضعیت جاری پروژه AVA

**آخرین بازبینی:** ۲۰۲۶-۱۲-۱۳
**مخزن:** `MehdiGhouryani/AVA` · شاخهٔ اصلی: `main`

این فایل فقط snapshot عملیاتی کوتاه است. برای جزئیات و شواهد، اسناد canonical زیر را بخوانید؛ تاریخچهٔ آزمون‌ها در این فایل تکثیر نمی‌شود.

## هویت و منبع حقیقت

- محصول اصلی: اپ Native Android با Kotlin و Jetpack Compose در `android/`.
- `src/` و پیکربندی Vite در ریشه، پروتوتایپ تاریخی React هستند؛ آن‌ها را توسعه ندهید و صرفاً به دلیل تاریخی بودن حذف نکنید.
- محتوای canonical: `design/content.fa.json`؛ متن: `design/strings.fa.json`؛ رنگ‌ها: `design/design_tokens.json`؛ فهرست artwork: `design/assets.manifest.json`.
- منابع Android تولیدی‌اند؛ آن‌ها را دستی ویرایش نکنید. مرجع Sync: `scripts/sync-android-resources.py`.
- CMS در `cms/payload/` یک پروژهٔ مستقل است؛ اپ Android مستقیماً به CMS، PostgreSQL یا S3 وصل نمی‌شود.

## وضعیت قابل اتکا

- نسخهٔ Native: **۰٫۶٫۱** · versionCode **۱۶** · minSdk **۲۶** · targetSdk **۳۵**.
- دامنهٔ محتوای توسعه: ۱ سطح، ۳ واحد، ۶ درس، ۱۷ فعالیت، ۲ قصه و ۹ صفحه؛ `approvedForRelease=false`.
- تعداد تست‌های Native در سورس: **۱۶۲**.
- رشته‌های Android تولیدی: **۲۹۵**.
- آخرین CI سبز روی `main`: [run 49074564592](https://github.com/MehdiGhouryani/AVA/actions/runs/49074564592)، commit `a8183b7ef22cc8c6cb1156f97c0002f50c81769a`، تاریخ **۲۰۲۶-۱۲-۱۳**.
- آخرین اجرای Native روی main: **۱۶۲ تست واقعی، ۰ شکست، ۰ خطا، ۰ skip**؛ `testDebugUnitTest` و `lintDebug` هر دو در run 49074564592 موفق با AGP 9.3.1، Gradle 9.7.0، Kotlin داخلی AGP، Compose plugin 2.4.21، JDK 17، SDK Platform 35 و Build Tools 36.0.0.
- Sync منابع، audit/Harness، build وب و CMS typecheck/tests/build در همان run موفق‌اند.
- همان اجرا: audit مخزن، Sync منابع، build وب و CMS typecheck/test/build همگی موفق؛ هیچ APK/AAB ساخته نشد.
- Prototype وب: TypeScript 7.0.2، Vite 8 و `@vitejs/plugin-react` 6. CMS: Payload 3.92.1، Next 16.4.6، React 19.3.1، GraphQL 16.15.0، TypeScript 7.0.2، Vitest 5.1.2، `cross-env` 10.1.0 و pnpm 11.25.0.
- Android dependencies: DataStore 1.3.0؛ coroutines Android/test هر دو 1.11.0؛ Robolectric 4.18.1.
- CMS prototype: Payload، پنج collection و ۱۸ تست دامنه؛ اتصال واقعی DB/object storage هنوز اثبات نشده است.
- صوت انسانی تحویل‌شده: **صفر**؛ inventory شامل ۲۲ نیاز صوتی است.
- **گیت‌های انسانی همچنان بازند:** QA دستگاه/TalkBack، بازبینی آموزشی و حقوق صوت؛ موفقیت CI جایگزین آن‌ها نیست.

## گیت‌ها و کارهای باز

- `061-db-s3-integration`: طبق ADR-0004 برای بعد از v1 به‌تعویق افتاده و در roadmap `blocked` است؛ این task حذف یا completed نشده.
- `062-entry-auth-ui`: تکمیل شد؛ Journey در viewport 390×640dp و fontScale=1.3 موفق؛ منطق mock-auth/OTP دست‌نخورده.
- `062-home-learning-path`: تکمیل شد؛ مسیر باغ بر اساس hierarchy واقعی Level/Unit/Lesson گروه‌بندی شده.
- `062-lesson-details`: تکمیل شد؛ targetهای فعالیت پیش از شروع پنهان و خلاصهٔ نوع فعالیت حفظ شده؛ `062-learning-shell` اکنون `ready` است.
- `080-account-privacy-operations`: آماده در هارنس.
- بازبین آموزشی، حقوق صوت و QA دسترس‌پذیری/دستگاه، گیت انسانی‌اند و عامل خودکار حق بستن آن‌ها را ندارد.
- فازهای CMS و offline sync تا رفع dependencyهایشان مسدود می‌مانند.
- حساب واقعی/SMS، متن حقوقی تأییدشده، تأیید آموزشی و QA دستگاه از آمادگی انتشار مستقل‌اند.

## خلاصهٔ قواعد توسعه

این بخش فقط یادآوری وضعیت است؛ مرجع الزام‌آور قواعد سراسری `AGENTS.md` است و در صورت تفاوت، همان فایل حاکم است.

1. فارسی، RTL، Vazirmatn و artwork محلی هویت محصول‌اند؛ چهار شخصیت مجاز فقط آوا، خرگوش، سنجاب و روباه‌اند.
2. پنل والد، تبلیغ، پرداخت، خرید سکه، lives، streak تنبیهی و خطای قرمز اضافه نشود.
3. ورود فعلی mock تلفن/OTP است؛ سرویس پیامک واقعی یا دسترسی شبکه بدون تصمیم و مجوز صریح اضافه نشود.
4. شناسه‌های lesson/task/audio پایدارند؛ تغییر یا حذف آن‌ها migration و validator می‌خواهد.
5. UI فقط state/actions دریافت می‌کند؛ I/O و repository داخل Composable ممنوع است.
6. خروجی پیش‌فرض source-only است. APK/AAB فقط با درخواست صریح مالک ساخته می‌شود.
7. taskهای `blocked` یا `human_gate` را شروع یا دور نزنید؛ یک task آماده در هر چرخه، دقیقاً در `allowedPaths` خودش.
8. شواهد را فقط با نتیجهٔ واقعاً اجراشده به‌روزرسانی کنید؛ Robolectric جای QA دستگاه واقعی نیست.

## مسیر کار عامل‌ها

ابتدا `AGENTS.md`، `ZCODE.md`، وضعیت در `docs/PROGRESS_FA.md` و `harness/roadmap.json` را بخوانید. سپس:

```bash
python3 scripts/harness.py validate
python3 scripts/harness.py status
python3 scripts/harness.py next
```

فقط task آماده را مطابق playbook، `readFirst`، `allowedPaths`، acceptance و gateهای خودش اجرا کنید. نتیجهٔ واقعی در `harness/WORKLOG.md` ثبت شود.

## اسناد canonical

- وضعیت و پیشرفت/شواهد: `docs/PROGRESS_FA.md` و `docs/NATIVE_VERIFICATION.json`
- نقشهٔ اسناد و معماری: `docs/README.md` و `docs/PROJECT_MAP_FA.md`
- UX و طراحی: `docs/design/AVA_UX_DISCOVERY.md` و `docs/design/AVA_DESIGN_SYSTEM.md`
- قواعد عامل: `AGENTS.md`، `CLAUDE.md`، `ZCODE.md`
- فازها و قرارداد اجرا: `harness/roadmap.json` و `harness/phases/`
- سوابق اجرا: `harness/WORKLOG.md`

**مجوز شاخه:** مالک در این گفتگو Push مستقیم به `main` را برای پاک‌سازی و نگهداری مخزن مجاز کرده است. این مجوز به‌تنهایی مجوز تغییرات محصول، طراحی یا انتشار نیست؛ دامنهٔ هر کار جدید باید مطابق درخواست مالک باشد.


## چرخه ۰۶۰ — آغاز مرجع مادر و طراحی یکپارچه

- **تاریخ آغاز:** ۲۰۲۶-۱۲-۱۲
- **مجوز Git:** مالک صریحاً کار مستقیم روی `main` را برای محدوده پژوهش آموزشی، UX/UI، پاک‌سازی و پیاده‌سازی AVA تأیید کرد؛ این مجوز شامل ساخت APK/AAB یا جعل گیت انسانی نیست.
- **Baseline:** `main` در `1b5ce86770a8f3581f91b6e6d52c0aae184735fc`.
- **Task جاری:** `060-master-source` در وضعیت `in_progress`.
- **مرجع مادر:** `docs/AVA_MASTER_SOURCE_FA.md`.
- **ترتیب taskهای بعدی:** پژوهش سوادآموزی فارسی → مشخصات درس/فعالیت → UX آموزشی → پاک‌سازی کنترل‌شده → برنامه برش‌های پیاده‌سازی.
- **قید:** هیچ محتوای draft به `approvedForRelease=true` تغییر نمی‌کند؛ فایل تاریخی یا generated بدون اثبات وابستگی حذف نمی‌شود.
- **شواهد:** CI مبنا `46656018274` روی همان commit موفق بود؛ اجرای gateهای task جدید هنوز انجام/تأیید نشده است.


## وضعیت چرخه ۰۶۰ — پژوهش سوادآموزی فارسی

- `060-master-source`: completed؛ Commit `61a552327cc8d108125554bd24d82d818f40a9de` و CI run `48924137939` با چهار job موفق.
- `060-curriculum-research`: in_progress؛ پژوهش منابع اولیه و ممیزی طرح ۱۰ واحدی در حال انجام.
- Baseline main در شروع پژوهش: `61a552327cc8d108125554bd24d82d818f40a9de`.
- محتوای canonical همچنان `0.6.1-dev.1` و `approvedForRelease=false` است.
- هیچ تغییر محتوای آموزشی/شناسه/کد در این مرحله مجاز نشده است.


## وضعیت جاری چرخه ۰۶۰ — ۲۰۲۶-۱۲-۱۲

- `060-master-source`: completed.
- `060-curriculum-research`: completed.
- `060-curriculum-specs`: completed؛ ۴۴ درس/۱۶۷ فعالیت مستند شده‌اند.
- `060-learning-ux`: completed؛ UX مسیر یادگیری، stateها، wireframeها و conformance ثبت شده‌اند. آزمون کودک و QA دستگاه همچنان human gate هستند.
- `060-repository-hygiene`: completed؛ ممیزی ۵۴۹ entry و ۱۸ گروه mirror انجام شد؛ هیچ حذف/جابجایی غیرموجهی انجام نشد.
- `060-implementation-plan`: in_progress؛ برنامهٔ برش‌های کدنویسی و ترتیب gateها در حال تدوین است.
- آخرین CI کامل: [run 48928540858](https://github.com/MehdiGhouryani/AVA/actions/runs/48928540858) — چهار job موفق؛ ۱۵۶ Native tests، صفر failure/error/skip و lint موفق.
- تعداد artwork در manifest: ۱۷؛ به‌علاوهٔ فونت Vazirmatn. محتوا همچنان `approvedForRelease=false`.


## مسیر یادگیری گروه‌بندی‌شده — ۲۰۲۶-۱۲-۱۲

- Task `062-home-learning-path`: `in_progress`؛ پیاده‌سازی روی `main` در commit `ee3b330da4759bf92e09f1fca1e125430e02b4e9`.
- Home از hierarchy موجود `ContentSnapshot.levels → units → lessons` استفاده می‌کند؛ seed فعلی ۳ واحد/۶ درس است، نه ۱۰/۴۴.
- دو تست تازه در سورس افزوده شده‌اند؛ تعداد annotationهای Native اکنون ۱۵۸ است. اجرای موفق این دو تست هنوز تأیید نشده.
- CI run `48977194538` به دو علت شکست خورد: snapshot تعداد تست در این فایل عقب بود (۱۵۶ در برابر ۱۵۸ سورس) و label ترجمه‌شده در lambda غیر-Composable مربوط به semantics فراخوانی شده بود.
- snapshot به ۱۵۸ اصلاح شد و labelهای accessibility پیش از ورود به semantics محاسبه می‌شوند؛ CI اصلاحی هنوز اجرا نشده است.


## تکمیل task 062-home-learning-path — ۲۰۲۶-۱۲-۱۲

- Commit نهایی task: `e2e78efe844d98363e3ab4a21cb733d394ba4365`.
- CI run `48978118187`: هر چهار job موفق؛ Native **۱۵۸ تست، ۰ شکست، ۰ خطا، ۰ skip**؛ lint موفق؛ repository audit/Harness، web build و Payload CMS typecheck/tests/build موفق.
- Home اکنون Level → Unit → Lesson را به گروه‌های واحدی تبدیل می‌کند؛ واحد جاری باز، واحدهای کامل جمع و قابل بازکردن، و واحدهای بعدی خلاصه و قفل‌شده‌اند.
- منطق unlock/resume، stable IDs، reducer، progress و محتوای canonical حفظ شدند.
- Seed واقعی هنوز ۱ سطح، ۳ واحد، ۶ درس و ۱۷ فعالیت است؛ UI محتوای ساختگی ۱۰ واحد/۴۴ درس نشان نمی‌دهد.
- دو تست جدید Progression/Journey به مجموعه افزوده شد؛ ۱۵۸ تست روی CI واقعی موفق‌اند.
- task بعدی `062-lesson-details` اکنون `ready` است.
- QA دستگاه واقعی/TalkBack و مشاهده کودک انجام نشده‌اند؛ این human gates باز می‌مانند.


## تکمیل task 062-lesson-details — ۲۰۲۶-۱۲-۱۲

- Commit: `e970a8758da26721caed810c3b75a23f37a495c4`.
- CI run `48979217568`: هر چهار job موفق؛ Native ۱۵۸ تست، ۰ شکست، ۰ خطا، ۰ skip؛ lint موفق؛ audit/Harness، web build و CMS typecheck/tests/build موفق.
- Preview هدف هر task از LessonDetails حذف شد؛ هدف و عنوان درس، تعداد/تنوع فعالیت، resume/replay و CTA حفظ شدند.
- Compact breakpoint جزئیات درس اکنون width<360dp، height<640dp یا fontScale>1.15 است.
- Regression در viewport ۳۲۰×۵۶۰dp و fontScale=1.3 تأیید می‌کند targetهای درس قبل از شروع نمایش داده نمی‌شوند.
- task بعدی `062-learning-shell` اکنون `ready` است؛ QA دستگاه/TalkBack و child review همچنان human gates هستند.


## تکمیل task 062-learning-shell — ۲۰۲۶-۱۲-۱۳

- دکمهٔ اصلیِ خروج از تمرین «ادامهٔ تمرین» است؛ بازگشت به باغ یا مرور کنش فرعی است.
- آزمون‌ها حالت جمع‌وجور ۳۲۰×۵۶۰dp، فونت ۱٫۵، حفظ task/session پس از لغو و هر دو دکمهٔ خروج را پوشش می‌دهند.
- [CI 49029390918](https://github.com/MehdiGhouryani/AVA/actions/runs/49029390918) روی `3122494`: هر چهار job موفق، ۱۶۱ تست Native بدون شکست/خطا/skip و lint موفق.
- task بعدی `062-visual-choice-renderers` آماده است. هیچ محتوایی برای انتشار تأیید نشد؛ QA دستگاه و مشاهدهٔ کودک همچنان بازند.

### تکمیل بازی دیداری نشانه‌ها / نقطه‌ها — ۲۰۲۶-۱۲-۱۳

- `062-visual-choice-renderers` تکمیل شد. نویسه‌ها با خودِ شکل و نقطه‌هایشان مقایسه می‌شوند: نمونه و گزینهٔ DotFamily هم‌اندازه‌اند، انتخاب‌ها فضای لمس ۶۴dp دارند و در صفحهٔ کوچک عمودی می‌شوند.
- [CI 49074564592](https://github.com/MehdiGhouryani/AVA/actions/runs/49074564592) روی `a8183b7`: هر چهار job موفق؛ ۱۶۲ تست Native (صفر شکست/خطا/skip) و lint پاس شدند.
- بخش شنیداری و ساخت واژه منتظر بازبینی آموزشی‌اند. فقط کار مستقل حریم خصوصی می‌تواند بدون تغییر ورود آزمایشی جلو برود. QA دستگاه، صدا و تأیید انتشار همچنان بازند.
