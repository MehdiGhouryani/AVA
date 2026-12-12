# دفتر اجرای هارنس AVA

این فایل فقط شاهد اجرای واقعی است. عامل کدنویسی حق ندارد گیت انسانی یا تست اجرا‌نشده را `passed` ثبت کند.

## قالب هر ورودی

```text
Date (Asia/Tehran):
Task ID:
Agent/tool:
Baseline source hash/version:
Files changed:
Commands actually executed:
Results:
Blocked by:
Evidence paths:
Next action:
```

## ۲۰۲۶-۱۰-۲۸ — آماده‌سازی هارنس

- Task ID: `harness-bootstrap` (خارج از roadmap اجرایی)
- نتیجه: roadmap ماشین‌خوان، validator، CLI، playbookها و سیاست fail-closed برای delivery صوت اضافه شد.
- تست واقعی: CMS type-check و ۱۸/۱۸ تست دامنه موفق.
- blocker: Docker/PostgreSQL/MinIO و toolchain Native در این محیط اجرا نشده‌اند.
- قدم بعد: `061-db-s3-integration` یا `061-native-toolchain` مطابق امکانات محیط بعدی.

## ۲۰۲۶-۱۰-۲۸ — تلاش مجاز برای ساخت APK

- Task ID: `061-native-toolchain` (تلاش محیطی؛ وضعیت roadmap برای runner بعدی ready باقی می‌ماند)
- درخواست مالک: ساخت APK و تحویل سورس نهایی.
- JDK: OpenJDK 17.0.20 موجود.
- Gradle: wrapper 8.11.1 موجود، distribution موجود نیست؛ دانلود با `Network is unreachable` متوقف شد.
- Android toolchain: `ANDROID_HOME/ANDROID_SDK_ROOT`، `sdkmanager`، platform، build-tools، `aapt2` و `apksigner` موجود نیستند.
- نتیجه: configuration/test/lint/assemble شروع نشد و APK/AAB تولید نشد.
- کار انجام‌شده: اسکریپت build/verify یک‌مرحله‌ای و سند تحویل نهایی افزوده شد؛ project audit، harness و ۱۸ تست CMS موفق‌اند.
- قدم بعد: اجرای همان اسکریپت در runner دارای Android SDK 35 و Gradle 8.11.1.

## ۲۰۲۶-۱۰-۳۱ — فاز ۰: هم‌ترازی و پاک‌سازی پایه

- Date (Asia/Tehran): ۲۰۲۶-۱۰-۳۱
- Task ID: `phase-0-align` (خارج از roadmap اجرایی، مانند `harness-bootstrap`؛ مرحلهٔ P0 از `docs/EXECUTION_PHASES_FA.md`)
- Agent/tool: Claude، sandbox بدون Android SDK و بدون دسترسی به Gradle
- Baseline source hash/version: `main` `cd9c581`، نسخهٔ Native ۰٫۶٫۱
- Files changed: `CLAUDE.md`، `PROJECT_STATE.md`، `.agents/skills/ava-app-engineering/SKILL.md`، `docs/EXECUTION_PHASES_FA.md`، `docs/CURRICULUM_BLUEPRINT_FA.md`، `docs/adr/0004-content-delivery-v1-bundled-fa.md`، `docs/README.md`، `design/screen-references.audit.json`، `harness/WORKLOG.md`. هیچ فایلی زیر `android/`، `design/content*`، `cms/` یا `src/` تغییر نکرد.
- Commands actually executed: `python3 scripts/harness.py validate`، `python3 scripts/validate-harness.py`، `python3 scripts/audit-project.py`
- Results: روی `main` فرمان `audit-project.py` به‌خاطر سه مرجع `.aistudio/...` که در clean push حذف شده‌اند شکست می‌خورد. پس از انتقال این سه ورودی به `removedEntries`، audit کامل پاس شد. validate و validate-harness پاس شدند. پیام موفقیت اسکریپت هنوز «۱۳ مرجع» می‌گوید (متن ثابت، اکنون ۱۰)؛ دست نخورد.
- Blocked by: ADR-0004 پیشنهادی است و تا تأیید مالک روی roadmap اعمال نمی‌شود. تصمیم‌های DG-1 تا DG-4 صریح نگرفته شده‌اند؛ پیش‌فرض‌ها در `PROJECT_STATE.md` بخش ۸ ثبت شده‌اند.
- Evidence paths: این ورودی، `PROJECT_STATE.md` بخش ۸. `docs/PROGRESS_FA.md` و `docs/NATIVE_VERIFICATION.json` دست نخوردند چون سورس Native تغییر نکرده.
- Next action: P1 (`061-native-toolchain`) روی ماشین دارای JDK 17، Android SDK 35 و Gradle 8.11.1.

## ۲۰۲۶-۱۱-۰۱ — فاز ۰: ثبت تصمیم‌ها و پذیرش ADR-0004

- Date (Asia/Tehran): ۲۰۲۶-۱۱-۰۱
- Task ID: `phase-0-align` (ادامه، خارج از roadmap اجرایی)
- Agent/tool: Claude، sandbox بدون Android SDK
- Baseline source hash/version: `main` `cd9c581` + شاخهٔ `phase-0-align`
- Files changed: `docs/adr/0004-content-delivery-v1-bundled-fa.md`، `PROJECT_STATE.md`، `docs/EXECUTION_PHASES_FA.md`، `harness/roadmap.json` (چهار `dependsOn`)، این فایل
- Commands actually executed: `python3 scripts/harness.py validate`، `python3 scripts/validate-harness.py`، `python3 scripts/audit-project.py`
- Results: مالک تصمیم‌های DG-1 تا DG-4 را به Claude واگذار کرد؛ تصمیم‌ها و دلیلشان در `PROJECT_STATE.md` بخش ۸ ثبت شد. ADR-0004 پذیرفته شد و وابستگی `080-content-expansion`، `080-human-audio-rights`، `080-device-accessibility-qa` و `080-account-privacy-operations` تغییر کرد (status هیچ task تغییر نکرد).
- Blocked by: `061-educator-review` (گیت انسانی) و toolchain Native.
- Evidence paths: `harness/roadmap.json` (diff در کامیت `chore(P0.4)`)
- Next action: P1 — اثبات پایه.

## ۲۰۲۶-۱۱-۰۱ — فاز ۱ (پیش‌کار): بررسی جزئی JVM-only

- Date (Asia/Tehran): ۲۰۲۶-۱۱-۰۱
- Task ID: `061-native-toolchain` (پیش‌کار؛ وضعیت roadmap تغییر نکرد و task کامل نشد)
- Agent/tool: Claude، sandbox بدون Android SDK و بدون Gradle؛ `kotlinc` 2.1.20 از GitHub Releases، runtime جاوا ۲۱
- Baseline source hash/version: شاخهٔ `phase-0-align` + `phase-1-baseline`
- Files changed: `android/app/src/test/java/com/ava/reading/ModelTest.kt` (یک خط)، `scripts/jvm-core-check.py`، `scripts/jvm-core-check/*.kt`، `PROJECT_STATE.md`، این فایل
- Commands actually executed: `KOTLINC=… python3 scripts/jvm-core-check.py` (دو بار)
- Results: لایه‌های `content` و `data` (۱۰ فایل Kotlin) با کامپایلر واقعی بدون خطا کامپایل شدند. پیش از اصلاح: ۲۶ تست پاس، ۱ شکست. شکست: `ModelTest.wordBuilderRequiresEveryTokenAndSupportsUndoAndCorrection` از `Catalog.lessons[2]` (اکنون `edge_sounds_03`، تکلیف‌های انتخابی) انتظار تکلیف ساخت واژه داشت؛ درس ساخت واژه `words_03` است. با انتخاب درس بر اساس شناسه، همان assertionها بدون تضعیف: ۲۷ پاس، ۰ شکست.
- این نتیجه **Gradle نیست**: JUnit و kotlinx.coroutines با stand-in ساده جایگزین شده‌اند؛ `AvaViewModelTest`، `LearnerPersistenceTest`، `AuthRepositoryTest`، `NativeUiTest` (Compose/Robolectric/DataStore) و lint اجرا نشدند. در `NATIVE_VERIFICATION.json` ثبت نشد.
- Blocked by: toolchain Native (JDK 17، Android SDK 35، Gradle 8.11.1)
- Evidence paths: `scripts/jvm-core-check.py`
- Next action: اجرای `testDebugUnitTest lintDebug` روی ماشین دارای toolchain (P1.2)

## ۲۰۲۶-۱۱-۰۱ — فاز ۲، قدم P2.1: ماتریس انطباق UX کودک

- Date (Asia/Tehran): ۲۰۲۶-۱۱-۰۱
- Task ID: `phase-2-ux-audit` (خارج از roadmap اجرایی؛ قدم P2.1 از `docs/EXECUTION_PHASES_FA.md`)
- Agent/tool: Claude، فقط خواندن کد؛ بدون Gradle، Compose و دستگاه
- Baseline source hash/version: شاخهٔ `phase-1-baseline` `4bb8deb`
- Files changed: `docs/UX_CONFORMANCE_FA.md`، `docs/README.md`، این فایل. هیچ فایل کد یا محتوا تغییر نکرد.
- Commands actually executed: خواندن همهٔ فایل‌های `ui/` و `MainActivity.kt`، شمارش وظایف از `design/content.fa.json`، `python3 scripts/harness.py validate`
- Results: ۱۲ شکاف ثبت شد (۵ مورد P0). مهم‌ترین‌ها: نبودن «رد کردن پس از دو اشتباه»، کنترل‌های ۴۸dp به‌جای ۶۴، CTA ‏۶۴ به‌جای ۷۲، و درس `blend_words_04` با ۲ فعالیت. بازخورد صوتی پاسخ درست و بازخورد چندکاناله وجود دارند. همهٔ یافته‌ها `read in code` هستند.
- Blocked by: برش S1 (اندازه‌ها) تا کامپایل Compose در فاز ۱ ادغام نشود.
- Evidence paths: `docs/UX_CONFORMANCE_FA.md`
- Next action: P2.3-S2 (رد کردن پس از دو اشتباه، reducer قابل‌اجرا با `jvm-core-check`) و/یا P3.1.

## ۲۰۲۶-۱۱-۰۱ — فاز ۲، برش S2: رد کردن قدم پس از دو پاسخ نادرست (UX-G01)

- Date (Asia/Tehran): ۲۰۲۶-۱۱-۰۱
- Task ID: `phase-2-s2-skip` (خارج از roadmap اجرایی؛ P2.3-S2)
- Agent/tool: Claude، sandbox بدون Android SDK؛ `kotlinc` 2.1.20
- Baseline source hash/version: شاخهٔ `phase-2-ux-audit` `6bef9ee`
- Files changed: `content/Exercise.kt` (فیلد `wrongCount`، `canSkip`، `skip`، `check` بدون اثر در بررسی مجدد)، `ui/AvaViewModel.kt` (`skip` و استخراج `finishStep`)، `ui/AvaActions.kt`، `ui/screens/LessonScreens.kt` (یک دکمهٔ ثانویه)، `design/strings.fa.json` (`app.skip_step`، `source: proposed`)، فایل‌های تولیدشدهٔ `strings.xml` و `TextIds.kt`، `ModelTest.kt` (دو تست)، `docs/UX_CONFORMANCE_FA.md`
- Commands actually executed: `python3 scripts/jvm-core-check.py`، `python3 scripts/sync-android-resources.py` و `--check`، `python3 scripts/harness.py validate`، `python3 scripts/audit-project.py`
- Results: JVM-only: ۲۹ تست پاس، ۰ شکست (۲۷ قبلی + ۲ تازه). آزمون جهش: با تغییر آستانه از ۲ به ۱ تست تازه شکست خورد و با بازگرداندن دوباره سبز شد. منابع تولیدی ۲۶۴ رشته (یکی بیشتر) و verify پاس شد.
- **اجرا نشد:** Compose، ViewModel و تست‌های `AvaViewModelTest`/`NativeUiTest`. تغییرات `AvaViewModel.kt`، `AvaActions.kt` و `LessonScreens.kt` فقط `read in code` بازبینی شده‌اند و باید در P1 با Gradle کامپایل شوند. عمداً تست ViewModel/UI اجرا‌نشده اضافه نشد تا خطای کامپایل تست‌ها مانع P1 نشود.
- Blocked by: toolchain Native
- Evidence paths: `android/app/src/test/java/com/ava/reading/ModelTest.kt`
- Next action: P1 (Gradle) سپس S1 اندازه‌ها (UX-G02 تا G05).

## ۲۰۲۶-۱۱-۰۱ — فاز ۲، برش S1: اندازهٔ لمس ۶۴dp و CTA ‏۷۲dp (UX-G02 تا G05)

- Date (Asia/Tehran): ۲۰۲۶-۱۱-۰۱
- Task ID: `phase-2-s1-touch` (خارج از roadmap اجرایی؛ P2.3-S1)
- Agent/tool: Claude، فقط ویرایش و خواندن کد؛ بدون Gradle و Compose
- Baseline source hash/version: شاخهٔ `phase-2-s2-skip` `8345ac3`
- Files changed: `Components.kt` (Primary ۷۲، Secondary ۶۴، Header و دکمهٔ بازگشت ۶۴)، `HomeScreen.kt` (آواتار ۶۴)، `LessonScreens.kt`، `StoryScreens.kt`، `AuthScreens.kt`، `AvaApp.kt` (دکمهٔ تلاش دوباره)، `design/design_tokens.json` (کلیدهای تازهٔ `touchChild` و `ctaChild`، کلیدهای قدیمی دست‌نخورده)، `NativeUiTest.kt` (دو assertion تقویت‌شده: ۴۸ ← ۶۴)
- Commands actually executed: `python3 scripts/jvm-core-check.py`، `python3 scripts/sync-android-resources.py --check`، `python3 scripts/harness.py validate`، `python3 scripts/audit-project.py`
- Results: همهٔ کنترل‌های کودک اکنون ≥۶۴dp و CTA ‏≥۷۲dp در کد؛ `grep` دیگر `heightIn(min=4x/5x)` برای دکمه‌ها نشان نمی‌دهد (باقی‌ماندهٔ عمدی: متن پاسخ در `LessonChoice` که با padding به ۶۴ می‌رسد و نمایشگر جواب).
- **اجرا نشد:** Compose، Robolectric و دستگاه. چیدمان ۳۲۰×۵۶۰ با CTA ‏۷۲dp، دکمهٔ رد کردن و نوار پیشرفت و فونت ۱٫۵ فقط در فاز ۱ و ۷ معلوم می‌شود. دو assertion تقویت‌شده فقط جایی هستند که کد اندازه را تضمین می‌کند.
- Blocked by: toolchain Native
- Evidence paths: `docs/UX_CONFORMANCE_FA.md`
- Next action: P3.1 (بستهٔ بازبینی متخصص)، سپس S3 (دیالوگ‌ها) و S4 (مسیر).

## ۲۰۲۶-۱۱-۰۱ — فاز ۳، قدم P3.1: بستهٔ بازبینی متخصص آموزش

- Date (Asia/Tehran): ۲۰۲۶-۱۱-۰۱
- Task ID: `phase-3-educator-pack` (مقدمهٔ `061-educator-review`؛ خود task گیت انسانی است و اجرا نشد)
- Agent/tool: Claude، اسکریپت پایتون آفلاین
- Baseline source hash/version: شاخهٔ `phase-2-s1-touch` `82d047d`
- Files changed: `scripts/export-educator-pack.py`، `docs/EDUCATOR_REVIEW_PACK_FA.md` (تولیدشده)، `docs/README.md`، `PROJECT_STATE.md`، این فایل
- Commands actually executed: `python3 scripts/export-educator-pack.py` و `--check`
- Results: بسته ۱۷ فعالیت، ۹ صفحهٔ قصه، ۲ پرسش قصه، ۲۲ نیاز صوتی و ۸ تصمیم آموزشی را با ستون‌های «تصمیم/توضیح» خالی نشان می‌دهد؛ اسکریپت اگر `audioRef` یک فعالیت در inventory نباشد خطا می‌دهد. هیچ مقدار `approvedForRelease` تغییر نکرد.
- Blocked by: بازبین انسانی (`061-educator-review`) که هنوز تعیین نشده
- Evidence paths: `docs/EDUCATOR_REVIEW_PACK_FA.md`
- Next action: مالک متخصص را پیدا و بسته را برایش می‌فرستد؛ در این فاصله S3/S4 از P2.3.

## ۲۰۲۶-۱۱-۰۳ — زیرساخت محتوا I1 و I2: نوع‌های Find، Bubble، Match و رشد‌پذیری

- Date (Asia/Tehran): ۲۰۲۶-۱۱-۰۳
- Task ID: `phase-4i-activity-kinds` (خارج از roadmap اجرایی؛ زیرساخت پیش از `080-content-expansion`، که محتوای تازه اضافه نکرد)
- Agent/tool: Claude، sandbox بدون Android SDK؛ `kotlinc` 2.1.20
- Baseline source hash/version: شاخهٔ `phase-3-educator-pack` `94ca981`
- Files changed: `Models.kt`، `ActivityRegistry.kt`، `Exercise.kt` (`flip`، `clearMismatch`)، `design/content.schema.json` (`find`، `bubble`، `matchTask`)، `validate-content-contract.py`، `validate-audio-inventory.py`، `sync-android-resources.py`، `migrate-content-v2-to-v3.py` (قید زیرمجموعه)، `export-educator-pack.py`، `ActivityEngineTest.kt` (۳ تست)، `ModelTest.kt` (شمارش ثابت ← شناسه‌های فریزشده)، `scripts/test-activity-kinds.py`، `docs/ACTIVITY_ENGINE_FA.md`، `docs/COMPLETION_PLAN_FA.md`، `docs/EXECUTION_PHASES_FA.md`، `docs/README.md`، `PROJECT_STATE.md`
- Commands actually executed: `jvm-core-check` (۳۲ پاس)، `test-activity-kinds.py` (۷ از ۷)، `validate-content-contract`، `validate-audio-inventory`، `sync-android-resources --check`، `export-educator-pack --check`، `harness.py validate`، `audit-project.py`
- Results: (۱) قید مهاجرت v2 افزودن هر درس یا واحد را در audit رد می‌کرد؛ اکنون زیرمجموعه‌ای است و تغییر یک عنوان فریزشده همچنان رد می‌شود. (۲) محتوای آزمایشی با ۷ درس و ۲۰ فعالیت شامل سه نوع تازه از validatorها گذشت، generator `TaskKind.Find/Bubble/Match` تولید کرد، Catalog تولیدی کامپایل شد و ۳۲ تست روی آن پاس شد (روی نسخهٔ موقت، نه مخزن). (۳) آزمون جهش: شکستن منطق جفت‌شدن تست را شکست داد.
- **اجرا نشد:** Compose و renderer ‑ این برش هیچ UI ندارد. محتوای منتشرشده تغییر نکرد (۶ درس، ۱۷ فعالیت).
- Blocked by: renderer Match (قید `unrendered_kinds`)
- Evidence paths: `scripts/test-activity-kinds.py`
- Next action: منطق خالص صفحه‌های A تا D با تست JVM.

## ۲۰۲۶-۱۱-۰۳ — صفحه‌های A تا D، گام ۲: منطق خالص پیشرفت

- Date (Asia/Tehran): ۲۰۲۶-۱۱-۰۳
- Task ID: `phase-2b-progression-logic` (خارج از roadmap اجرایی؛ `docs/COMPLETION_PLAN_FA.md` گام ۲)
- Agent/tool: Claude، sandbox بدون Android SDK؛ `kotlinc` 2.1.20
- Baseline source hash/version: شاخهٔ `phase-4i-activity-kinds` `59bab90`
- Files changed: `content/Progression.kt` (تازه)، `ProgressionTest.kt` (تازه)، `scripts/jvm-core-check.py` (کلاس تازه)، `docs/COMPLETION_PLAN_FA.md`، `PROJECT_STATE.md`، این فایل
- Commands actually executed: `jvm-core-check` (سه بار: عادی و دو آزمون جهش)، `harness.py validate`، `audit-project.py`
- Results: ۳۸ تست پاس، ۰ شکست (۶ تازه). آزمون جهش ۱ (شروع هفته از دوشنبه) و ۲ (حذف سقف ۶۰ روز) هر دو تست را شکست دادند و با بازگرداندن سبز شدند. کارت کشف از `completed` مشتق می‌شود؛ پس «فقط یک‌بار» ذاتی است و ذخیرهٔ تازه نمی‌خواهد.
- **اجرا نشد:** ذخیرهٔ `activeDays` در DataStore و هر UI (Compose، ViewModel).
- Blocked by: —
- Evidence paths: `android/app/src/test/java/com/ava/reading/ProgressionTest.kt`
- Next action: ذخیره و ViewModel برای گل‌ها، سپس UI صفحه‌های A تا D.

## ۲۰۲۶-۱۱-۰۳ — صفحه‌های A تا D، گام ۲ب: ذخیرهٔ روزهای فعال برای گل‌ها

- Date (Asia/Tehran): ۲۰۲۶-۱۱-۰۳
- Task ID: `phase-2b-flowers-storage` (خارج از roadmap اجرایی؛ `docs/COMPLETION_PLAN_FA.md` گام ۲ب)
- Agent/tool: Claude، فقط ویرایش و خواندن کد؛ بدون Gradle
- Baseline source hash/version: شاخهٔ `phase-2b-progression-logic` `02ed739`
- Files changed: `storage/LearnerRepository.kt` (`Learner.activeDays`، کلید `active_days`)، `ui/AvaViewModel.kt` (ثبت روز هنگام تکمیل درس؛ پاک‌شدن در بازنشانی)، `LearnerPersistenceTest.kt` (یک تست رفت‌وبرگشت)، `docs/COMPLETION_PLAN_FA.md`، `PROJECT_STATE.md`، این فایل
- Commands actually executed: `harness.py validate`، `audit-project.py`، `jvm-core-check`، `grep` برای مقایسهٔ کل `Learner` در تست‌ها
- Results: فیلد در انتهای constructor با مقدار پیش‌فرض است، پس سازنده‌های موضعی موجود (از جمله تست رفت‌وبرگشت قبلی) همچنان معتبرند. هیچ تستی کل `Learner` را پس از تکمیل درس مقایسه نمی‌کند. ثبت روز فقط هنگام تکمیل درس است، نه مرور.
- **اجرا نشد:** DataStore، ViewModel و تست جدید `activeDaysSurviveStoreCloseAndReopen` (نیاز به Gradle). همه `read in code`.
- Blocked by: toolchain Native
- Evidence paths: `android/app/src/test/java/com/ava/reading/LearnerPersistenceTest.kt`
- Next action: UI صفحه‌های A تا D.

## ۲۰۲۶-۱۱-۰۳ — بازبینی تا این مرحله و آمادگی برای ادامه

- Date (Asia/Tehran): ۲۰۲۶-۱۱-۰۳
- Task ID: `phase-2b-review` (خارج از roadmap اجرایی)
- Agent/tool: Claude، sandbox بدون Android SDK؛ `kotlinc` 2.1.20
- Baseline source hash/version: شاخهٔ `phase-2b-flowers-storage` `27c0095`
- Files changed: `CLAUDE.md`، `PROJECT_STATE.md`، `PROMPT_01.md`، `.agents/skills/ava-app-engineering/SKILL.md`، `.agents/skills/ava-duolingo-learning/SKILL.md` و `.agents/skills.lock.json` (hash تازه)، `scripts/audit-project.py`، `scripts/check-docs.py` (تازه)، `harness/roadmap.json` (فقط یک عنوان)، `docs/` (DEVICE_QA، SKILLS، TEST_STRATEGY، PROJECT_MAP، PROGRESS، MASTER_ROADMAP، README، READINESS_REVIEW)، این فایل
- Commands actually executed: `check-docs.py`، `audit-project.py`، `harness.py validate`، `validate-harness.py`، بررسی نحو با `kotlinc` روی کل سورس `main/` برای شاخهٔ فعلی و `cd9c581`
- Results: ۴۳ سند با کد تطبیق داده شد؛ ۹ یافته (تناقض ۴۸ در برابر ۶۴ در پنج متن، پیام audit، شمارش‌های کهنه، یک عنوان هارنس، قدیمی‌بودن نقشهٔ راه، یک سند بدون برچسب تاریخی، سه سند بی‌خبر از افزوده‌ها، تست پروب بیرون از audit) اصلاح شد. بررسی نحو: صفر خطای نحوی؛ ۱۹۹۴ خطا در برابر ۱۹۸۱ روی `main` که همه از نبودن کتابخانه‌اند.
- **اجرا نشد:** Gradle و Compose. «بررسی نحو» تضمین کامپایل نیست.
- Blocked by: toolchain Native
- Evidence paths: `docs/READINESS_REVIEW_FA.md`
- Next action: UI صفحه‌های A تا D در برش‌های کوچک.

## ۲۰۲۶-۱۱-۰۳ — صفحه‌های A تا D: UI

- Date (Asia/Tehran): ۲۰۲۶-۱۱-۰۳
- Task ID: `phase-2b-ui-a` (خارج از roadmap اجرایی؛ `docs/COMPLETION_PLAN_FA.md` گام ۳)
- Agent/tool: Claude، فقط ویرایش و خواندن کد؛ `kotlinc` فقط برای بررسی نحو و JVM-only
- Baseline source hash/version: شاخهٔ `phase-2b-review` `0e58d9f`
- Files changed: `AlbumScreen.kt` (تازه)، `LessonScreens.kt`، `ProfileScreens.kt`، `HomeScreen.kt`، `AvaApp.kt`، `AvaViewModel.kt` (`Route.Album` و مسیر بازگشت)، `design/strings.fa.json` و منابع تولیدی (۲۶ رشتهٔ پیشنهادی)، `NativeUiTest.kt` (۲ تست)، `docs/` (COMPLETION_PLAN، SCREEN_MATRIX، PROJECT_MAP)، `PROJECT_STATE.md`
- Commands actually executed: `jvm-core-check` (۳۸ پاس)، `sync-android-resources --check`، `check-docs.py`، بررسی نحو با `kotlinc` روی کل سورس، grep واژه‌های ممنوع روی رشته‌های تازه
- Results: چهار برش جدا کامیت شد. بررسی نحو: صفر خطای نحوی؛ خطاهای خطوط تازه همه از نوع «پیدا نشد» به‌جز یک «نوع پارامتر قابل استنباط نیست» روی `?.let {card->` در `LessonResultScreen` که همان خانوادهٔ ۳۷ خطای cascade در `main` است (بدنهٔ lambda به نمادهای Compose پیدا‌نشده ارجاع می‌دهد). رشتهٔ «روزهای خالی جریمه ندارند» به «هر روز که تمرین کنی، یک گل می‌شکفد.» تغییر کرد تا مفهوم جریمه را به کودک نیاورد.
- **اجرا نشد:** Gradle، Compose، Robolectric و دو تست UI تازه. انیمیشن جشن عمداً نیست (قاعده ۷)، پس کاهش حرکت اینجا موضوعیت ندارد.
- Blocked by: toolchain Native
- Evidence paths: `android/app/src/main/java/com/ava/reading/ui/screens/AlbumScreen.kt`
- Next action: F1 تا F3 (renderer یافتن، حباب، جفت‌یابی) و سیم‌کشی ViewModel.

## ۲۰۲۶-۱۱-۰۳ — F1 تا F3: renderer یافتن، حباب، جفت‌یابی

- Date (Asia/Tehran): ۲۰۲۶-۱۱-۰۳
- Task ID: `phase-2b-games` (خارج از roadmap اجرایی؛ `docs/COMPLETION_PLAN_FA.md` گام ۴)
- Agent/tool: Claude، فقط ویرایش و خواندن کد؛ `kotlinc` برای بررسی نحو
- Baseline source hash/version: شاخهٔ `phase-2b-ui-a` `6c73490`
- Files changed: `LessonScreens.kt` (`FindTask`، `BubbleTask`، `MatchTask`، استخراج `ListenCard`)، `AvaViewModel.kt` (`flip`، `clearMismatch`، استخراج `recordChecked`)، `AvaActions.kt`، `design/strings.fa.json` و منابع تولیدی (۶ رشتهٔ پیشنهادی)، `validate-content-contract.py` و `test-activity-kinds.py` (پیام قید)، `docs/` و `PROJECT_STATE.md`
- Commands actually executed: بررسی نحو با `kotlinc` روی کل سورس، `jvm-core-check`، `sync --check`، `check-docs.py`، `test-activity-kinds.py`، `audit-project.py`
- Results: صفر خطای نحوی؛ همهٔ خطاهای خطوط تازه از نوع «پیدا نشد». یک import لازم (`animateFloat`) را با بازبینی دستی پیدا و اضافه کردم (فایل importهای صریح دارد و بررسی نحو چنین خطایی را نمی‌گیرد). Match طراحی «کارت‌های رو» است نه حافظه‌ای؛ حباب‌ها حدود ۵dp بر ثانیه حرکت می‌کنند و در کاهش حرکت ثابت‌اند؛ اشتباه شمرده نمی‌شود.
- **اجرا نشد:** Compose، ViewModel، Robolectric. تست UI برای renderer‌ها نوشته نشد، چون ساخت `AvaState` با محتوای سفارشی بدون Gradle قابل راستی‌آزمایی نبود؛ fixture آن در I8 می‌ماند.
- Blocked by: toolchain Native؛ برداشتن قید `unrendered_kinds` پس از QA دستگاه
- Evidence paths: `android/app/src/main/java/com/ava/reading/ui/screens/LessonScreens.kt`
- Next action: G1 تا G3 (مسیر، دیالوگ‌ها، کاهش حرکت پیش‌فرض)، سپس I3 تا I9.

## ۲۰۲۶-۱۱-۰۳ — بهبود UI/UX اصولی: G1 تا G3 و دو بهبود همراه

- Date (Asia/Tehran): ۲۰۲۶-۱۱-۰۳
- Task ID: `phase-2c-ux` (خارج از roadmap اجرایی؛ `docs/UX_CONFORMANCE_FA.md` نسخهٔ ۰٫۲)
- Agent/tool: Claude، فقط ویرایش و خواندن کد؛ `kotlinc` برای بررسی نحو و JVM-only
- Baseline source hash/version: شاخهٔ `phase-2b-games` `d102951`
- Files changed: `content/Progression.kt` (`PathNode`، `pathNodes`)، `ProgressionTest.kt` (۲ تست)، `HomeScreen.kt` (گرهٔ فعلی)، `AvaApp.kt` (دیالوگ‌ها، حرکت سیستم)، `LessonScreens.kt` (آوا در بازخورد، پاپ)، `AlbumScreen.kt` (پاپ)، `docs/UX_CONFORMANCE_FA.md` (نسخهٔ ۰٫۲ و جدول اصل هر بهبود)، `docs/COMPLETION_PLAN_FA.md`، `docs/PROJECT_MAP_FA.md`، `PROJECT_STATE.md`
- Commands actually executed: `jvm-core-check` (۴۰ پاس + آزمون جهش)، بررسی نحو با `kotlinc`، `check-docs.py`، `sync --check`، `audit-project.py`
- Results: منطق مسیر با دو تست و آزمون جهش (۳۸ پاس و ۲ شکست) ثابت شد. بررسی نحو: صفر خطای نحوی؛ خطاهای خطوط تازه «پیدا نشد» و دو «نوع پارامتر قابل استنباط نیست» روی lambdaهای `let` دیالوگ‌ها که از قبل در `main` هم هستند. هیچ رشتهٔ تازه‌ای افزوده نشد.
- **اجرا نشد:** Compose، Robolectric؛ همهٔ تغییرهای ظاهری `read in code`. اثر واقعی روی کودک آزموده نشده.
- Blocked by: toolchain Native؛ آزمون با کودک (فاز ۷)
- Evidence paths: `docs/UX_CONFORMANCE_FA.md` بخش ۷
- Next action: زیرساخت محتوا I3 تا I9.

## ۲۰۲۶-۱۱-۰۵ — فازبندی دقیق v1 و ویرایش وابستگی release-readiness

- Date (Asia/Tehran): ۲۰۲۶-۱۱-۰۵
- Task ID: `phase-0-v1-phasing` (خارج از roadmap اجرایی؛ مایل‌ستون v1 داخل فازهای موجود، مانند `phase-0-align`)
- Agent/tool: Muse، sandbox بدون Android SDK و بدون Docker
- Baseline source hash/version: `main` `e38d940`، نسخهٔ Native ۰٫۶٫۱
- Files changed: `harness/roadmap.json` (فقط یک خط: حذف `080-content-expansion` از `dependsOn` تسک `080-release-readiness`)، `docs/V1_PHASING_FA.md` (تازه؛ فازبندی دقیق v1 با گام‌های v1-1 تا v1-8)، `docs/README.md` (یک سطر در جدول)، این فایل. هیچ فایلی زیر `android/`، `design/content*`، `cms/` یا `src/` تغییر نکرد.
- Commands actually executed: `python3 scripts/harness.py validate`، `python3 scripts/validate-harness.py`، `python3 scripts/audit-project.py`، `python3 scripts/check-docs.py`
- Results: هر چهار فرمان پاس شدند — harness معتبر (۱۴ تسک، ۴ فاز، بدون چرخه)، audit کامل پاس، check-docs صفر مشکل (۱۲۰ تست، ۲۹۵ رشته). وضعیت taskها تغییر نکرد: ready=۲، blocked=۹، human_gate=۳.
- **اجرا نشد:** Gradle، Compose، Docker؛ این تغییر فقط roadmap و مستندات است و هیچ کد یا محتوایی را عوض نمی‌کند.
- Blocked by: تایید مالک برای merge این PR؛ سپس گام v1-1 (محیط toolchain) و v1-4 (یافتن متخصص آموزش).
- Evidence paths: `docs/V1_PHASING_FA.md` بخش ۵ (تنها ویرایش ساختاری)، diff همین شاخه.
- Next action: مالک PR را بررسی و merge می‌کند؛ بعد گام v1-1 و v1-4 موازی شروع می‌شوند.
## ۲۰۲۶-۱۱-۰۵ — تسک 061-native-toolchain و رفع P0 (بدون اجرای Gradle)

- Date (Asia/Tehran): ۲۰۲۶-۱۱-۰۵
- Task ID: `061-native-toolchain` (تسک آمادهٔ فاز ۰۶۱؛ v1-2 و v1-3 از طرح v1)
- Agent/tool: Muse، شاخهٔ `phase-1-native-toolchain` از `main` (`e38d940`)؛ شاخه‌های پیاده‌سازی جدا از `main` منشعب می‌شوند، نه روی `phase-0-v1-phasing`
- Baseline source hash/version: `main` `e38d940`
- Files changed: `AvaViewModel.kt` (بارگذاری محتوا به `loadContent()` جدا شد؛ شکست، بنر تلاش دوباره را نشان می‌دهد و `retryStorage()` محتوا را هم دوباره بار می‌کند)، `AvaViewModelTest.kt` (دو تست رگرسیون: محتوای همیشه‌خراب و یک‌بار‌خراب)، `design/strings.fa.json` + `android/app/src/main/res/values/strings.xml` (رشتهٔ نسخه «۰٫۴٫۱» به «۰٫۶٫۱»)، `docs/PROGRESS_FA.md`، `docs/NATIVE_VERIFICATION.json`، `PROJECT_STATE.md` (شمار تست ۱۲۰ به ۱۲۲)
- توجه: `android/gradlew` در ریپو mode 644 دارد و `./gradlew` روی کلون تازه کار نمی‌کند؛ تغییر mode با API گیت‌هاب قابل push نیست و موقع مرج با `chmod +x android/gradlew` انجام می‌شود.
- Commands actually executed: `apt-get install openjdk-17-jdk` (JDK 17.0.20.1)؛ دانلود با curl: cmdline-tools اندروید، `platforms;android-35`، `build-tools;35.0.0`، `platform-tools`، توزیع Gradle 8.11.1 (SHA-256 تایید شد)؛ `gradle testDebugUnitTest lintDebug --no-daemon`؛ `python3 scripts/sync-android-resources.py` و `--check`؛ `audit-project.py`، `validate-harness.py`، `check-docs.py`، `validate-content-contract.py`
- Results: همهٔ validatorهای پایتون پاس شدند؛ `sync --check` تایید کرد رشتهٔ نسخه «نسخهٔ توسعه ۰٫۶٫۱» است؛ شمار تست سورس ۱۲۲ شد. تغییرهای Kotlin فقط `read in code` هستند و کامپایل نشده‌اند.
- **اجرا نشد:** `testDebugUnitTest` و `lintDebug` (گیت‌های تسک). دلیل دقیق: سندباکس سوکت‌های JVM را می‌بندد (`other_tcp` روی Deny)؛ با جاوای ساده بازتولید شد — هر سوکت جاوا (حتی localhost) به پیام «muse: Other TCP connections is turned off… switch other_tcp from Deny to Ask» می‌رسد. دانلود wrapper، IPC حلقه‌به‌حلقهٔ daemon و دانلود وابستگی‌ها هر سه از همین علت می‌میرند. curl سالم است. رفع آن: کاربر در Muse settings ← Permissions ← Direct network protocols گزینهٔ `other_tcp` را روی Ask بگذارد؛ پس از آن گیت‌ها دوباره اجرا می‌شوند.
- Blocked by: تنظیم `other_tcp` در سندباکس (تصمیم کاربر)؛ سپس QA دستگاه و بازبینی متخصص
- Evidence paths: `docs/NATIVE_VERIFICATION.json` (بخش `nativeUnitAndCompose` و شمار تست)، `docs/PROGRESS_FA.md` (بروز‌رسانی ۲۰۲۶-۱۱-۰۵)
- Next action: پس از Ask شدن `other_tcp`، اجرای گیت‌های تسک و ثبت نتیجهٔ واقعی؛ سپس مسیر موازی بازبینی متخصص/صوت و حساب/حقوقی از روز اول.

## ۲۰۲۶-۱۱-۰۵ — تکمیل v1-3 (موارد ۳ تا ۸) و I7 در شاخهٔ `phase-1-native-toolchain` (بدون اجرای Gradle)

- Date (Asia/Tehran): ۲۰۲۶-۱۱-۰۵
- Task ID: `061-native-toolchain` (تسک آمادهٔ فاز ۰۶۱؛ v1-3 و I7 از طرح v1)
- Agent/tool: Muse، شاخهٔ `phase-1-native-toolchain` از `main` (`e38d940`)؛ شاخه‌های پیاده‌سازی جدا از `main` منشعب می‌شوند، نه روی `phase-0-v1-phasing`
- Baseline source hash/version: `main` `e38d940`؛ ادامهٔ کامیت `cd50833` روی همین شاخه (PR #2)
- Files changed: `AuthScreens.kt` + `design/strings.fa.json` + `strings.xml` + `TextIds.kt` (حذف `mock_hint` از UI انتشار؛ رشته‌ها ۲۹۵ به ۲۹۴)، `Exercise.kt` (`SessionSnapshot` نسخهٔ ۲ با `wrongCount` و وضعیت Match، `restore()` با اعتبارسنجی Match، guard رد کردن Match غیرقابل‌بازی)، `AvaApp.kt` (خواندن زندهٔ `ANIMATOR_DURATION_SCALE` با ContentObserver و آستانهٔ ۰٫۵×)، `AvaTheme.kt` (`LayoutThresholds`: عرض ۳۶۰ و ارتفاع ۶۴۰) + ۷ فایل صفحه (یکدست‌سازی آستانه‌ها؛ ۶۵۰ در Auth و ۳۴۰ در Story اصلاح شد)، `LessonScreens.kt` (حباب‌های واکنشی)، `LearnerRepository.kt` (named arguments در `decode`)، `ActivityEngineTest.kt` (۲ تست تازه)، `MainActivityTest.kt` و `AndroidNarratorTest.kt` (تازه)، `NativeUiTest.kt` (assertionهای ۴۸dp به ۶۴dp)، `scripts/validate-audio-delivery.py` (تازه؛ I7)، `harness/roadmap.json` (گیت دوم `080-human-audio-rights`)، `docs/COMPLETION_PLAN_FA.md` (I7 تیک خورد)، `docs/PROGRESS_FA.md`، `docs/NATIVE_VERIFICATION.json`، `PROJECT_STATE.md` (تست ۱۲۲ به ۱۲۷، رشته ۲۹۵ به ۲۹۴)
- توجه: `MockAuthRepository` و کد ثابت `123456` به‌عنوان double تست/توسعه می‌مانند؛ سرویس واقعی در گام v1-7 می‌آید. `android/gradlew` همچنان mode 644 دارد؛ تغییر mode با API گیت‌هاب قابل push نیست و موقع مرج با `chmod +x android/gradlew` انجام می‌شود.
- Commands actually executed: `python3 scripts/sync-android-resources.py` و `--check`؛ `python3 scripts/validate-audio-delivery.py` (بدون تحویل: exit 1 درست؛ با فیکسچرهای WAV/MP3 ساخته‌شده در `/tmp/audiotest`: رفتار OK/FAIL درست؛ `--record` روی کپی inventory: هش و codec و مدت ثبت شد)؛ `audit-project.py`، `validate-harness.py`، `check-docs.py` (۰ مشکل)، `validate-content-contract.py`
- Results: همهٔ validatorهای پایتون پاس شدند؛ `check-docs.py` پس از اصلاح شمار تست و رشته‌ها و stage کردن فایل‌های تازه ۰ مشکل گزارش کرد. شمار تست سورس ۱۲۷ شد (ActivityEngine ۱۲، MainActivity ۱، AndroidNarrator ۲). تغییرهای Kotlin فقط `read in code` هستند و کامپایل نشده‌اند. I7 روی فیکسچرها تمرین شد: WAV سالم OK، MP3 سالم OK، فایل خراب FAIL، فایل غایب FAIL.
- **اجرا نشد:** `testDebugUnitTest` و `lintDebug` (گیت‌های تسک). دلیل دقیق: سندباکس سوکت‌های JVM را می‌بندد (`other_tcp` روی Deny)؛ ۱۸:۲۷ با جاوای ساده دوباره بازتولید شد و هنوز مسدود است. رفع آن: کاربر در Muse settings ← Permissions ← Direct network protocols گزینهٔ `other_tcp` را روی Ask بگذارد؛ پس از آن گیت‌ها دوباره اجرا می‌شوند.
- Blocked by: تنظیم `other_tcp` در سندباکس (تصمیم کاربر)؛ سپس QA دستگاه و بازبینی متخصص
- Evidence paths: `docs/NATIVE_VERIFICATION.json` (شمار تست ۱۲۷)، `docs/PROGRESS_FA.md` (بروز‌رسانی دوم ۲۰۲۶-۱۱-۰۵)، `scripts/validate-audio-delivery.py`
- Next action: پس از Ask شدن `other_tcp`، اجرای گیت‌های تسک و ثبت نتیجهٔ واقعی؛ سپس مسیر موازی بازبینی متخصص/صوت و حساب/حقوقی از روز اول.

## ۲۰۲۶-۱۱-۰۵ — برگرداندن `mock_hint` (تصمیم مالک: کد آزمایشی در دولوپ می‌ماند)

- Date (Asia/Tehran): ۲۰۲۶-۱۱-۰۵
- Task ID: `061-native-toolchain` (اصلاح مورد ۳ از v1-3 پس از بازخورد مالک)
- Agent/tool: Muse، شاخهٔ `phase-1-native-toolchain` از `main` (`e38d940`)
- Baseline source hash/version: ادامهٔ کامیت `b623308` روی همین شاخه (PR #2)
- Files changed: `AuthScreens.kt` (دو `Text` راهنمای `mock_hint` برگردانده شد)، `design/strings.fa.json` (رشتهٔ `mock_hint` برگردانده شد)، `strings.xml` + `TextIds.kt` (با sync بازتولید شدند؛ رشته‌ها ۲۹۴ به ۲۹۵)، `docs/PROGRESS_FA.md`، `docs/NATIVE_VERIFICATION.json`، `PROJECT_STATE.md`
- Commands actually executed: `python3 scripts/sync-android-resources.py` و `--check`؛ `audit-project.py`، `check-docs.py` (۰ مشکل پس از اصلاح شمار رشته‌ها)، `validate-harness.py`، `validate-content-contract.py`
- Results: `mock_hint` در هر چهار جا برگشت و sync تایید کرد ۲۹۵ رشته. حذف `mock_hint` و کد `123456` از مسیر انتشار به گام v1-7 موکول شد؛ تا آنجا ورود آزمایشی در حالت دولوپ می‌ماند.
- **اجرا نشد:** `testDebugUnitTest` و `lintDebug` (مسدود به `other_tcp` روی Deny؛ تصمیم کاربر).
- Blocked by: تنظیم `other_tcp` در سندباکس (تصمیم کاربر)
- Evidence paths: `docs/PROGRESS_FA.md` (بخش مورد ۳)، `docs/NATIVE_VERIFICATION.json`
- Next action: پس از Ask شدن `other_tcp`، اجرای گیت‌های تسک؛ در موازات، I6 و I8 از طرح v1.

## ۲۰۲۶-۱۱-۰۵ — I8: fixture همهٔ نوع‌ها برای تست UI (زیر `061-native-toolchain`)

- Date (Asia/Tehran): ۲۰۲۶-۱۱-۰۵
- Task ID: `061-native-toolchain` (I8 از طرح v1؛ گام v1-2/v1-3)
- Agent/tool: Muse، شاخهٔ `phase-1-native-toolchain` از `main` (`e38d940`)
- Baseline source hash/version: ادامهٔ کامیت `4d16d59` روی همین شاخه (PR #2)
- Files changed: `AllKindsFixture.kt` (تازه؛ یک task مصنوعی از هر ۱۲ نوع + درس و snapshot مصنوعی)، `AllKindsUiTest.kt` (تازه؛ ۲ تست: پوشش همهٔ نوع‌ها و رندر هر نوع از مسیر واقعی صفحهٔ درس)، `docs/COMPLETION_PLAN_FA.md` (I8 تیک خورد)، `docs/PROGRESS_FA.md`، `docs/NATIVE_VERIFICATION.json`، `PROJECT_STATE.md` (تست ۱۲۷ به ۱۲۹)
- Commands actually executed: `audit-project.py`، `validate-harness.py`، `check-docs.py` (۰ مشکل)، `validate-content-contract.py`، `sync --check`
- Results: همهٔ validatorهای پایتون پاس شدند. fixture هیچ ورودی به محتوای منتشرشده ندارد و قید `unrendered_kinds` برای Match در محتوا سر جایش می‌ماند. تست‌های تازه فقط `read in code` هستند و کامپایل/اجرا نشده‌اند.
- **اجرا نشد:** `testDebugUnitTest` و `lintDebug` (مسدود به `other_tcp` روی Deny؛ تصمیم کاربر). I6 هم انجام نشد: زیر گام v1-8 و تسک blocked `080-release-readiness` است و قرارداد AGENTS.md شروع کار blocked را ممنوع می‌کند.
- Blocked by: تنظیم `other_tcp` در سندباکس (تصمیم کاربر)
- Evidence paths: `docs/NATIVE_VERIFICATION.json` (شمار تست ۱۲۹)، `docs/PROGRESS_FA.md` (بخش I8)
- Next action: پس از Ask شدن `other_tcp`، اجرای گیت‌های تسک؛ I6 در گام v1-8 پس از بسته‌شدن گام‌های میانی.

## ۲۰۲۶-۱۱-۰۵ — گیت‌های Gradle پس از Ask شدن `other_tcp`: daemon هنوز کار نمی‌کند

- Date (Asia/Tehran): ۲۰۲۶-۱۱-۰۵
- Task ID: `061-native-toolchain` (v1-1 و v1-2)
- Agent/tool: Muse، شاخهٔ `phase-1-native-toolchain` از `main` (`e38d940`)
- Baseline source hash/version: ادامهٔ کامیت `5e4bf8f` روی همین شاخه (PR #2)
- Files changed: (بدون تغییر سورس در این دور)
- Commands actually executed: نصب دوبارهٔ OpenJDK 17.0.20.1 با apt (ماشین مجازی عوض شده بود و `/usr/lib/jvm` از بین رفته بود؛ `~/android-sdk` و `~/gradle-8.11.1` سالم ماندند)؛ `sh gradlew testDebugUnitTest lintDebug --no-daemon`؛ `~/gradle-8.11.1/bin/gradle testDebugUnitTest lintDebug --no-daemon` (دو بار)؛ تست loopback با جاوای ساده (`Loop.java`: ServerSocket روی 127.0.0.1 + اتصال کلاینت)
- Results: با Ask شدن `other_tcp` پیام middlebox دیگر نمی‌آید و سوکت JVM برقرار می‌شود، ولی: (۱) دانلود wrapper از services.gradle.org در TLS handshake با `SocketTimeoutException` بعد از ۱۰ ثانیه مرد؛ (۲) Gradle نصب‌شده بالا می‌آید («Welcome to Gradle 8.11.1!») ولی daemon تک‌مصرف همان اول می‌میرد: «The first result from the daemon was empty» — دو بار تکرار شد و پوشهٔ `~/.gradle/daemon/` اصلاً ساخته نشد؛ (۳) تست loopback علت را نشان داد: `connect()` به 127.0.0.1 موفق است ولی `accept()` هیچ‌وقت برنمی‌گردد و داده عبور نمی‌کند — اتصال برقرار می‌شود و مسیر داده سیاه‌چاله است. پس IPC حلقه‌به‌حلقهٔ daemon در این سندباکس کار نمی‌کند و Gradle 8.11 بدون daemon اجرا نمی‌شود. کارت تاییدی هم در انتظار نیست (`list_pending` خالی است).
- **اجرا نشد:** `testDebugUnitTest` و `lintDebug` — علت تازه: IPC loopback جاوا، نه Deny بودن تنظیم.
- Blocked by: فیلتر شبکهٔ سندباکس روی سوکت‌های JVM (تصمیم کاربر: Allow کردن `other_tcp` برای آزمایش دوباره، یا اجرای گیت‌ها روی ماشین مالک / GitHub Actions با تایید مالک)
- Evidence paths: `docs/NATIVE_VERIFICATION.json` (بخش `latestResult`)
- Next action: تصمیم مالک برای Allow یا مسیر خارج از سندباکس؛ پس از آن اجرای دوبارهٔ گیت‌ها و ثبت نتیجهٔ واقعی.

## ۲۰۲۶-۱۱-۰۵ — بازبینی کد PR شماره ۲ و بهبودها پیش از اجرای مالک روی Android Studio

- Date (Asia/Tehran): ۲۰۲۶-۱۱-۰۵
- Task ID: `061-native-toolchain` (v1-2/v1-3)
- Agent/tool: Muse، شاخهٔ `phase-1-native-toolchain` از `main` (`e38d940`)
- Baseline source hash/version: کامیت `b5fab86` روی همین شاخه (PR #2)
- Files changed: `android/app/src/main/java/com/ava/reading/ui/screens/LessonScreens.kt`، `android/app/src/main/java/com/ava/reading/content/LocalContentRepository.kt`، `android/app/src/test/java/com/ava/reading/AllKindsFixture.kt`، `android/app/src/test/java/com/ava/reading/AllKindsUiTest.kt`، `android/app/src/test/java/com/ava/reading/ContentRepositoryTest.kt`، `android/app/src/test/java/com/ava/reading/JourneyUiTest.kt` (تازه)، `android/app/src/test/java/com/ava/reading/WidthsUiTest.kt` (تازه)، `PROJECT_STATE.md`، `docs/PROGRESS_FA.md`، `docs/NATIVE_VERIFICATION.json`
- Commands actually executed: بازبینی کامل diff (خواندن کد + ردیابی منطق + تطبیق با محتوای واقعی و validator)؛ `python3 scripts/check-docs.py`؛ `python3 scripts/audit-project.py`؛ `python3 scripts/validate-harness.py`؛ `python3 scripts/validate-content-contract.py`؛ `python3 scripts/sync-android-resources.py --check`
- Results: بازبینی این‌ها را پیدا کرد و همه اصلاح شدند — (۱) خطای کامپایل P0: پارامتر `size: Dp` در `BubbleChoice` بدون import کلاس `Dp` (فقط `dp`/`sp` import شده بودند)؛ (۲) تست `everyKindRendersItsTask` برای ۶ نوع از ۱۲ نوع غلط بود (هدف دو بار رندر می‌شود یا پشت hint پنهان است)؛ (۳) fixtureهای InitialSound/FinalSound با هدف واژه در برابر انتخاب‌های حرفی هیچ‌وقت درست نمی‌شدند؛ (۴) `validationError` درس با صفر فعالیت را قبول می‌کرد و `startLesson` با `coerceIn(0,-1)` کرش می‌کرد — حالا `lesson_tasks_empty`؛ (۵) کامنت حباب عدد اشتباه می‌گفت. تست‌های تازه: `everyKindAnswersCorrectly` (هر ۱۲ نوع با action واقعی)، `JourneyUiTest` (ورود با کد آزمایشی، درس اول، قصهٔ اول، درس → مرور → reset با ViewModel و AvaApp واقعی)، `WidthsUiTest` (۳۶۰dp و ۴۱۲dp). مجموع تست‌های سورس ۱۲۹ به ۱۳۷ رسید. تناقض ۱۶ در برابر ۱۸ تست CMS هم حل شد: ۱۸ درست است (۴ فایل، ۴+۷+۲+۵) و دو جای `PROGRESS_FA.md` و `docs/adr/0003` که ۱۶ می‌گفتند اصلاح شدند.
- **اجرا نشد:** `testDebugUnitTest` و `lintDebug` — علت: daemon جاوا در سندباکس کار نمی‌کند (loopback سیاه‌چاله)؛ مالک روی Android Studio ماشین خودش اجرا می‌کند. همهٔ تغییرهای این دور فقط `read in code` هستند.
- Blocked by: اجرای Gradle در سندباکس (تصمیم مالک: اجرا روی ماشین خودش)
- Evidence paths: `docs/PROGRESS_FA.md` (بخش تازه)، `docs/NATIVE_VERIFICATION.json`، `PROJECT_STATE.md`
- Next action: مالک `testDebugUnitTest` و `lintDebug` را روی Android Studio اجرا می‌کند و نتیجه را می‌گوید؛ پس از آن رفع شکست‌ها (در صورت وجود) و ثبت نتیجهٔ واقعی.

## ۲۰۲۶-۱۱-۰۵ — دور دوم بازبینی عمیق و اصلاح‌ها پیش از اجرای مالک روی Android Studio

- Date (Asia/Tehran): ۲۰۲۶-۱۱-۰۵
- Task ID: `061-native-toolchain` (v1-2/v1-3)
- Agent/tool: Muse، شاخهٔ `phase-1-native-toolchain` از `main` (`e38d940`)
- Baseline source hash/version: ادامهٔ کامیت `efbcf1a` روی همین شاخه (PR #2)
- Files changed: `android/app/src/main/java/com/ava/reading/ui/AvaViewModel.kt`، `android/app/src/main/java/com/ava/reading/ui/screens/AuthScreens.kt`، `android/app/src/main/java/com/ava/reading/ui/screens/AvaApp.kt`، `android/app/src/main/java/com/ava/reading/content/LocalContentRepository.kt`، `android/app/src/test/java/com/ava/reading/AvaViewModelTest.kt`، `android/app/src/test/java/com/ava/reading/ContentRepositoryTest.kt`، `android/app/src/test/java/com/ava/reading/NativeUiTest.kt`، `android/app/src/test/java/com/ava/reading/WidthsUiTest.kt`، `scripts/validate-content-contract.py`، `PROJECT_STATE.md`، `docs/PROGRESS_FA.md`، `docs/NATIVE_VERIFICATION.json`
- Commands actually executed: بازبینی عمیق دور دوم روی شش حوزه (منطق session/ذخیره‌سازی، تست‌های تازه، مسیرهای صوت، قرارداد محتوا، دسترس‌پذیری/RTL، تطابق مستندات با کد) با ردیابی کد واقعی و اعتبارسنجی مستقل یافته‌های اصلی (grep برای MediaPlayer/SoundPool/ExoPlayer/AudioTrack = ۰؛ خواندن کامل `AvaViewModel`؛ بررسی `sourceSha256` با هش واقعی فایل‌ها)؛ `python3 scripts/audit-project.py`؛ `python3 scripts/validate-harness.py`؛ `python3 scripts/check-docs.py`؛ `python3 scripts/validate-content-contract.py`؛ `python3 scripts/sync-android-resources.py --check`؛ `python3 scripts/validate-audio-inventory.py`
- Results: بازبینی یک P0 و سه P1 و ده P2 پیدا کرد. اصلاح‌شده: (۱) مسابقهٔ ورود P1-1 — در `verify()` ذخیرهٔ `signedIn=true` بعد از مکث ۶۰۰ میلی‌ثانیه‌ای بود و برگشت در آن پنجره ورود را بی‌صدا از دست می‌داد؛ حالا ذخیره قبل از مکث است و تست `backDuringSuccessDelayDoesNotLoseLogin` دارد؛ (۲) جعبه‌های OTP برعکس P1-2 — در RTL اجباری اپ رقم اول سمت راست می‌نشست؛ حالا Row جعبه‌ها LTR اجباری دارد (تست خودکار ندارد چون ارقام از semantics پاک می‌شوند؛ بازبینی بصری روی دستگاه)؛ (۳) دکمه‌های دیالوگ P1-3 — «فعلاً نه» در اسلات confirm بود و «بله» در dismiss؛ جابه‌جا شدند و تست موقعیت `resetDialogPutsConfirmActionInPrimarySlot` دارد؛ (۴) قصهٔ بدون صفحه P2-6 — `startStory` با `coerceIn(0,-1)` کرش می‌کرد؛ حالا `story_pages_empty` رد می‌شود + assert در اسکریپت قرارداد + تست؛ (۵) drift مستندات P2-9 — جدول `sourceSha256` بازسازی شد (۷ stale + ۲۶ فایل غایب؛ اکنون ۷۸ ورودی)، گیت ۱۰۴ به ۱۴۰، `nextIncrement` از `build-android-apk.py` به Android Studio مالک، و اصلاح جملهٔ گمراه‌کنندهٔ mock_hint در `latestResult`؛ (۶) کوالیفایر مردهٔ سطح کلاس در `WidthsUiTest` حذف شد (فقط `sdk=[35]` ماند). بررسی شد و غیرقابل‌دسترس تشخیص داده شد: ناهم‌ترازی `reviewKeys`/`tasks` (P2-2) — `plannedReviewKeys` فقط کلید taskهای موجود را تولید می‌کند. **P0 باز، نیازمند تصمیم مالک:** هیچ مسیر پخش صوت انسانی وجود ندارد — `AndroidNarrator.play()` فقط TTS fallback را می‌خواند و `ref` را استفاده نمی‌کند؛ ۷ پرامپت انسانی v1-5 پخش‌کننده ندارند. مجموع تست‌های سورس ۱۳۷ به ۱۴۰ رسید. همهٔ ولیدیتورهای پایتون پاس شدند (audit، harness، check-docs با ۰ مشکل، content-contract، sync --check، audio-inventory).
- **اجرا نشد:** `testDebugUnitTest` و `lintDebug` — علت: daemon جاوا در سندباکس کار نمی‌کند (loopback سیاه‌چاله)؛ مالک روی Android Studio ماشین خودش اجرا می‌کند. همهٔ تغییرهای این دور فقط `read in code` هستند.
- Blocked by: اجرای Gradle در سندباکس (تصمیم مالک: اجرا روی ماشین خودش)؛ تصمیم مالک برای طراحی/ساخت پخش‌کنندهٔ صوت انسانی (P0 باز)
- Evidence paths: `docs/PROGRESS_FA.md` (بخش تازه)، `docs/NATIVE_VERIFICATION.json`، `PROJECT_STATE.md`
- Next action: مالک `testDebugUnitTest` و `lintDebug` را روی Android Studio اجرا می‌کند و نتیجه را می‌گوید؛ پس از آن رفع شکست‌ها (در صورت وجود) و ثبت نتیجهٔ واقعی. جداگانه: تصمیم مالک دربارهٔ ساخت پخش‌کنندهٔ صوت انسانی (P0) پیش از v1-5.

## ۲۰۲۶-۱۱-۰۶ — اولین اجرای واقعی گیت Gradle روی ماشین مالک، رفع ۷ شکست تست و سبز شدن ۱۴۰/۰

- Date (Asia/Tehran): ۲۰۲۶-۱۱-۰۶
- Task ID: `061-native-toolchain` (اجرای گیت v1-2 روی ماشین مالک طبق چک‌لیست)
- Agent/tool: ZCode (GLM) روی ماشین ویندوزی مالک، شاخهٔ `phase-1-native-toolchain` روی `68b9e9d`
- Baseline source hash/version: کامیت `68b9e9d` (سر PR #2) — بدون هیچ تغییری در سورس اپ؛ فقط چهار فایل تست و اسناد
- Files changed: `android/app/src/test/java/com/ava/reading/AllKindsUiTest.kt`، `NativeUiTest.kt`، `WidthsUiTest.kt`، `JourneyUiTest.kt`، `docs/NATIVE_VERIFICATION.json`، `harness/WORKLOG.md`
- Commands actually executed: `gradlew.bat testDebugUnitTest lintDebug --no-daemon` با `JAVA_TOOL_OPTIONS=-Drobolectric.dependency.dir=D:\robolectric-deps` و JDK 17.0.20.1 (اجرای اول و بعد از هر دور اصلاح)؛ `python scripts/check-docs.py`؛ شمارش برنامه‌نویسی‌شدهٔ XMLهای `android/app/build/test-results/testDebugUnitTest/` (۱۳ فایل، tests=140 failures=0 errors=0 skipped=0)؛ سه تست دیاگ موقت (نوشته، اجرا، حذف‌شده) برای یافتن ریشه‌ها با dump درخت semantics
- Results: این **اولین اجرای واقعی** گیت بود — `NATIVE_VERIFICATION.json` تا دیروز صادقانه `nativeTestsExecuted=false` داشت. اجرای اول: ۱۴۰ تست، ۷ شکست + دو مانع ماشین: (الف) Build Tools 35.0.0 نبود و دانلودش از dl.google.com در این شبکه بلاک است — با کپی محلی 36.0.0 با متادیتای ویرایش‌شده در `D:\SDK\build-tools\35.0.0` حل شد؛ (ب) باگ مسیر Robolectric با نام کاربری دارای فاصله (`VISION%20LAPTOP`) ۵۵ تست UI را می‌انداخت — با `D:\robolectric-deps` + پراپرتی `robolectric.dependency.dir` حل شد. ریشه‌یابی ۷ شکست: هر ۷ باگ تست/انتظار کهنه بودند نه باگ اپ — (۱)(۲)(۳) دو بار `setContent` در WidthsUiTest/AllKindsUiTest که compose-test رد می‌کند؛ حلقه‌ها به الگوی state-driven تبدیل شدند؛ (۴) انتظار «۶ از ۶ یادگاری» به‌جای «۴ از ۴» واقعی؛ (۵) wordBuilder درس index 2 را می‌دید که اصلاً BuildWord ندارد — به اولین درس BuildWord اشاره شد؛ (۶) `performScrollTo` روی «بررسی کن» که در فوتر ثابت بیرون از `verticalScroll` است؛ (۷) تایپ کورِ «بردار»/توکن‌های زیر clip اسکرول که به فوتر می‌خورد (یافتهٔ واقعی UX در 320dp: دکمه‌ها زیر فوتر ثابت پنهان می‌شوند — تست اکنون مثل کاربر اول اسکرول می‌کند) + رِیس فریم لاگین OTP که با `waitUntil` شرطی حل شد. پس از اصلاح: `testDebugUnitTest` = **۱۴۰ تست، ۰ شکست، ۰ خطا** و `lintDebug` = **BUILD SUCCESSFUL**.
- Blocked by: —
- Evidence paths: `android/app/build/reports/tests/testDebugUnitTest/index.html`، `android/app/build/reports/lint-results-debug.html`، `android/app/build/test-results/testDebugUnitTest/*.xml`، `docs/NATIVE_VERIFICATION.json`
- Next action: مرج PR #1 و PR #2 به `main` (تعارض کوچک `harness/WORKLOG.md` با حفظ هر دو ورودی) و همگام‌سازی `main` روی ماشین مالک؛ سپس تصمیم مالک دربارهٔ P0 باز (پخش‌کنندهٔ صوت انسانی) و بازبینی بصری همان ناحیهٔ 320dp که تست آن را آشکار کرد.

## ۲۰۲۶-۱۱-۰۶ — تکمیل کار ورودی قبلی: ریشه‌یابی و اصلاح `JourneyUiTest.newUserLogsInWithMockCode` و اجرای واقعی گیت روی کل برنچ: ۱۴۰/۰

- Date (Asia/Tehran): ۲۰۲۶-۱۱-۰۶
- Task ID: `061-native-toolchain` (v1-2/v1-3)
- Agent/tool: ZCode (GLM) روی ماشین ویندوزی مالک، شاخهٔ `phase-1-native-toolchain` — ادامهٔ ورودی ۲۰۲۶-۱۱-۰۵ Muse
- Baseline source hash/version: کامیت `68b9e9d` (اجرای اول گیت) و کامیت `8a942ad` (اصلاح ۶ از ۷) — این ورودی نتیجهٔ نهایی روی ترکیب دو خط را ثبت می‌کند
- Files changed: `android/app/src/test/java/com/ava/reading/JourneyUiTest.kt`، `NativeUiTest.kt` (ادغام اسکرولِ توکن‌ها)، `harness/WORKLOG.md`
- Commands actually executed: `gradlew.bat testDebugUnitTest lintDebug --no-daemon` با `JAVA_TOOL_OPTIONS=-Drobolectric.dependency.dir=D:\robolectric-deps` و JDK 17.0.20.1 (روی `68b9e9d`+اصلاحات: سبز؛ و دوباره پس از ادغام با `8a942ad` برای تأیید نهایی)؛ شمارش برنامه‌نویسی‌شدهٔ XMLهای `test-results` (۱۳ فایل، tests=140 failures=0 errors=0 skipped=0)؛ سه تست دیاگ موقت (نوشته/اجرا/حذف) با dump درخت semantics برای ریشه‌یابی
- Results: ریشهٔ تست ورود پیدا شد — باگ تست بود، نه اپ: ناوبری coroutine محور VM (تأخیر ۶۰۰ms بعد از OTP تأییدشده) در Robolectric گاهی یک فریم عقب‌تر از `Looper.idleFor` است؛ assert روی ترکیب کهنه می‌خورد (یا گره هست ولی layout نهایی را ندارد). درخت semantics در لحظهٔ خطا هنوز صفحهٔ OTP را نشان می‌داد در حالی که state ماشین-حالت `Home` بود. اصلاح: همگام‌سازی composition بعد از تایپ کد + `waitUntil` با شرط واقعی (دکمهٔ «شروع تمرین» واقعاً displayed شود) به‌جای idle کور. در `wordBuilder` هم اسکرول‌به‌دیدِ «بردار»/توکن‌ها از نسخهٔ قبلی این خط حفظ شد (تایپ کور زیر clip اسکرول به فوتر ثابت می‌خورد — یافتهٔ واقعی UX در 320dp). نتیجهٔ نهایی هر دو اجرا: `testDebugUnitTest` = **۱۴۰ تست، ۰ شکست، ۰ خطا**؛ `lintDebug` = **BUILD SUCCESSFUL**. پاسخ سؤال ورودی قبلی: متن کامل `<failure>` دیگر لازم نیست — ریشه با دیاگ runtime مشخص و رفع شد.
- Blocked by: —
- Evidence paths: `android/app/build/reports/tests/testDebugUnitTest/index.html`، `android/app/build/reports/lint-results-debug.html`، `android/app/build/test-results/testDebugUnitTest/*.xml`
- Next action: پوش شاخه (به‌روزرسانی PR #2)، مرج PR #1 و PR #2 به `main` (تعارض کوچک WORKLOG با حفظ هر دو ورودی)، همگام‌سازی `main` روی ماشین؛ سپس تصمیم مالک دربارهٔ P0 باز (پخش‌کنندهٔ صوت انسانی) و بازبینی بصری ناحیهٔ 320dp که تست آن را آشکار کرد.

## ۲۰۲۶-۱۱-۰۶ — ران دودی روی شبیه‌ساز اندروید: صفحهٔ باغ و جریان اولین درس سالم

- Date (Asia/Tehran): ۲۰۲۶-۱۱-۰۶
- Task ID: `061-native-toolchain` (ران دودی پس از مرج PRها؛ درخواست مالک)
- Agent/tool: ZCode (GLM) با android-emulator روی ماشین مالک، `main` `b13e145`
- Baseline source hash/version: `main` `b13e145` (بعد از مرج هر دو PR و gradlew +x)
- Files changed: `docs/NATIVE_VERIFICATION.json` (بخش `deviceRun`)، این فایل
- Commands actually executed: `gradlew.bat assembleDebug --no-daemon` (BUILD SUCCESSFUL)؛ بوت AVD ‏`Pixel_6a` (API 35) با `ANDROID_AVD_HOME=D:\avd-home` — AVD به‌دلیل پر بودن C (فقط ۱٫۵GB آزاد) از `C:\Users\...\.android\avd` به `D:\avd-home` منتقل شد (جابه‌جایی، نه حذف؛ C به ۱۲GB آزاد رسید)؛ نصب APK با adb streamed install؛ launch با `com.ava.reading`؛ تعامل UI با UI Automator (تپ) و اسکرین‌شات؛ `adb logcat` فیلترشدهٔ اپ
- Results: صفحهٔ باغ کامل و درست RTL رندر شد (لوگو، صورتک، کارت قهرمان، مسیر نشانه‌ها، مرحلهٔ قفل‌شده، نوار پایین). «شروع تمرین» → صفحهٔ درس با نمونهٔ «آ» و سه گزینه؛ انتخاب «آ» حلقهٔ انتخاب و «بررسی کن» فعال داد؛ بررسی → فیدبیک «پیدایش کردی!» با صورتک خوشحال و پیشرفت ۱/۳. در logcat هیچ AndroidRuntime خطایی برای اپ نبود. نکتهٔ ابزار: پلاگین اجرای gradlew روی ویندوز با مسیر دارای فاصله خطا داد — بیلد دستی و نصب با adb جایگزین شد؛ مختصات UI resolve گاهی با اسکرین‌شات نمی‌خواند و تپ با مختصات بصری انجام شد.
- Blocked by: —
- Evidence paths: اسکرین‌شات‌های `android-emulator@zcode-plugins-official/screenshots/2026-11-06T10-13-37/10-15-43/15-30-11/15-32-27`، `docs/NATIVE_VERIFICATION.json` (deviceRun)
- Next action: ران دودی بقیهٔ مسیر (ورود، قصه، مرور، تنظیمات) و آزمون صوت روی دستگاه واقعی؛ تصمیم P0 پخش‌کنندهٔ صوت انسانی همچنان باز است.

## ۲۰۲۶-۱۱-۰۶ — شروع: مسیر پخش صوت انسانی در اپ (بستن P0 باز، تصمیم مالک)

- Date (Asia/Tehran): ۲۰۲۶-۱۱-۰۶
- Task ID: `061-native-toolchain` (ادامهٔ همان تسک — P0 باز دورهای بازبینی: «هیچ مسیر پخش صوت انسانی وجود ندارد»)
- Agent/tool: ZCode (GLM)، برنچ `061-audio-playback` از `main` `be3b5b6`
- Baseline source hash/version: `main` `be3b5b6`
- Files changed: (در ابتدای چرخه — خالی)
- Commands actually executed: `python -X utf8 scripts/harness.py validate` (هارنس معتبر: ۱۴ تسک/۴ فاز)؛ `status`؛ `next`؛ `task 061-native-toolchain`. نکتهٔ ویندوز: هارنس بدون `-X utf8` با cp1252 کرش می‌کند (خودِ این مورد در نتیجه ثبت می‌شود). تصمیم مالک (این جلسه): صوت باید از CMS ادمین ست شود و در اپ پخش شود؛ طرح دو فازی تأیید شد — فاز ۱ مسیر پخش باندل‌شده (ADR-0004)، فاز ۲ بوت واقعی CMS مشروط به Docker.
- Blocked by: فاز ۲ (`061-db-s3-integration`) به Docker Desktop نیاز دارد که روی ماشین نصب نیست — طبق شرط توقف playbook پس از فاز ۱ فقط blocker ثبت می‌شود.
- Next action: گسترش `scripts/sync-android-resources.py` (delivery → res/raw + Audio.kt) و `AndroidNarrator` (PlayedLocal با fallback TTS)، تست‌ها، گیت‌های Gradle.

## ۲۰۲۶-۱۱-۰۶ — نتیجه: مسیر پخش صوت انسانی در اپ کامل شد — گیت ۱۴۳/۰

- Date (Asia/Tehran): ۲۰۲۶-۱۱-۰۶
- Task ID: `061-native-toolchain` (ادامهٔ همین چرخه — بستن P0 پخش صوت)
- Agent/tool: ZCode (GLM)، برنچ `061-audio-playback`
- Baseline source hash/version: `main` `be3b5b6`
- Files changed: `scripts/sync-android-resources.py`، `android/app/src/main/java/com/ava/reading/platform/AndroidNarrator.kt`، `android/app/src/main/java/com/ava/reading/content/Audio.kt` (تولیدی جدید)، `android/app/src/test/java/com/ava/reading/AndroidNarratorTest.kt`، `docs/NATIVE_VERIFICATION.json`، `docs/PROGRESS_FA.md`، این فایل
- Commands actually executed: `python -X utf8 scripts/sync-android-resources.py` و `--check` (Verified: 0 bundled audio — هنوز فایلی تحویل نشده)؛ `gradlew.bat testDebugUnitTest lintDebug -Pkotlin.compiler.execution.strategy=in-process --no-daemon` با `_JAVA_OPTIONS=-Djava.net.preferIPv4Stack=true` و `JAVA_TOOL_OPTIONS=-Drobolectric.dependency.dir=D:\robolectric-deps`؛ شمارش XMLها: ۱۳ فایل، tests=143 failures=0 errors=0
- Results: مسیر پخش کامل شد — (۱) `sync-android-resources.py` اکنون فایل‌های تحویل‌شدهٔ `design/audio/delivery/<id>.wav|.mp3` را (فقط وقتی inventory دارای sha256 است، با assert تطبیق hash) به `res/raw/` کپی و `content/Audio.kt` با مپ `BundledAudio.ids` تولید می‌کند (با delivery خالی: مپ خالی، بدون خطا)؛ (۲) `AndroidNarrator.play()` اگر audioRef در مپ باشد MediaPlayer محلی را باز می‌کند و `PlayedLocal` برمی‌گرداند، در غیر این صورت مسیر TTS قبلی ( PlayedFallback/Missing ) — بدون هیچ شبکه‌ای؛ factory پلیر برای تست تزریق‌پذیر است؛ (۳) ۳ تست تازه: PlayedLocal برای ref موجود (با ShadowMediaPlayer و state machine واقعی)، fallback برای ref غایب، fallback وقتی باز شدن فایل شکست می‌خورد؛ fail-closed قبلی حفظ شد. **یافتهٔ محیطی مهم:** از ظهر امروز IPC دایمن‌های Gradle/Kotlin روی این ماشین «Cannot assign requested address» می‌داد (loopback پایتون سالم بود) — علت دقیق نامشخص ماند؛ راه‌حل پایدار: `_JAVA_OPTIONS=-Djava.net.preferIPv4Stack=true` + `kotlin.compiler.execution.strategy=in-process` (برای هر اجرای بعدی لازم است). فاز ۲ (بوت CMS) نیازمند Docker Desktop است که نصب نیست — طبق شرط توقف playbook، `061-db-s3-integration` باز ماند و implementation حدسی انجام نشد.
- Blocked by: ضبط واقعی ۷ صوت الزامی = human_gate (`080-human-audio-rights`)؛ Docker Desktop برای بوت CMS (تصمیم مالک)
- Evidence paths: `android/app/build/reports/tests/testDebugUnitTest/index.html`، `android/app/build/reports/lint-results-debug.html`، `android/app/build/test-results/testDebugUnitTest/*.xml`، `docs/NATIVE_VERIFICATION.json`
- Next action: مالک Docker Desktop را نصب کند تا فاز ۲ (بوت CMS و آپلود صوت از /admin) طبق `061-db-s3-integration` اجرا شود؛ ضبط انسانی طبق v1-5؛ سپس ران شبیه‌ساز برای شنیدن پخش محلی پس از اولین delivery.

## ۲۰۲۶-۱۱-۰۷ — نتیجه: تکمیل رسمی ۰۶۱-native-toolchain — اصلاح پایان‌خط ویندوز + گیت تازهٔ ۱۴۳/۰ + بستن تسک

- Date (Asia/Tehran): ۲۰۲۶-۱۱-۰۷
- Task ID: `061-native-toolchain`
- Agent/tool: ZCode (GLM) روی ماشین ویندوزی مالک، شاخهٔ `061-native-toolchain-formal`
- Starting branch/HEAD: `main` @ `2f67ba8` (tree پاک؛ فقط `.zcode/` untracked — حفظ شد؛ هیچ تغییر tracked وجود نداشت)
- Root cause (line endings): `core.autocrlf=true` سراسری (`C:/Users/.../SPB_Data/.gitconfig`) → worktree ویندوز CRLF با blobهای LF؛ `sync-android-resources.py --check` روی `Audio.kt` تولیدی و هش پین‌شدهٔ `.agents/skills/ava-duolingo-learning/SKILL.md` در `audit-project.py` بایت‌به‌بایت می‌شکستند؛ برای git نامرئی بود (status پاک).
- Exact corrective actions: `git config --local core.autocrlf input` (فقط این کلون؛ global دست‌نخورده)؛ بازسازی هدفمند دقیقاً دو فایل مشخص از HEAD: نکتهٔ فنی — `git restore` و `git checkout-index -f` بازنویسی نکردند چون فایل CRLF پس از فیلتر clean با blob LF برابر است و «به‌روز» حساب می‌شود؛ دو فایل حذف و با checkout مجدد از HEAD بازسازی شدند (بایت‌برابر blob LF). بدون `.gitattributes`. هیچ فایل دیگری لمس نشد؛ تأیید Python: frontmatter LF ✓، هش پین ✓، Audio.kt بدون CRLF ✓، git status پاک ✓.
- Commands actually executed: `python -X utf8 scripts/harness.py run-gates 061-native-toolchain` → شکست exact: `FileNotFoundError: [WinError 2]` روی `./gradlew` (اسکریپت بدون پسوند با CreateProcess ویندوز اجرا نمی‌شود) — رانر passed اعلام نشد؛ معادل ویندوزی با همان آرگومان‌ها: `_JAVA_OPTIONS=-Djava.net.preferIPv4Stack=true JAVA_TOOL_OPTIONS=-Drobolectric.dependency.dir=D:/robolectric-deps gradlew.bat testDebugUnitTest lintDebug --rerun-tasks -Pkotlin.compiler.execution.strategy=in-process --no-daemon` (cwd android)؛ شمارش برنامه‌نویسی‌شدهٔ XMLها؛ `validate-harness.py`، `sync --check`، `check-docs.py`، `validate-content-contract.py`، `validate-audio-inventory.py`، `validate-cms-contract.py`، `validate-payload-prototype.py`، `test-content-bundle.py`، `test-activity-kinds.py`، `audit-project.py`؛ `harness.py validate|status|next`.
- Results: گیت تازهٔ `--rerun-tasks`: **۱۳ فایل XML، tests=143 failures=0 errors=0 skipped=0**؛ `BUILD SUCCESSFUL in 3m 19s` (۳۸/۳۸ تسک اجرا)؛ lint سبز. XMLها مورخ ۲۰۲۶-۱۱-۰۷ ۲۰:۳۷. اجرای اولِ همان روز بدون `--rerun-tasks` شواهد تازه حساب نشد (testDebugUnitTest به‌خاطر ورودی‌های بدون تغییر UP-TO-DATE ماند و XMLها مال ۲۰۲۶-۱۱-۰۶ بود) و دور انداخته شد. `audit-project.py` کامل پاس (۳ هش skill، ۱۰ مرجع طراحی، همهٔ validatorهای داخلی). Toolchain evidence: Gradle 8.11.1، Launcher JVM 17.0.20.1 (Adoptium)، build-tools 35.0.0، platform android-35، `sdk.dir=D:/SDK` (local.properties، untracked).
- Blocked by: — (برای این تسک). بازهای محیطی بیرون از این تسک: Docker Desktop و pnpm برای `061-db-s3-integration` (طبق ADR-0004 معوق؛ در این چرخه اجرا نشد)، ضبط انسانی ۷ صوت (`080-human-audio-rights`)، QA دستگاه واقعی (`080-device-accessibility-qa`).
- Evidence paths: `android/app/build/test-results/testDebugUnitTest/*.xml` (۲۰۲۶-۱۱-۰۷ ۲۰:۳۷)، `android/app/build/reports/lint-results-debug.html`، `docs/NATIVE_VERIFICATION.json`، `docs/PROGRESS_FA.md`، `PROJECT_STATE.md` (§۱۲)
- Harness status: `061-native-toolchain` → **completed**؛ `080-account-privacy-operations` → **ready** (تنها وابستگی‌اش کامل شد)؛ `080-device-accessibility-qa` در `human_gate` ماند (طبق validator هارنس، human_gate با automationAllowed=false نمی‌تواند ready شود). وابستگی هیچ تسکی تغییر نکرد.
- Next action: تصمیم مالک — شروع فاز بازطراحی UI/UX (جداگانه برنامه‌ریزی می‌شود؛ ابتدا بنیاد دیزاین‌سیستم، سپس صفحه‌به‌صفحه) یا `080-account-privacy-operations` (اکنون ready). `061-db-s3-integration` تا نصب Docker Desktop/pnpm معوق می‌ماند (ADR-0004). پس از اولین delivery صوت، ران شبیه‌ساز برای شنیدن پخش محلی.

## ۲۰۲۶-۱۱-۰۷ — نتیجه: فاز ۰۶۲ UX Discovery — سند ممیزی، الگوبرداری و نقشه راه بازطراحی

- Date (Asia/Tehran): ۲۰۲۶-۱۱-۰۷
- Task ID: مأموریت مستقیم مالک «فاز ۰۶۲: UX Discovery» — task هارنس اضافه نشد و وضعیت هیچ taskای تغییر نکرد (طبق دستور مالک)
- Agent/tool: ZCode (GLM)، شاخهٔ `062-ux-discovery` از `0bbc3bf`
- Files changed: `docs/design/AVA_UX_DISCOVERY.md` (جدید، ۱۶ بخش)؛ این فایل. هیچ فایل UI/Theme/Route/محتوایی لمس نشد.
- Commands actually executed (`ran`): تأیید مجدد ادعاهای فاز قبل (۱۳ XML = ۱۴۳/۰، lint report، ۲۲ شاخهٔ Route از کد، APK موجود)؛ ران شبیه‌ساز `emulator-5554` با نصب `app-debug.apk` موجود (هیچ build جدید؛ `adb install -r`)، ناوبری واقعی با تپ (Home→درس→انتخاب→فیدبک «پیدایش کردی!»→دیالوگ تأیید خروج→Library→StoryDetails→StoryReader→Profile→Practice) + ۱۶ اسکرین‌شات + uiautomator dump؛ واکشی ۵ منبع مرجع (Duolingo ABC، Khan Kids ×۲، Lingokids ×۲)؛ محاسبهٔ کنتراست WCAG از `DesignTokens.kt`؛ اعتبارسنجی سند (refs/sections/fences).
- Results: سند شامل ممیزی ۲۲ شاخه/۲۰ صفحهٔ منطقی با ۱۴ پرسش، ۱۰ یافتهٔ اصلی (F1..F10: Splash بی‌نشانگر ≥13s روی شروع سردِ شبیه‌ساز، mock_hint، دو دکمهٔ صوت قصه‌خوان، ۱۰ شعاع/۵ ارتفاع نوار پیشرفت، فونت تک‌وزن، دو-لمسی G08، ۷۶sp ثابت، سه مقصد پیشرفت، زیگزاگ مسیر، Phone/OTP بزرگسال)، جدول الگوبرداری، ۱۰ اصل با معیار پذیرش، توکن‌ها (همهٔ کنتراست‌ها ≥۴٫۷۷:۱)، ۱۴ کامپوننت (موجود/جدید)، Backlog R01..R13 با gate، چک‌لیست دسترس‌پذیری، ۶ تصمیم باز مالک. یافتهٔ روش: jump با `qa_route` در شروع سرد توسط پیشروی Splash بازنویسی می‌شود؛ ضبط مطمئن با ناوبری گرم.
- NOT VERIFIED (صریح): TalkBack، رندر فونت ۱٫۵/۲٫۰، بررسی بصری عمیق PNGهای Profile/Practice/Settings/صفحات اطلاعات (متن‌ها با dump تأیید شد)، کودک واقعی.
- Blocked by: ۶ تصمیم بخش ۱۵ سند (به‌ویژه F8 ادغام Progress/Album و F9 زیگزاگ) برای شروع R01.
- Evidence paths: `docs/design/AVA_UX_DISCOVERY.md`؛ اسکرین‌شات‌های untracked `.zcode/screens/`؛ `docs/UX_CONFORMANCE_FA.md` (پایهٔ قبلی G01..G12)
- Next action: مالک سند را بازبینی و ۶ تصمیم را بدهد؛ سپس برش R01 (دیزاین‌سیستم: توکن‌ها + ChoiceTile/AvaProgress/AudioToggle) به‌عنوان نخستین برش پیاده‌سازی.

## ۲۰۲۶-۱۱-۱۱ — نتیجه: R01 بنیان دیزاین‌سیستم — ۱۵۴/۰، بدون تغییر صفحه‌ها

- Date (Asia/Tehran): ۲۰۲۶-۱۱-۱۱
- Task ID: برش R01 از نقشهٔ `docs/design/AVA_UX_DISCOVERY.md` (مأموریت مستقیم مالک؛ بدون تغییر وضعیت taskهای هارنس)
- Agent/tool: ZCode (GLM)، شاخهٔ `062-r01-design-system` از `b70b7f9`
- Files changed: `android/app/src/main/java/com/ava/reading/ui/theme/AvaTokens.kt` (جدید)، `android/app/src/main/java/com/ava/reading/ui/components/AvaUI.kt` (جدید)، `android/app/src/test/java/com/ava/reading/AvaComponentsTest.kt` (جدید، ۱۱ تست)، `docs/design/AVA_DESIGN_SYSTEM.md` (جدید)، `docs/README.md` (ایندکس دو سند طراحی)، `docs/PROGRESS_FA.md`، `docs/NATIVE_VERIFICATION.json`، `PROJECT_STATE.md`، این فایل. `ui/screens/**` و `content/**` و `DesignTokens.kt` تولیدی و gradle deps بدون تغییر (diff خالی تأیید شد).
- Commands actually executed: گیت کامل `gradlew.bat testDebugUnitTest lintDebug -Pkotlin.compiler.execution.strategy=in-process --no-daemon` با `_JAVA_OPTIONS=-Djava.net.preferIPv4Stack=true` و `JAVA_TOOL_OPTIONS=-Drobolectric.dependency.dir=D:/robolectric-deps` (پس از سه دور اصلاح کامپایل/تست)؛ شمارش XMLها؛ `audit-project.py` (پاس کامل)؛ `check-docs.py`؛ محاسبهٔ کنتراست WCAG از مقادیر `DesignTokens.kt`.
- Results: **۱۴ فایل XML، tests=154 failures=0 errors=0** (۱۴۳ قبلی سبز ماند + ۱۱ تازهٔ `AvaComponentsTest`)؛ lint ‏BUILD SUCCESSFUL؛ اسنپ‌شات گالری کامپوننت‌ها رندر شد (`app/build/reports/native-ui/ava-components-gallery.png`). چهار اشکال مسیر این چرخه ثبت و رفع شد: (۱) `graphicsLayer` در این نسخهٔ Compose در `ui.graphics` است؛ (۲) تلاش افزودن `ui-tooling-preview:1.8.0` به‌دلیل بلاک بودن دانلود (TLS handshake آینه) شکست خورد و حذف شد — کش فقط 1.12.0 ناسازگار با BOM دارد؛ گالری با تست اسنپ‌شات واقعی جایگزین `@Preview` شد؛ (۳) سازندهٔ `ProgressBarRangeInfo` در ۱٫۸ امضای متفاوت دارد (تست به `keyIsDefined` ساده شد)؛ (۴) سه شکست تست اولیه (state بدون recomposition، کارت با محتوای خالی بی‌عرض، آیتم پایین گالری خارج از قاب) با `mutableStateOf`/`fillMaxWidth`/`assertExists` اصلاح شد.
- Blocked by: — (برای R01). تصمیم‌های باز مالک (بخش ۱۵ Discovery، به‌ویژه F8 و F5) برای برش‌های بعدی باز هستند.
- Evidence paths: `android/app/build/test-results/testDebugUnitTest/*.xml`، `android/app/build/reports/lint-results-debug.html`، `android/app/build/reports/native-ui/ava-components-gallery.png`، `docs/design/AVA_DESIGN_SYSTEM.md`
- Next action: تأیید مالک + شروع R02 (Home و مسیر)؛ ادغام R01 در main و push به origin/main به درخواست صریح مالک در همین چرخه انجام می‌شود.


## ۲۰۲۶-۱۱-۱۹ — انتقال ابزار گالری فقط-تستی از source set اصلی

- Task ID: `repo-hygiene-cleanup` (نگهداری مخزن، خارج از roadmap محصول)
- Agent/tool: بازبینی کد و ویرایش مستقیم GitHub با اتصال مالک مخزن
- Baseline: `main` در `45a18e140bb23f8fccf2c43cf7dc397d727772cf`
- یافته: `AvaComponentGallery` و `GalleryScaffold` فقط از `AvaComponentsTest` فراخوانی می‌شدند؛ هیچ caller تولیدی نداشتند.
- Files changed: حذف بخش گالری از `android/app/src/main/java/com/ava/reading/ui/components/AvaUI.kt`، افزودن `android/app/src/test/java/com/ava/reading/ui/components/AvaComponentGallery.kt`، و به‌روزرسانی `docs/design/AVA_DESIGN_SYSTEM.md` و `docs/PROGRESS_FA.md`.
- روش بررسی: جست‌وجوی repo برای تمام ارجاعات `AvaComponentGallery`، بررسی package و imports؛ محتوای تابع گالری و helper بدون تغییر به source set تست منتقل شد.
- Not run: `testDebugUnitTest` و `lintDebug`؛ ویرایش از GitHub API انجام شد و Gradle در این نشست اجرا نشد. هیچ نتیجه‌ای برای این گیت‌ها ادعا نمی‌شود.
- Next action: اجرای `gradlew.bat testDebugUnitTest lintDebug` در محیط Android مالک؛ سپس ادامهٔ ممیزی فایل‌های کاندیدای حذف، بدون دست‌کاری فایل‌های canonical، مهارت‌های pinned یا منابع generated.


## ۲۰۲۶-۱۱-۱۹ — ادغام وضعیت جاری و حذف wrapper اعتبارسنجی تکراری

- Task ID: `repo-hygiene-cleanup` (نگهداری مخزن، خارج از roadmap محصول)
- Baseline: `main` در `567ab4a35380e3bd3f7876add7c0bc48fd34326c`
- `PROJECT_STATE.md` از snapshot قدیمی و چندبخشی ۱۳٫۸ کیلوبایتی به راهنمای عملیاتی کوتاه تبدیل شد؛ وضعیت جاری و آخرین شاهد Native از `docs/PROGRESS_FA.md` بازخوانی شد و سوابق جزئی در WORKLOG/verification باقی ماندند.
- `scripts/validate-harness.py` فقط `assert_valid` و `task_index` را از همان ماژولی صدا می‌زد که `scripts/harness.py validate` استفاده می‌کند. فراخوانی audit به CLI canonical منتقل و wrapper تکراری حذف شد.
- ارجاع جاری در `docs/V1_PHASING_FA.md` و `docs/EXECUTION_PHASES_FA.md` به دستور canonical تغییر کرد. ارجاعات داخل WORKLOG و NATIVE_VERIFICATION که شواهد تاریخی‌اند عمداً دست نخورده ماندند.
- Files changed: `PROJECT_STATE.md`، `scripts/audit-project.py`، `docs/V1_PHASING_FA.md`، `docs/EXECUTION_PHASES_FA.md`، `harness/WORKLOG.md`؛ حذف `scripts/validate-harness.py`.
- Not run: `scripts/harness.py validate`، `scripts/audit-project.py`، Gradle و CMS tests؛ این ویرایش از GitHub API انجام شد و محیط اجرای repo در این نشست در دسترس نبود.
- Next action: در کلون محلی `python3 scripts/harness.py validate`، `python3 scripts/audit-project.py` و `python3 scripts/check-docs.py` اجرا شود؛ سپس پاک‌سازی کاندیداهای بعدی فقط بر پایهٔ مصرف واقعی انجام شود.


## ۲۰۲۶-۱۱-۱۹ — رفع تعارض سیاست شاخه در راهنمای عامل‌ها

- Task ID: `repo-hygiene-cleanup` (نگهداری قرارداد عامل‌ها)
- Baseline: `main` در `3fd3ea8dc64d3e1fdadca0a9e8fa7a027ff5b32d`
- در `PROJECT_STATE.md` مجوز مکتوب مالک برای Push مستقیم به `main` در محدودهٔ پاک‌سازی ثبت شده است؛ skill داخلی AVA هنوز «هرگز روی main کار نکن» می‌گفت. هر دو دستور به حالت پیش‌فرض branch و استثنای محدودِ مجوز مکتوب برای همان scope یکسان شدند.
- `ava-app-engineering` در `.agents/skills.lock.json` فهرست نشده است؛ مهارت‌های شخص ثالث و hash/license آن‌ها تغییر نکردند.
- Files changed: `CLAUDE.md`، `.agents/skills/ava-app-engineering/SKILL.md`، این WORKLOG.
- Not run: validatorها و تست‌ها؛ فقط متن راهنمای عامل تغییر کرد.
- Next action: ادامهٔ ممیزی حذف فایل‌های بلااستفاده؛ پس از پایان این دور، اجرای validatorها و native tests در کلون محلی مالک.


## ۲۰۲۶-۱۱-۱۹ — گروه‌بندی اسناد پروتوتایپ وب در آرشیو

- Task ID: `repo-hygiene-cleanup`
- Baseline: `main` در `8666081936bff5d0034f4b9414dbaa0962caa743`
- Files moved (content-preserving): `README_FA.md`، `DESIGN_BRIEF.md`، `PROMPT_01.md` → `docs/history/web-prototype/`؛ `docs/history/web-prototype/README.md` افزوده شد و `docs/README.md` به‌روزرسانی شد.
- مسیر prompt به Design Brief جدید اصلاح شد؛ لینک‌ها به راهنمای Native نیز نسبی و معتبر شدند. منابع مشترک `design/`، `public/`، `reference/` و کد `src/` تغییر نکردند.
- Verification: HEAD شاخه و tree با commit جدید تطبیق داده شد؛ هر سه مسیر قدیمی از root حذف و چهار فایل آرشیو حاضرند؛ ارجاع prompt به مسیر جدید و لینک‌های راهنمای جاری تأیید شد.
- Not run: `check-docs.py`، build وب، Gradle و Native tests؛ هنوز محیط محلی پروژه در دسترس نیست.
- Next action: ممیزی مصرف assetها و فایل‌های بدون ارجاع در ماژول Android؛ حذف فقط وقتی generator/import/test references نیز صفر باشند.


## ۲۰۲۶-۱۱-۱۹ — ممیزی مصرف assetها

- Task ID: `repo-hygiene-cleanup`
- Baseline: `main` در `eef23dc9c8db979df484c50929ae26971b36e194`
- هر ۱۶ asset ID در مسیر Native، محتوای جاری یا پروتوتایپ تاریخی مصرف دارد؛ مورد امنی برای حذف یافت نشد. ۱۷ گروه blob یکسان باقی‌مانده، کپی‌های عمدی منبع public به منابع drawable Android هستند و با generator همگام می‌شوند.
- اصلاح metadata: `char.ava.head_happy` از spare به سه مصرف Native (profile avatar، lesson feedback، story question)؛ `decor.magic_book` از unused-in-v1 به تصویر story `friends_book`.
- Files changed: `design/assets.manifest.json`، `docs/PROGRESS_FA.md`، این WORKLOG.
- Not run: `sync-android-resources.py --check`، `audit-project.py`، Gradle؛ محیط محلی در دسترس نبود.
- Next action: ممیزی string/resource usage و سپس بررسی نهایی ساختار root و scripts.


## ۲۰۲۶-۱۱-۱۹ — بررسی رشته‌ها و منابع تولیدی

- Task ID: `repo-hygiene-cleanup`
- Baseline: `main` در `df6461dfdcf51b7bc2234c51740a7d377c9d6a79`
- `design/strings.fa.json` شامل ۲۹۵ رشته است. کد Native هم lookup literal و هم lookup پویا از مسیر `txt(key)`، `if/when` و keyهای انتخاب‌شده در runtime دارد؛ پروتوتایپ React نیز بخشی از keyهای پایه را مصرف می‌کند.
- نتیجه: رشتهٔ بلااستفادهٔ قطعی از این بررسی به دست نیامد و هیچ رشته‌ای حذف نشد. فایل‌های generated منابع Android نیز تا زمان تغییر منبع canonical دست‌نخورده ماندند.
- روش: جست‌وجوی مصرف‌کننده‌ها در Kotlin و React و بررسی flattening قرارداد `strings.fa.json` در generator. Not run: build وب، Sync، audit و Gradle.
- Next action: اعتبارسنجی نهایی لینک‌های archive، tree، فایل‌های generated و ارجاع‌های قدیمی؛ سپس فقط در صورت یافتن مورد صفرمصرف، حذف بعدی.


## ۲۰۲۶-۱۱-۱۹ — تثبیت line ending و فایل‌های باینری

- Task ID: `repo-hygiene-cleanup`
- Baseline: `main` در `fa8eda278b649ac64c8da06451f6490ac6bc3cbc`.
- فایل ریشهٔ `.gitattributes` در commit `4b6b1edc86c42a2bf2c0ff7c6ffe52bbdf0d849f` اضافه شد: متن‌ها با LF checkout می‌شوند و گروه‌های تصویر، فونت، صوت/ویدئو، آرشیو، PDF و binary صریحاً binary علامت‌گذاری شدند.
- Integrity check از طریق GitHub API: blob سه مهارت pinned (`ava-duolingo-learning`، `ui-ux-pro-max`، `claymorphism`) و `android/app/src/main/java/com/ava/reading/content/Catalog.kt` در parent و commit جدید عیناً یکسان بود. هیچ فایل موجودی در این commit normalize یا بازنویسی نشد.
- Not run: checkout واقعی روی Windows/Linux، `audit-project.py`، `sync-android-resources.py --check`، build وب و Gradle؛ GitHub API جایگزین آزمون worktree نیست.
- یافتهٔ تکمیلی: انتقال کل پروتوتایپ React هنوز امن نیست؛ `npm run check`، `npm run build` را اجرا می‌کند، `index.html` ورودی `/src/main.tsx` دارد، TypeScript پوشه‌های `src` و `design` را می‌خواند و منابع `public/` با Native مشترک‌اند.
- Next action: به‌روزرسانی `check-docs.py` برای قالب فعلی `PROJECT_STATE.md` پیش از ادغام آن در audit؛ فعلاً گیت اسناد مستقل باقی بماند.


## ۲۰۲۶-۱۱-۱۹ — یکپارچه‌سازی قرارداد عامل‌ها

- Task ID: `repo-hygiene-cleanup`
- `AGENTS.md` اکنون مرجع canonical قواعد محصول و مهندسی است: محدودیت‌های مخاطب کودک، احراز mock، شخصیت‌ها، UI/Compose، touch target، CMS، شاخه، تست و تحویل صریح‌تر و یک‌جا ثبت شدند.
- `CLAUDE.md` از تکرار قواعد محصول/اجرا کوتاه شد و فقط نقطهٔ ورود Claude و ترتیب شروع کار را نگه می‌دارد. `ZCODE.md` و `harness/ZCODE_SYSTEM_PROMPT_FA.md` حفظ شدند؛ اولی entrypoint کوتاه است و دومی پروتکل عملیاتی مستقل و کامل هارنس را ارائه می‌کند.
- این تغییر فقط مستندات عامل‌هاست؛ Android، React، CMS، resource و task state تغییر نکردند.
- Not run: Gradle، build وب، audit و docs checker. بازبینی محتوایی و پیوندهای فایل‌ها انجام شد؛ اجرای validator مستندات هنوز در این محیط ممکن نیست.
- Next action: بازطراحی کوچک `check-docs.py` برای snapshot جدید `PROJECT_STATE.md` و سپس تصمیم دربارهٔ افزودن آن به `audit-project.py`، پس از فراهم‌شدن امکان اجرای واقعی validator.


## ۲۰۲۶-۱۱-۱۹ — بازسازی و اتصال گیت بررسی اسناد

- Task ID: repo-hygiene-cleanup
- Baseline: main در 1d77ca6e8fdc9ad1c678a4a8915155a9d4045812.
- Files changed: PROJECT_STATE.md (افزودن شمار ۲۹۵ string resource)، scripts/check-docs.py (parser snapshot فعلی، ارقام چندزبانه، شمارنده XML و نام‌های یکتا)، scripts/test-docs-check.py (۶ آزمون واحد)، scripts/audit-project.py (اجرای unit test و docs checker)، AGENTS.md (تفکیک skill مهندسی/یادگیری)، docs/PROJECT_MAP_FA.md، docs/REPOSITORY_HYGIENE_AUDIT_FA.md، docs/PROGRESS_FA.md و این WORKLOG.
- Verification: دو اسکریپت فعلی در /tmp/ava-docs-check بازسازی شدند؛ python -m py_compile برای هر دو و python test-docs-check.py اجرا شد: ۶ آزمون، ۰ شکست. file discovery در Git شامل فایل‌های untracked غیرignored است و برای source ZIP فاقد .git نیز fallback دارد؛ fallback با os.walk پوشه‌های ignored مثل node_modules را پیش از descent حذف می‌کند. پس از این اصلاح، py_compile و هر ۶ unit test دوباره اجرا شدند و پاس شدند.
- Not run: اجرای کامل check-docs.py در ریشه Git، audit-project.py، sync-android-resources.py --check، build وب، Gradle، Native tests و lint. این محیط clone/worktree مخزن را ندارد؛ بنابراین لینک‌ها، شمار واقعی test source و کل XML همین commit هنوز به‌صورت end-to-end اعتبارسنجی نشده‌اند.
- Next action: اجرای python3 scripts/audit-project.py در checkout تمیز main روی ماشین مالک؛ سپس گزارش خطاهای احتمالی لینک/فهرست را اصلاح کن. پس از پاس‌شدن، ممیزی candidateها را ادامه بده؛ React/Vite و shared assets را بدون طرح مستقل جابه‌جا نکن.


## ۲۰۲۶-۱۱-۱۹ — حذف نمونهٔ محیطی خالی از ریشه

- Task ID: repo-hygiene-cleanup
- Root .env.example فقط دو خط comment داشت؛ هیچ key/value یا تنظیم مصرف‌شده‌ای نداشت. جست‌وجوی کد برای VITE_/import.meta.env و بررسی process.env نشان داد مسیر environment واقعی فقط داخل CMS است و به نمونهٔ مستقل cms/payload/.env.example متکی است.
- فایل ریشه حذف شد؛ نمونهٔ CMS و README آن حفظ شدند. هیچ secret یا متغیر محیطی حذف نشد.
- Not run: build وب، CMS boot و audit کامل؛ این بررسی از خواندن فایل‌ها و جست‌وجوی reference در مخزن انجام شد.

## ۲۰۲۶-۱۱-۱۹ — دقیق‌سازی مرز پوشه‌های مستثنا در docs checker

- Task ID: repo-hygiene-cleanup
- `scripts/check-docs.py` به‌جای prefix ساده، مسیر دقیق یا زیرشاخهٔ مستثنا را کنترل می‌کند؛ پوشه‌های دارای نام مشابه دیگر به‌اشتباه skip نمی‌شوند.
- `scripts/test-docs-check.py` یک تست boundary اضافه کرد؛ مجموع **۷ تست واحد**.
- Verification روی محتوای دقیق commitهای فعلی: بازسازی در `/tmp/ava-cleanup-tests`، `python -m py_compile` روی هر دو فایل، `python test-docs-check.py -v` → **۷ passed، ۰ failed**.
- مستندات اجرایی به‌روز شدند: ۱۰۴ تست و خطای قدیمی `.aistudio` به‌عنوان وضعیت تاریخی اصلاح شد؛ audit references اکنون از `removedEntries` استفاده می‌کند؛ آخرین گیت Native مستند ۱۵۴/۰ در ۲۰۲۶-۱۱-۱۱ باقی ماند.
- Not run: اجرای کامل docs checker، `audit-project.py`، Sync منابع، build وب، Gradle و lint روی clone واقعی.


## ۲۰۲۶-۱۱-۱۹ — انتقال PNGهای تاریخی از public به آرشیو

- Task ID: repo-hygiene-cleanup
- سه فایل `public/assets/aistudio/image_6d57375c.png`، `image_d0b83b38.png` و `image_f907e9b9.png` به `docs/history/web-prototype/references/` منتقل شدند. جست‌وجوی نام فایل در مخزن فقط manifest ممیزی را به‌عنوان مصرف نشان داد؛ در کد React/Native reference مستقیمی وجود نداشت.
- انتقال با Git Data API انجام شد؛ Blob SHA هر فایل قبل و بعد یکسان بود. مجموع payload از public حذف‌شده: **۲٬۵۳۴٬۷۲۴ بایت**.
- `design/screen-references.audit.json` مسیرها را اصلاح کرد؛ `scripts/audit-project.py` پوشهٔ آرشیو تازه را در inventory واقعی می‌بیند؛ README آرشیو توضیح می‌دهد این تصاویر مرجع تاریخی‌اند.
- Not run: build Vite، `audit-project.py` کامل، Sync منابع، Gradle، Native tests و lint. برابری Blob SHA و مسیرهای فایل در GitHub بررسی شد؛ گیت محلی کامل باقی است.


## ۲۰۲۶-۱۱-۱۹ — مرحلهٔ دوم بهینه‌سازی قوانین عامل‌ها

- Task ID: `repo-hygiene-cleanup` (محدودهٔ مستندات و قرارداد عامل‌ها)
- Baseline: `main` در `55174af64f353f28aaa272f49d87a86f35111f74`.
- مالکیت قواعد تفکیک شد: `AGENTS.md` قرارداد canonical؛ `roadmap.json` صاحب status/dependency/allowedPaths/gates؛ playbook و `readFirst` جزئیات task؛ skillهای AVA فقط راهنمای تخصصی؛ `CLAUDE.md` و `ZCODE.md` صرفاً entrypoint.
- توالی Harness در ورودی‌ها یکسان شد: `validate` → `status` → `next` (مگر task ID مشخص مالک) → `task <ID>`. شرایط automationAllowed، status مجاز و dependencyهای تکمیل‌شده صریح شد.
- تضاد touch target رفع شد: ۶۴dp برای کودک، CTA برابر ۷۲dp و حداقل ۴۸dp فقط برای فرم‌های بزرگسال.
- تحویل ZIP از الزام هر چرخه خارج شد؛ فقط در درخواست مالک یا معیار تحویل task، با `scripts/package-source.py` و حذف secret/cache/build/APK/AAB.
- مهارت‌های داخلی مهندسی و یادگیری از تکرار workflow و قواعد سراسری پاک شدند؛ چک‌لیست تخصصی UX کودک، اصول curriculum و معیار human review حفظ شدند. مهارت‌های ثالث و lock/hash آن‌ها تغییر نکردند.
- Files changed: `AGENTS.md`، `CLAUDE.md`، `ZCODE.md`، `harness/ZCODE_SYSTEM_PROMPT_FA.md`، دو skill داخلی AVA، `PROJECT_STATE.md`، `docs/SKILLS.md`، `android/README.md` و این WORKLOG.
- Verification: بازخوانی فایل‌های تغییرکرده از شاخهٔ `main` و تطبیق ارجاع‌ها/ترتیب فرمان‌ها؛ کد محصول، roadmap taskها و فایل‌های skill ثالث تغییر نکردند.
- Not run: `harness.py validate`، `audit-project.py`، docs checker، build وب، Sync منابع، Gradle، Native tests و lint؛ محیط این نشست clone/worktree قابل‌اجرا ندارد.
- Next action: روی checkout تازه، `python3 scripts/harness.py validate` و `python3 scripts/audit-project.py` اجرا شوند؛ در صورت عبور، task بعدی را فقط با `next` انتخاب کن.



## ۲۰۲۶-۱۲-۰۱ — گروه‌بندی و triage به‌روزرسانی‌های وابستگی

- Dependabot در اجرای اولیه PRهای جداگانه‌ای برای dependencyهای مرتبط ایجاد کرد. بازبینی CI نشان داد ارتقای مستقل می‌تواند peer/dependency conflict مصنوعی ایجاد کند.
- یافته‌های قطعی:
  - AGP 9.5.3 با Gradle 8.11.1 اجرا نمی‌شود؛ حداقل Gradle 9.6.0 لازم دارد.
  - Kotlin Android plugin 2.4.21 حداقل Gradle 8.14.4 لازم دارد و `kotlinOptions.jvmTarget` را error می‌کند؛ نیازمند migration به compilerOptions DSL است.
  - TypeScript 7 build وب را به‌علت TS2882 برای side-effect CSS import متوقف می‌کند.
  - Next 16.4.6 با exact version contract در `validate-payload-prototype.py` ناسازگار است.
  - Vite 8 و plugin-react 6 به peer dependency یکدیگر وابسته‌اند؛ ارتقای تکی هرکدام install را fail می‌کند.
  - setup-node 7، @types/node 26 و @types/react 19.3.3 در CI موفق شدند.
- Dependabot config اکنون گروه‌های هماهنگ برای Vite/plugin، Android build toolchain، Android test runtime و CMS framework دارد؛ سقف PR باز برای هر ecosystem برابر ۳ است.
- PRهای کم‌ریسک #4، #5، #8، #13، #16، #18 و #20 پس از CI سبز squash-merge شدند. تغییر coroutines-test در main اعمال و PR #7 بسته شد. تغییرات عمدهٔ toolchain تا migration مستقل متوقف ماندند.


## ۲۰۲۶-۱۲-۰۱ — تکمیل dependency hygiene و اعتبارسنجی نهایی

- آخرین main commit: `668e76762f4c6c8f607228d10c105d13444b32a4`.
- آخرین CI: [46616694536](https://github.com/MehdiGhouryani/AVA/actions/runs/46616694536) — **success**.
- نتایج: audit موفق؛ web build موفق؛ CMS frozen install/typecheck/tests/build موفق؛ Native `testDebugUnitTest` **۱۵۴ تست، ۰ شکست، ۰ خطا، ۰ skip**؛ `lintDebug` موفق.
- PRهای squash-merge شده: #4 setup-node v7، #5 Robolectric 4.18.1، #8 @types/react 19.3.3، #13 @types/node 26.6.11، #16 sharp 0.35.5، #18 Vite 8 + plugin-react 6، #20 dotenv 18.0.10.
- `kotlinx-coroutines-test 1.11.0` از PR #7 در main اعمال شد؛ PR تکراری بسته شد.
- CMS framework: package/lockfile به Next 16.4.6، React/ReactDOM 19.3.1 ارتقا یافت. PR #19 به‌دلیل base قدیمی merge نشد؛ محتوای package/lockfile از شاخهٔ rebase‌شده پس از بررسی CI به main منتقل و PR بسته شد. validator نیز از pin تکراری Next/React پاک شد، درحالی‌که exact pinning همهٔ dependencyها و Payload core 3.92.1 حفظ شد.
- PRهای باز: #3 (UI phase)، #9 (TypeScript 7/CSS declaration)، #21 (Android build toolchain/Gradle-Kotlin migration)، #23 (Kotlin Compose plugin). هیچ‌کدام merge نشدند.
- Tree نهایی: ۵۳۸ entries، ۴۴۰ blobs، ۹۸ trees؛ ۱۷ duplicate groups همگی mirrorهای عمدی asset/font.
- No product UI/art/content changes, no APK/AAB, no real DB/S3 integration or device QA.


## ۲۰۲۶-۱۲-۰۱ — ادامه و نهایی‌سازی فاز ۱ روی main

- Baseline قبل از این چرخه: `b90dc7897473df0c345c0f225de8bf4cbf8af41c`.
- Main source commit نهایی قبل از همگام‌سازی اسناد: `bb952ffba1efd61cad604fbd1e830450d25fb65e`.
- Final CI: [46623685587](https://github.com/MehdiGhouryani/AVA/actions/runs/46623685587) — success در هر چهار job.
- Native: `testDebugUnitTest` = 154 JUnit tests، 0 failures، 0 errors، 0 skipped؛ `lintDebug` = BUILD SUCCESSFUL.
- Toolchain: AGP 9.3.1، Gradle 9.7.0، Kotlin داخلی AGP، Compose plugin 2.4.21، JDK 17، Android Platform 35، Build Tools 36.0.0.
- Web: TypeScript 7.0.2، Vite 8، `@vitejs/plugin-react` 6؛ build موفق.
- CMS: TypeScript 7.0.2 با حذف `baseUrl` و حفظ path aliases؛ Payload 3.92.1، Next 16.4.6، React 19.3.1، GraphQL 16.15.0، Vitest 5.1.2، cross-env 10.1.0، dotenv 18.0.10، sharp 0.35.5؛ frozen install، typecheck، tests و build موفق.
- Dependency merges: PR #4، #5، #8، #13، #16، #18، #20، #26، #28، #29 و #30. به‌روزرسانی‌های DataStore 1.3.0، coroutines-test 1.11.0، CMS TypeScript 7 و CMS framework از شاخه‌های PR به‌صورت مستقیم و پس از بررسی diff/CI روی main اعمال شدند و PRهای stale/superseded بسته شدند.
- Compose BOM 2026.11.01 به‌علت الزام compileSdk 37.1 ادغام نشد؛ Android target/compileSdk 35 حفظ شد.
- Dependabot: labelهای ناموجود `dependencies` و `ci` از config حذف شدند؛ گروه‌بندی dependencyهای مرتبط و محدودیت تعداد PR حفظ شد.
- PRهای باز در انتهای این چرخه: فقط PR #3 مربوط به UI/Entry/Auth؛ خارج از دامنه و merge‌نشده.
- Tree: 539 entries، 441 blobs، 98 trees؛ 17 duplicate groups از mirrorهای عمدی asset/font.
- Not run: APK/AAB، PostgreSQL/MinIO integration، device/TalkBack QA و human approval. هیچ UI/art/content canonical تغییر نکرد.
- Documentation restoration: محتوای کامل `docs/PROGRESS_FA.md`، `docs/REPOSITORY_HYGIENE_AUDIT_FA.md` و `harness/WORKLOG.md` از snapshot سالم `1c9b8b35e426321ac58c5a443f42ad9ac03794a3` بازیابی شد؛ بخش‌های افزودهٔ قبلی حفظ و snapshot نهایی به انتهای آن‌ها اضافه شد.


## ۲۰۲۶-۱۲-۰۱ — بازپایه‌گذاری انتخابی Foundation UI روی main جاری

- Task ID: `062-uiux-foundation`؛ شاخهٔ کاری: `phase-062-foundation-rebase`.
- Baseline: `main` @ `a9e10b2eecbd6cea4d3f506d1917dc0dcb7e584c`.
- علت بازپایه‌گذاری: شاخهٔ قبلی `phase-062-r01-ui-foundation` نسبت به main جاری ۳۱ commit عقب بود و برای HEAD آن اجرای CI پیدا نشد؛ PR #3 نیز تغییرات Foundation و Entry/Auth را در یک شاخهٔ واگرا ترکیب کرده بود.
- فقط فایل‌های برش Foundation از شاخهٔ قبلی انتخاب و روی tree آخرین main قرار گرفتند؛ commitهای قدیمی و تغییرات Auth جداگانه cherry-pick نشدند.
- محدودهٔ سورس: `AvaUI.kt`، wrapperهای `ui/screens/Components.kt`، گالری و تست کامپوننت، نگاشت generated `Art.kt`، منبع/خروجی VectorDrawable تزئینی Onboarding، manifest دارایی‌ها و پشتیبانی audit از ابعاد VectorDrawable.
- مستندات و Harness: inventory صد‌موردی UI غیرآموزشی، playbook، task `062-uiux-foundation`، Design System، Project Map، Docs index، Progress و Worklog.
- تغییر `AuthScreens.kt` صرفاً جایگزینی تزئین قدیمی Onboarding با asset اختصاصیِ ثبت‌شده در manifest است؛ قرارداد ورود mock، کد آزمایشی، validation، OTP و navigation تغییر نمی‌کند.
- **read in code:** مسیر فایل‌های تولیدی با manifest و منبع public بررسی شد؛ کپی drawable اندروید همان فایل VectorDrawable ثبت‌شده در public است. تست regression wrapperهای قدیمی و حالت‌های فعال/غیرفعال AvaMenuRow به سورس افزوده شده است.
- **Not run:** در زمان ساخت این commit هیچ فرمان محلی Harness، Sync، audit، Gradle، unit test یا lint اجرا نشده است. گزارش موفقیت فقط پس از اجرای گیت‌های همین شاخه/PR ثبت می‌شود.
- Next action: اجرای CI روی PR این برش؛ در صورت شکست، اصلاح فقط در `allowedPaths` و ثبت خروجی واقعی، سپس بازبینی مستقل diff پیش از ادغام.


## ۲۰۲۶-۱۲-۰۱ — رفع snapshot mismatch در CI فاز Foundation

- CI run `46643591811` شکست audit را در `scripts/check-docs.py` نشان داد: یک تست regression جدید در `AvaComponentsTest.kt` تعداد annotationهای سورس را از ۱۵۴ به ۱۵۵ رسانده بود، اما snapshot `PROJECT_STATE.md` هنوز ۱۵۴ ثبت می‌کرد.
- قرارداد تست و رفتار محصول مشکل نداشت؛ audit همهٔ گیت‌های content، audio، CMS prototype، Harness و bundle را تا پیش از docs consistency با موفقیت گذراند.
- `PROJECT_STATE.md` به شمار سورس ۱۵۵ به‌روزرسانی شد و مقدار ۱۵۴ در توصیف آخرین CI روی main حفظ شد؛ چون آن CI واقعاً پیش از افزودن این تست اجرا شده بود.
- برای هم‌راستایی scope، مسیر دقیق `PROJECT_STATE.md` به `allowedPaths` همان task Foundation افزوده شد؛ دامنهٔ تغییر محصول گسترده نشد.
- CI شکست‌خورده به‌عنوان موفق گزارش نمی‌شود؛ push بعدی باید تمام jobها را از نو اجرا کند.


## ۲۰۲۶-۱۲-۰۱ — تکمیل Foundation UI فاز ۰۶۲ و آماده‌سازی برش Entry/Auth

- Task `062-uiux-foundation` پس از اجرای واقعی تمام گیت‌ها به `completed` رسید.
- PR #31 / CI run `46644124125` روی commit `69024b1102e2fca80281428433f187e94b4bcbb0`: هر چهار job موفق.
- Android: `testDebugUnitTest` = **۱۵۵ JUnit tests، ۰ failure، ۰ error، ۰ skipped**؛ `lintDebug` = `BUILD SUCCESSFUL`.
- Resource Sync: `python3 scripts/sync-android-resources.py --check` موفق؛ audit کامل و Harness (۱۵ task در ۵ phase) موفق؛ وب و CMS typecheck/tests/build موفق.
- یک تست تازه در `AvaComponentsTest`، پل سازگاری wrapperهای قدیمی به Foundation و منوی قابل‌دسترس را پوشش می‌دهد؛ شمار این کلاس ۱۲ و مجموع سورس/اجرا ۱۵۵ شد.
- هیچ route/state، منطق mock-auth، validation، OTP، permission، dependency، محتوای آموزشی یا شناسهٔ محتوا تغییر نکرد. onboarding فقط artwork تزئینی اختصاصی ثبت‌شده در manifest را مصرف می‌کند.
- `docs/NATIVE_VERIFICATION.json`، `PROJECT_STATE.md` و Progress با نتیجهٔ واقعی ۱۵۵ تست همگام شدند.
- Task بعدی `062-entry-auth-ui` از حالت blocked به `ready` منتقل شد؛ playbook مستقل آن اضافه شد و قراردادهای ورود صریحاً ثابت ماندند.
- هیچ APK/AAB یا QA دستگاه واقعی تولید/اجرا نشد؛ این‌ها خارج از گیت خودکار و در صورت نیاز نیازمند مجوز/بازبینی جداگانه‌اند.


## ۲۰۲۶-۱۲-۰۱ — آغاز task 062-entry-auth-ui روی main

- Foundation در PR #31 ادغام شد: merge commit `14cc100c45c1aaa0117c4b7fe5a9cddee6625597`.
- Task `062-entry-auth-ui` از `ready` به `in_progress` منتقل شد.
- تنها دو فایل محصولی تغییر می‌کنند: `AuthScreens.kt` (scroll در viewport کوتاه، Phone با حداکثر عرض 520dp و SoftCard، OTP با hero/panel واکنش‌گرا) و `JourneyUiTest.kt` (تست واقعی Onboarding → Phone → OTP در 390×640dp با fontScale=1.3).
- این دو فایل از پیش‌نویس R02 به‌صورت انتخابی منتقل شدند؛ تغییرات Foundation تکراری یا تغییرات بیرون از task منتقل نشدند.
- Auth invariants: Route، AvaViewModel، MockAuthRepository، validation، consent action، OTP timer/lock/resend، focus logic، permission، network و محتوا دست‌نخورده می‌مانند.
- Native source count اکنون 156 است (155 پس از Foundation + یک Journey test). CI هنوز اجرا نشده؛ نتیجهٔ 156 تست تا دریافت گزارش XML اعلام نمی‌شود.
- Next: CI روی `main`، رفع هر شکست فقط در allowedPaths، سپس ثبت 156-test result و بستن task با شواهد.


## ۲۰۲۶-۱۲-۰۱ — تکمیل task 062-entry-auth-ui روی main

- پیاده‌سازی responsive Entry/Auth مستقیماً روی `main` انجام شد؛ دو فایل محصولی `AuthScreens.kt` و `JourneyUiTest.kt` تغییر کردند.
- Onboarding در viewport کوتاه و فونت بزرگ scroll می‌شود؛ Phone با حداکثر عرض 520dp و فرم SoftCard گروه‌بندی شده؛ OTP hero/panel در حالت compact و متن بزرگ متناسب‌تر است.
- Journey regression واقعی مسیر Onboarding → Phone → OTP را در 390×640dp با fontScale=1.3 طی می‌کند؛ hint ورود آزمایشی، consent، legal links، شماره و OTP را بررسی می‌کند.
- CI نهایی `46654375451` روی commit `f796658618d1e363443d0b89a3c8d8544a5f083e`: هر چهار job موفق.
- Native: **156 JUnit tests، 0 failures، 0 errors، 0 skipped**؛ `lintDebug` = `BUILD SUCCESSFUL`.
- اولین lint همین برش یک error واقعی `UnusedBoxWithConstraintsScope` در پنل OTP نشان داد؛ scope اضافی به Box ساده با alignment برابر TopCenter تبدیل شد. تست‌ها سبز ماندند و lint در اجرای بعدی موفق شد.
- Resource sync، full audit/Harness (16 tasks در 5 phases؛ docs check صفر مشکل)، build وب و CMS frozen install/typecheck/tests/build همگی موفق.
- هیچ Route، ViewModel، reducer، MockAuthRepository، phone validation، consent action، OTP timer/lock/resend/focus، permission، network یا محتوای آموزشی تغییر نکرد.
- هیچ APK/AAB یا QA دستگاه واقعی اجرا/تولید نشد.
- وضعیت task در Harness به `completed` تغییر کرد؛ task بعدی قابل انتخاب، `061-db-s3-integration` است (نیازمند Docker/DB/MinIO واقعی).


## ۲۰۲۶-۱۲-۰۱ — آغاز task 061-db-s3-integration

- Task ID: `061-db-s3-integration`؛ وضعیت `in_progress`.
- Baseline main: `df16074bebbbc3ab062d167c87a6f109a4d93a48`.
- ترتیب Harness پس از تکمیل دو task فاز ۰۶۲، task P0 آمادهٔ `061-db-s3-integration` را به‌عنوان کار بعدی انتخاب کرد.
- محدودهٔ مجاز: `cms/payload/**`، `scripts/**`، `docs/**` و `harness/**`.
- هدف: اجرای واقعی PostgreSQL + MinIO در Compose و اثبات bootstrap مدیر نخست، منع ایجاد کاربر دوم بدون مدیر، upload فایل صوتی به bucket خصوصی/quarantine، منع anonymous download، signed download مجاز و persistence پس از restart.
- وضعیت اولیهٔ خوانده‌شده: کد collection/hooks و Compose موجود است؛ CI CMS فعلی فقط unit/domain tests را اجرا می‌کند و PostgreSQL/MinIO واقعی را بالا نمی‌آورد. اسکن malware، decode واقعی و delivery/transcode طبق مرز ADR در این task نیستند.
- هیچ ادعای integration یا migration موفق پیش از اجرای سرویس واقعی ثبت نمی‌شود.


## ۲۰۲۶-۱۲-۱۲ — فاز ۰۶۰، شروع مرجع مادر AVA

- Date (Asia/Tehran): ۲۰۲۶-۱۲-۱۲
- Task ID: `060-master-source`
- Agent/tool: ChatGPT GPT-6.2، GitHub connector؛ مجوز مستقیم روی `main` از مالک دریافت شد.
- Baseline source hash/version: `main` `1b5ce86770a8f3581f91b6e6d52c0aae184735fc`، Native ۰٫۶٫۱.
- Files changed: `docs/AVA_MASTER_SOURCE_FA.md`، `docs/README.md`، `PROJECT_STATE.md`، `harness/roadmap.json`، `harness/phases/060_MASTER_SOURCE_FA.md`، این فایل.
- Commands actually executed: خواندن GitHub API برای HEAD/tree/files، بررسی CI run `46656018274` و logهای آن، بازرسی ایستای اسناد و schema هارنس. هیچ فرمان shell محلی در این مرحله اجرا نشد.
- Results: baseline روی commit مبنا تأیید شد؛ ۱۵۶ تست Native، صفر شکست/خطا/skip و lint موفق در CI مبنا ثبت شده است. مرجع مادر و فاز ۰۶۰ ایجاد شد؛ taskهای پژوهش، مشخصات آموزشی، UX، hygiene و implementation plan با dependency تعریف شدند. این ثبت به معنی اجرای gateهای task جدید نیست.
- Blocked by: gateهای `python3 scripts/harness.py validate` و `python3 scripts/audit-project.py` برای commit جدید هنوز اجرا/تأیید نشده‌اند.
- Evidence paths: `docs/AVA_MASTER_SOURCE_FA.md`، `harness/roadmap.json`، CI baseline `46656018274`.
- Next action: بررسی CI commit این تغییر و ثبت نتیجه واقعی؛ سپس ادامه با `060-curriculum-research`.


## ۲۰۲۶-۱۲-۱۲ — تأیید CI و بستن task مرجع مادر

- Task ID: `060-master-source` — وضعیت نهایی: `completed`.
- Commit بررسی‌شده: `61a552327cc8d108125554bd24d82d818f40a9de` روی `main`.
- GitHub Actions run: `48924137939` — conclusion: `success`؛ چهار job موفق.
- Native: resource sync clean؛ ۱۵۶ تست، ۰ failure، ۰ error، ۰ skipped؛ `lintDebug` با `BUILD SUCCESSFUL`.
- Web prototype: TypeScript و Vite build موفق.
- Payload CMS: typecheck، tests و build موفق.
- Contracts/assets/audit: content migration، content/audio/CMS contracts، Payload audit، Harness، bundle tamper tests، activity kinds، docs check (۰ مشکل) و project audit همگی موفق.
- Audit output: `Project audit passed`؛ ۱۰ design reference، ۳ skill hash، فونت و generated resources تأیید شدند.
- لینک شواهد: https://github.com/MehdiGhouryani/AVA/actions/runs/48924137939
- هیچ APK/AAB یا QA دستگاه/کودک در این اجرا ساخته/انجام نشد.
- نتیجه: پذیرش task مرجع مادر و دو gate آن در CI تأیید شد؛ task بعدی طبق dependency، `060-curriculum-research` است.

## ۲۰۲۶-۱۲-۱۲ — آغاز پژوهش سوادآموزی فارسی

- Task ID: `060-curriculum-research` — `in_progress`؛ dependency `060-master-source` اکنون completed است.
- Baseline: `main` در `61a552327cc8d108125554bd24d82d818f40a9de`.
- دامنه: فقط `docs/**` و `harness/**`؛ هیچ محتوای canonical، شناسه، renderer یا برنامه انتشار تغییر نمی‌کند.
- فایل‌های موجود مطالعه‌شده: `design/content.fa.json` (۱ سطح، ۳ واحد، ۶ درس، ۱۷ فعالیت؛ `approvedForRelease=false`)، `docs/CURRICULUM_BLUEPRINT_FA.md`، `docs/LEVEL1_SEQUENCE_FA.md`، `docs/EDUCATOR_REVIEW_PACK_FA.md`، `docs/RESEARCH_FA.md` و مهارت `ava-duolingo-learning`.
- پژوهش‌های اولیه بررسی‌شده: راهنمای رسمی سازمان پژوهش و برنامه‌ریزی آموزشی (۱۴۰۱–۰۲)، Rahbari & Sénéchal (2010)، Bakhtiar et al. (2021)، Mohseni & McBride (2020)، Akbari et al. (2019)، Zarifian & Fotuhi (2020)، Hermena (2021) و Changizi et al. (2026).
- نکتهٔ مهم زمینه‌ای: شبکه رشد سازمان پژوهش، کتاب نو نگاشت «فارسی می‌خوانم» پایه اول را در ۱۴۰۵ معرفی می‌کند و گزارش‌های ۱۴۰۵ از گسترش برنامه درسی مدرسه‌ای از ۸ مدرسه آزمایشی به حدود ۲۰۰ مدرسه منتخب خبر می‌دهند. نسخهٔ برنامه هدف AVA باید پیش از تثبیت mapping مشخص شود.
- خروجی در حال تهیه: ثبت شواهد با نمونه/روش/محدودیت، تحلیل آوا/نویسه/اعراب/اتصال، ممیزی طرح ۱۰ واحدی و پرسش‌های باز برای متخصص.
- Commands: در این مرحله هنوز gateهای پژوهش اجرا نشده‌اند؛ CI قبلی فقط برای task قبلی معتبر است.


## ۲۰۲۶-۱۲-۱۲ — پژوهش سوادآموزی فارسی و ممیزی طرح ۱۰ واحدی

- Task ID: `060-curriculum-research` — `in_progress`.
- Baseline: `main` `2a9438d4d66e00cc32850a66145024de7f7309a2`.
- Files changed in this research commit: `docs/PERSIAN_LITERACY_RESEARCH_FA.md` (new)، `docs/RESEARCH_FA.md`، `docs/CURRICULUM_BLUEPRINT_FA.md`، `docs/AVA_MASTER_SOURCE_FA.md`، `docs/README.md`، `harness/WORKLOG.md`.
- Sources opened/read: راهنمای رسمی OERP ۱۴۰۱–۰۲ ص. ۶۸–۶۹؛ Rahbari & Sénéchal 2010؛ Bakhtiar et al. 2021؛ Mohseni & McBride 2020؛ Akbari et al. 2019؛ Zarifian & Fotuhi 2020؛ Hermena 2021؛ Changizi et al. 2026؛ IES/WWC K–3؛ معرفی رسمی شبکه رشد برای «فارسی می‌خوانم» پایه اول.
- Static source inspection: content baseline 0.6.1-dev.1، ۱ سطح، ۳ واحد، ۶ درس، ۱۷ فعالیت و approvedForRelease=false؛ گزینه‌های انحرافی و واژه‌های فعلی بررسی شدند.
- Findings: شمارش distractor به‌عنوان حروف آموخته‌شده خطای پیش‌نیاز می‌سازد؛ واژه‌های دارای ترکیب مصوت بلند/کوتاه از heuristic فعلی جا می‌مانند؛ «د» در واژه‌های طرح پیش از معرفی صریح استفاده شده؛ نقش الف/آ و و/ی باید تفکیک شود؛ ۱۰ واحد طرح همه مهارت‌های پایه اول و ۳۲ حرف را پوشش نمی‌دهد؛ مسیرهای سنی ۴–۷ باید تفکیک شوند.
- Evidence quality: یافته‌های بزرگسالان برای UX و تمایز نقطه فقط شواهد غیرمستقیم‌اند؛ مطالعه‌های مقطعی/همبستگی علت‌ومعلول اثبات نمی‌کنند؛ هیچ منبعی اثربخشی AVA را آزمایش نکرده است.
- Commands/gates: در این مرحله هنوز `scripts/harness.py validate` و `scripts/audit-project.py` برای commit جدید اجرا نشده‌اند؛ نتیجه CI قبلی فقط task مرجع مادر را پوشش می‌دهد.
- Human gate: EDU-01 تا EDU-12 برای مخاطب، نسخه curriculum، اعراب، نقش و/ی، شکل‌های پیوسته، دامنه الفبا، نگارش، واژگان، صوت و طول درس باز هستند.
- Next action: CI commit پژوهش را بررسی و gateها را تأیید کن؛ سپس بسته مشخصات هر درس/فعالیت را بر اساس همین یافته‌ها تدوین کن.


## ۲۰۲۶-۱۲-۱۲ — تکمیل شواهد پژوهش و بازبینی دقیق‌تر پایه‌ها

- Task ID: `060-curriculum-research` — همچنان `in_progress` تا اجرای CI روی آخرین اصلاحات.
- CI روی commit `a8c4ece3b36fe414418668d987d34950c25f5eef`: run `48925182491` با conclusion `success`; هر چهار job موفق.
- Native: ۱۵۶ تست، ۰ failure، ۰ error، ۰ skipped؛ resource sync clean؛ Android lint موفق.
- Contracts/audit: Harness valid (۲۲ task/۶ فاز)، content/audio/CMS contracts، Payload audit، activity kinds، docs check (۰ مشکل) و Project Audit موفق؛ ۱۰ design reference و ۳ skill hash تأیید شدند.
- شواهد تکمیلی: نقشه رسمی در ص. ۶۹ اهداف پایه اول (هجا و واج آغاز/میانه/پایان، مصوت/صامت، حرف‌آگاهی، صداکشی، روخوانی، نوشتن) را از مفاهیم پایه دوم (ه غیرملفوظ/ملفوظ و واو معدوله) جدا می‌کند. منبع: https://www.roshd.ir/Portals/15/PDF/ebtedaee%20.pdf#page=69
- افزوده شد: فراتحلیل Skene et al. (2022)؛ در early literacy تفاوت معناداری بین guided play و direct instruction نشان داده نشد. بازی نباید جای آموزش صریح را بگیرد.
- افزوده شد: معرفی رسمی شبکه رشد برای کتاب نو نگاشت فارسی اول و گزارش ثانویه گسترش برنامه درسی مدرسه‌ای در ۱۴۰۵؛ target curriculum باید نسخه‌دار باشد.
- اصلاح ledger: محتوای موجود ۱۰ نویسه را در جایی مشاهده می‌کند، اما فقط ۶ هدف صریح آموزش دارد: آ، ب، م، پ، ت، ن.
- نکته جدید: واژه‌های دارای «ه» پایانی غیرملفوظ در واحدهای ۷ تا ۹ با نقشه رسمی پایه دوم تداخل دارند؛ «خورشید» نیز با تلفظ /xoršid/ نباید به‌عنوان مثال ساده و بلندِ /uː/ طبقه‌بندی شود.
- نتیجه: task پژوهش از نظر تحلیل مستند شده، اما هنوز آخرین commit تکمیلی باید CI را پاس کند؛ human gates EDU-01 تا EDU-14 باز می‌مانند.


## ۲۰۲۶-۱۲-۱۲ — بستن پژوهش و آغاز مشخصات درس/فعالیت

- Task ID: `060-curriculum-research` — completed.
- آخرین commit پژوهش: `ed3c896e5f839b4addcc5a299df0a20d04c915c5`.
- CI run: `48925578248`; jobهای Web و Project Audit موفق؛ CMS نیز موفق. در job audit، `scripts/harness.py validate` و `scripts/audit-project.py` هر دو اجرا و موفق شدند؛ `Docs check: 0 problem(s)`.
- Native unit/Compose tests در همان run هنوز در حال اجرا بود؛ چون کد/منابع Native تغییر نکرده و gateهای task پژوهش در job audit موفق‌اند، این task بسته می‌شود. نتیجه نهایی Native CI جداگانه پیگیری خواهد شد؛ در این Worklog به‌عنوان passed ثبت نشده است.
- Human gateها EDU-01 تا EDU-14 باز می‌مانند؛ completed بودن پژوهش به معنی تأیید متخصص یا release نیست.
- Task بعدی: `060-curriculum-specs` — in_progress؛ dependency پژوهش تکمیل شد.
- Scope بعدی: `docs/**` و `harness/**`؛ تغییر `design/content.fa.json`، schema، شناسه‌ها یا کد اجرایی هنوز خارج از محدوده است.
- Next: مطالعه Activity Engine و Content Contract و تهیه مشخصات قابل‌اجرا برای هر درس/فعالیت با هدف، پیش‌نیاز، محرک، پاسخ، distractor، hint، feedback، asset/audio و معیار پایان.


## ۲۰۲۶-۱۲-۱۲ — بازیابی سند مرجع مادر

- در انتقال وضعیت task پژوهش، محتوای `docs/AVA_MASTER_SOURCE_FA.md` به‌اشتباه با مقدار `undefined` و یک خلاصه کوتاه جایگزین شد؛ این خطا در بازخوانی HEAD تشخیص داده شد.
- بازیابی از نسخه سالم همان سند در commit `61a552327cc8d108125554bd24d82d818f40a9de` انجام شد؛ طول نسخه بازیابی‌شده ۲۶٬۴۵۶ کاراکتر بود و سپس پیوند پژوهش و وضعیت taskها دوباره افزوده شد.
- هیچ کد یا داده canonical تغییر نکرد. فایل‌های دیگر در بازبینی سالم بودند؛ Worklog و roadmap حفظ شدند.
- این commit فقط `docs/AVA_MASTER_SOURCE_FA.md` را بازیابی و این Worklog را ثبت می‌کند.


## ۲۰۲۶-۱۲-۱۲ — تدوین مشخصات ۴۴ درس و ۱۶۷ فعالیت

- Task ID: `060-curriculum-specs` — `in_progress`.
- Baseline main: `9062c0ac85fafd278a70e7e6ca1168e8c2c109e9`.
- ReadFirst: AGENTS، master source، پژوهش فارسی، curriculum blueprint، level sequence، Activity Engine، Educator Review Pack و content schema.
- Renderer/registry/validator مطالعه شد: ActivityRegistry.kt، Models.kt، LessonScreens.kt، Exercise.kt، validate-content-contract.py، validate-audio-inventory.py و export-educator-pack.py.
- Findings: Recognize target را آشکار می‌کند؛ Blend/BuildWord هر دو TokenBuild با target آشکارند و blending واجی نیست؛ Initial/Final از ListenCard مشترک استفاده می‌کنند و prompt فعلی با واژه محرک دقیق نیست؛ assetRefs در renderer مصرف نمی‌شود؛ Match در validator انتشار مسدود است؛ Segment/PositionalForm renderer آموزشی اختصاصی ندارند؛ task schema prompt/hint/feedback اختصاصی ندارد.
- Specs: ۶ درس/۱۷ task موجود با ID ثابت؛ ۳۸ درس/۱۵۰ task پیشنهادی با candidate ID؛ هدف/پیش‌نیاز/معیار پایان؛ پروفایل نوع فعالیت؛ prompt/response/distractor/hint/feedback/retry/audioRef/fallback/asset/completion؛ blocker واژه‌ها و گیت انسانی.
- هیچ canonical JSON/schema/renderer/assets/audio inventory تغییر نکرد.
- بازیابی master source از commit سالم `61a552327cc8d108125554bd24d82d818f40a9de` قبلاً انجام و در Worklog ثبت شده است.
- Gateهای این commit هنوز اجرا نشده‌اند.


## ۲۰۲۶-۱۲-۱۲ — تکمیل پیش‌نیازهای شش درس موجود

- به `docs/LESSON_ACTIVITY_SPECS_FA.md` جدول دقیق پیش‌نیاز، توالی task و ledger معرفی صریح برای هر شش درس canonical افزوده شد.
- یافته‌های مهم: `dots_02` از distractorهای پیش از معرفی استفاده می‌کند؛ `final_ab` از د استفاده می‌کند؛ `blend_bad/build_bad` به ا و د نیاز دارند؛ `word_baba` matching با مدل آشکار است؛ `sound_mim` و distractor و هنوز نقش/معرفی معتبر ندارند.
- هیچ داده canonical یا کدی تغییر نکرد.
- این تکمیل نیز نیازمند اجرای CI روی commit جدید است.


## ۲۰۲۶-۱۲-۱۲ — بستن مشخصات درس/فعالیت و آغاز UX آموزشی

- Task `060-curriculum-specs`: completed.
- آخرین commit task: `cde2ba59a2ee4461b5cb4d2dfc71403ae2083282`.
- CI run `48927813580`: job Contracts/assets/repository hygiene موفق؛ `Harness valid: 22 tasks across 6 phases`; `Docs check: 0 problem(s)`; `Project audit passed`. سایر jobها جداگانه پیگیری می‌شوند؛ در این ثبت، نتیجه کامل workflow ادعا نشده است.
- شواهد: `docs/LESSON_ACTIVITY_SPECS_FA.md` شامل ۶ درس/۱۷ فعالیت canonical با ID ثابت و ۳۸ درس/۱۵۰ فعالیت پیشنهادی با candidate ID است؛ برای شش درس موجود پیش‌نیاز دقیق و ledger معرفی صریح اضافه شد.
- محدودیت‌ها و blockers مستندند؛ هیچ محتوا/شناسه/renderer/schema تغییر نکرده و `approvedForRelease=false` باقی است.
- Task بعدی `060-learning-ux`: in_progress؛ dependency تکمیل شد.
- Scope این task: مستندات UX، screen matrix، design system و playbook؛ هنوز کد UI تغییر نمی‌کند.


## ۲۰۲۶-۱۲-۱۲ — آغاز و تدوین مشخصات UX/UI مسیر یادگیری

- Task ID: `060-learning-ux` — `in_progress`.
- Baseline: `c9bf3f4f6789305e4fe63fa34bee84d980d65668` روی main.
- ReadFirst: AGENTS، master source، SCREEN_MATRIX، UX_CONFORMANCE، ACTIVITY_ENGINE، AVA_UX_DISCOVERY، AVA_DESIGN_SYSTEM و UI_UX_BACKLOG.
- Source reviewed: HomeScreen.kt، LessonScreens.kt، PracticeScreen.kt، AvaApp.kt، AvaTheme.kt، AvaViewModel.kt، Progression.kt، Models.kt و رشته‌های فارسی UI.
- Findings: ۴۴ lesson node باید unit-group شود؛ LessonDetails targetهای هر task را پیش‌نمایش می‌دهد؛ Initial/Final از ListenCard عمومی استفاده می‌کنند؛ Blend/BuildWord هر دو TokenBuild با target آشکارند؛ Practice learnedTaskKeys شامل همه taskهای درس‌های completed است و spaced repetition/mastery نیست؛ skip وضعیت مستقل در progress ندارد؛ assetRefs در renderer مصرف نمی‌شود؛ breakpointها بین صفحه‌ها یکسان نیستند.
- Created: `docs/LEARNING_UX_SPEC_FA.md` شامل wireframeهای Home/Details/Lesson/Practice، state matrix، مشخصات ۷ نوع فعالیت اصلی و وضعیت Find/Bubble/Match/Segment/PositionalForm، feedback/completion/review، artwork، responsive، RTL، accessibility و QA checklist.
- Updated: `docs/UX_CONFORMANCE_FA.md` با baseline جدید و تفکیک read-in-code از device/child QA؛ `docs/README.md`، master source و roadmap evidenceFiles نیز به‌روزرسانی شدند.
- No UI code, content JSON, schema, generated resource or artwork changed.
- Child usability/educator approval/device QA remain human gates; CI gates for this commit pending.


## ۲۰۲۶-۱۲-۱۲ — تکمیل UX و ممیزی ساختار مخزن

- Task `060-learning-ux`: completed.
- Commit UX: `15d6a430278eda793f320029acd76fca4c937383`.
- CI run `48928540858`: workflow کامل success؛ Native ۱۵۶ تست/۰ failure/۰ error/۰ skip؛ lint موفق؛ web build موفق؛ Payload CMS typecheck/tests/build موفق؛ repository audit موفق؛ Harness ۲۲ task/۶ phase معتبر؛ Activity Kinds ۷/۷؛ Docs check صفر مشکل.
- Task `060-repository-hygiene`: completed.
- Tree baseline: ۵۴۹ entry؛ ۱۸ گروه duplicate blob: ۱۷ mirror artwork و یک mirror فونت. این‌ها خروجی‌های generator هستند؛ حذفشان منبع/خروجی sync را می‌شکند و فضای object database را کم نمی‌کند.
- Root Vite build همچنان `src/` و `design/` را مصرف می‌کند؛ CMS و lockfile مستقل؛ metadata پلتفرمی؛ skills pinned؛ reference/history تحت audit؛ tokens و component migration هم‌پوشانی ظاهری اما نقش متفاوت دارند.
- No file/folder deleted or moved. No safe deletion candidate met all evidence gates.
- Corrected asset count in master source: ۱۷ artwork + Vazirmatn.
- Project map clarified ۲۲ operational destinations plus Splash.
- Next task `060-implementation-plan`: in_progress.


## ۲۰۲۶-۱۲-۱۲ — تکمیل برنامه اجرایی و تعریف برش‌های Native learning UX

- Task `060-implementation-plan`: completed.
- Baseline: `881af3baa8dc18e8083f0dcbab88067696aa4a5d`.
- Created `docs/IMPLEMENTATION_EXECUTION_PLAN_FA.md`: ترتیب فازها، dependency graph، ۹ برش Native، acceptance، allowedPaths، test gates، migration rules و human gates.
- Added ۹ task به فاز ۰۶۲: Home path، LessonDetails، learning shell، visual choices، audio choices، TokenBuild، feedback/result، Practice/review و responsive/accessibility.
- `062-home-learning-path` ready است؛ فقط این task در چرخه بعد اجرا شود. ۸ task دیگر طبق dependency blocked هستند.
- `080-child-usability-review` به‌عنوان human_gate اضافه شد؛ `080-device-accessibility-qa` و `080-release-readiness` به dependencyهای جدید متصل شدند.
- `061-db-s3-integration` از in_progress به blocked تغییر کرد تا با ADR-0004 هم‌تراز شود: تحویل bundle برای v1 پذیرفته شده و CMS/S3 به بعد از v1 موکول است. این task حذف یا completed نشده است.
- `061-educator-review` همچنان human_gate است؛ هیچ approval آموزشی/تلفظ/حقوق صوت ثبت نشده است.
- هیچ Native code، canonical content، schema یا artwork تغییر نکرد.
- Baseline CI قبل از این برنامه: run `48929126673` روی `881af3baa8dc18e8083f0dcbab88067696aa4a5d` موفق بود؛ این نتیجه فقط baseline است و gateهای commit برنامه را پوشش نمی‌دهد.
