# برنامه اجرایی پیاده‌سازی AVA — از UX تا QA

**شناسه:** AVA-IMPLEMENTATION-EXECUTION-PLAN  
**تاریخ:** ۲۰۲۶-۱۲-۱۲  
**Baseline:** `main @ 881af3baa8dc18e8083f0dcbab88067696aa4a5d`  
**وضعیت:** برنامه و taskها در roadmap ثبت می‌شوند؛ هیچ کد Native، محتوای canonical، schema یا artwork در این task تغییر نمی‌کند.

---

## ۱. هدف و مرز

این برنامه مشخصات پژوهشی/آموزشی و UX را به برش‌های کوچک، قابل‌تست و دارای مرز فایل تبدیل می‌کند. مرجع ماشین‌خوان وضعیت، dependency، محدوده مجاز و gate هر task، `harness/roadmap.json` است.

منابع canonical:
- `docs/AVA_MASTER_SOURCE_FA.md` — مرجع مادر محصول و محدودیت‌ها.
- `docs/PERSIAN_LITERACY_RESEARCH_FA.md` — پژوهش سوادآموزی فارسی و محدودیت شواهد.
- `docs/LESSON_ACTIVITY_SPECS_FA.md` — مشخصات ۴۴ درس/۱۶۷ فعالیت؛ draft و نیازمند review.
- `docs/LEARNING_UX_SPEC_FA.md` — wireframe، state، تعامل، صوت/fallback و accessibility.
- `docs/ACTIVITY_ENGINE_FA.md` — قرارداد registry/reducer/session و renderer.
- `docs/REPOSITORY_HYGIENE_AUDIT_FA.md` — source/generated files و قواعد پاک‌سازی.
- `harness/roadmap.json` — مرجع الزام‌آور task execution.

## ۲. قواعد غیرقابل مذاکره

1. در هر چرخه فقط یک task با وضعیت `in_progress` اجرا شود؛ task دیگر تا پایان آن شروع نشود.
2. فقط task دارای `automationAllowed=true` و وضعیت `ready` یا `in_progress` و dependencyهای completed قابل اجراست.
3. `human_gate` فقط با evidence بازبین انسانی بسته می‌شود؛ عامل کدنویسی حق approval یا بستن آن را ندارد.
4. شناسه‌های lesson/task/audio پایدار می‌مانند؛ تغییر ساختاری به schema version، migration، validator و regression tests مستقل نیاز دارد.
5. تمام محتوای آموزشی draft تا approval متخصص `approvedForRelease=false` می‌ماند.
6. فایل generated فقط با generator رسمی تغییر می‌کند؛ mirrorهای public/Android دستی ویرایش نمی‌شوند.
7. هر تغییر Native باید unit/Compose tests و lint داشته باشد؛ تغییر resource/content باید sync و validator مربوط را اجرا کند.
8. APK/AAB، signing، SMS واقعی، network permission یا سرویس runtime جدید بدون درخواست/approval صریح مالک انجام نمی‌شود.
9. Compose/Robolectric/screenshot test جای QA دستگاه واقعی، TalkBack واقعی یا مشاهده کودک را نمی‌گیرد.
10. فعالیت باید بدون صوت انسانی/اینترنت نیز با متن راهنما قابل تکمیل باشد.
11. Match، Segment و PositionalForm تا renderer و QA معتبر در release فعال نمی‌شوند؛ task-level artwork تا مصرف واقعی assetRefs در renderer اضافه نمی‌شود.
12. تغییرهای هر برش محدود به `allowedPaths` همان task است؛ هیچ refactor گسترده یا فیچر جدیدی خارج از هدف UX انجام نمی‌شود.

## ۳. وضعیت فازها و گیت‌های بین آن‌ها

| فاز | وضعیت | خروجی | شرط ادامه |
|---|---|---|---|
| ۰۶۰ — مبنا/پژوهش/spec/UX/hygiene/plan | پس از این برنامه تکمیل | مرجع مادر، پژوهش، ۴۴/۱۶۷ specs، UX، audit و plan | Harness validation و Project Audit |
| ۰۶۱ — prototype integration | Native toolchain تکمیل؛ DB/S3 به‌تعویق‌افتاده؛ educator review انسانی | PostgreSQL/MinIO واقعی در آینده؛ approval محتوای سطح ۱ | ADR-0004 تحویل bundle را برای v1 پذیرفته و CMS/S3 را post-v1 defer کرده؛ review آموزشی همچنان انسانی است |
| ۰۶۲ — Native learning UX | Foundation و Entry/Auth تکمیل؛ ۹ برش یادگیری تعریف شده | Home، Details، shell، renderers، feedback، Practice و responsive | Sync + Audit + Native tests/lint برای هر برش |
| ۰۷۰ — pipeline صوت | وابسته به تصمیم/زیرساخت بعدی | ingest، scan/decode، delivery و review workflow | integration و approvalهای انسانی |
| ۰۷۱ — offline sync | بعد از نیاز واقعی و تصمیم نسخه | store، verify، activation و rollback | process-death/fault-injection |
| ۰۸۰ — QA و انتشار | دارای human gates | گسترش محتوا، حقوق صوت، QA دستگاه/کودک، privacy و release readiness | approval انسانی و QA واقعی؛ ساخت بسته فقط با درخواست مالک |

### نکته دربارهٔ ۰۶۱

`docs/adr/0004-content-delivery-v1-bundled-fa.md` تصمیم bundle محتوای نسخهٔ ۱ را پذیرفته و pipeline CMS/S3 را به بعد از v1 موکول کرده است. بنابراین task `061-db-s3-integration` نباید مسیر مستقل UX Native را مسدود کند؛ در roadmap به‌عنوان `blocked` (تعویق برنامه‌ریزی‌شده، نه تکمیل) ثبت می‌شود. این تصمیم آن task را حذف یا تکمیل نمی‌کند. `061-educator-review` همچنان human gate است و هیچ محتوای صوتی/آموزشی با این برنامه تأیید نمی‌شود.

## ۴. برش‌های فاز ۰۶۲

| ترتیب | task | وضعیت اولیه | خروجی |
|---:|---|---|---|
| ۱ | `062-home-learning-path` | ready | مسیر ۱۰ واحدی/۴۴ درسی، جمع‌شونده و قابل ادامه |
| ۲ | `062-lesson-details` | blocked | خلاصه فعالیت‌ها بدون افشای target |
| ۳ | `062-learning-shell` | blocked | Header، progress، سؤال، feedback، footer و برگشت امن |
| ۴ | `062-visual-choice-renderers` | blocked | Recognize و DotFamily |
| ۵ | `062-audio-choice-renderers` | blocked تا educator review | Listen و Initial/Final با prompt و fallback صحیح |
| ۶ | `062-token-build-ux` | blocked تا educator review | بازسازی نوشتاری و نام‌گذاری دقیق TokenBuild |
| ۷ | `062-feedback-result` | blocked | پاسخ درست/نادرست، retry، skip و نتیجه بدون ادعای mastery |
| ۸ | `062-practice-review` | blocked | مرور قبلی با متن دقیق و empty state مفید |
| ۹ | `062-responsive-accessibility` | blocked | breakpoint، RTL، TalkBack، fontScale و reduced motion |

### ۴.۱ Dependency graph

```mermaid
flowchart TD
  A[Home learning path] --> B[Lesson details]
  B --> C[Lesson shell]
  C --> D[Visual choice]
  C --> E[Audio choice]
  C --> F[Token build]
  EDU[Educator review] --> E
  EDU --> F
  D --> G[Feedback and result]
  E --> G
  F --> G
  G --> H[Practice review]
  A --> I[Responsive and accessibility]
  B --> I
  C --> I
  D --> I
  E --> I
  F --> I
  G --> I
  H --> I
  I --> DEVICE[Real-device QA human gate]
  I --> CHILD[Child usability human gate]
  EDU --> CHILD
```

### ۴.۲ مرز هر task

- **Home:** فقط IA/path و stateهای شروع، ادامه، قفل و پایان؛ unlock logic و ID تغییر نکند.
- **LessonDetails:** targetهای فعالیت پیش از شروع پنهان؛ فقط هدف درس و شمار/نوع فعالیت نمایش داده شود.
- **Shell:** UI از state/actions موجود استفاده کند؛ منطق reducer در Composable بازنویسی نشود.
- **Visual choice:** فقط kindهای canonical موجود؛ renderer و semantics بهبود یابد، نه محتوا.
- **Audio choice:** promptهای Initial/Final مستقل و فقط با review آموزشی؛ fallback متن واژه باشد، نه پاسخ.
- **TokenBuild:** رفتار فعلی target آشکار/چیدن token است؛ تا طراحی و approval مستقل، blending واجی ادعا نشود.
- **Feedback/result:** skip بدون جریمه؛ چون progress مدل skipped مستقل ندارد، تعداد skip یا mastery گزارش نشود.
- **Practice:** `learnedTaskKeys` مجموعه taskهای lessonهای completed است، نه mastery؛ متن «بازی‌های مرحله‌های قبلی» دقیق‌تر است.
- **Responsive:** helper breakpoint مشترک و semantics؛ QA دستگاه جدا و انسانی است.

## ۵. ترتیب gateها برای هر برش

1. کوچک‌ترین unit/reducer test مرتبط.
2. Compose UI/Journey test برای stateهای acceptance.
3. `python3 scripts/sync-android-resources.py --check`.
4. validator تخصصی در صورت تغییر content/audio/activity.
5. `python3 scripts/audit-project.py`.
6. `cd android && ./gradlew testDebugUnitTest lintDebug --no-daemon`.
7. diff و generated files بررسی شوند؛ generated فقط از generator رسمی.
8. نتیجه واقعی، تعداد تست، commit و run ID در `harness/WORKLOG.md` و `docs/NATIVE_VERIFICATION.json` ثبت شوند.

سبز بودن CI به‌تنهایی acceptance یا usability را ثابت نمی‌کند. هر task فقط پس از بررسی acceptance و evidence completed می‌شود.

## ۶. قواعد محتوا و migration

- فاز ۰۶۲ با محتوای canonical فعلی کار می‌کند؛ ۳۸ درس پیشنهادی به `design/content.fa.json` اضافه نمی‌شوند.
- هر schema change باید version، migration، generator، validator، exporter، registry، tests و release hash را در task مستقل داشته باشد.
- stable lesson/task/audio IDs حفظ شوند؛ اگر تغییر اجتناب‌ناپذیر شد mapping قدیم→جدید و migration progress پیش از اجرا طراحی شود.
- Match/Segment/PositionalForm تا renderer، validator و QA معتبر در release ممنوع بمانند.
- assetRefs تا زمانی که renderer آن‌ها را واقعاً نمایش نمی‌دهد در content جدید استفاده نشوند.
- audio inventory یا TTS fallback جایگزین حقوق، ضبط و approval انسانی نیست.

## ۷. Human gates

| gate | مسئول | شواهد لازم | عامل خودکار |
|---|---|---|---|
| `061-educator-review` | متخصص سوادآموزی فارسی/مالک | نام و صلاحیت، تاریخ، تصمیم هر ID، تلفظ و distractor | فقط بسته را آماده می‌کند؛ approval نمی‌دهد |
| `080-human-audio-rights` | مالک/گوینده/بازبین | رضایت، حقوق، script و تلفظ هر asset | فقط inventory/validator |
| `080-device-accessibility-qa` | آزمون‌گر دستگاه | TalkBack، TTS، IME، fontScale، lifecycle، performance | تست خودکار جایگزین نیست |
| `080-child-usability-review` | متخصص/مالک/ناظر مجاز | پروتکل و رضایت مناسب، مشاهده بی‌نام و محدودیت نمونه | حق بستن gate ندارد |
| `080-account-privacy-operations` | مالک/مسئول privacy | auth، retention، حذف، backup/restore و incident | پیاده‌سازی فنی؛ approval جدا |

## ۸. نقطه شروع بعدی

بعد از ثبت این برنامه، `062-home-learning-path` نخستین task آماده است؛ فقط همین task باید در چرخه بعد اجرا شود. سایر برش‌ها تا تکمیل dependencyها blocked می‌مانند. `061-db-s3-integration` طبق ADR-0004 تعویق می‌ماند و `061-educator-review` تا ثبت بازبین واقعی human gate است.

**این سند برنامه است، نه ادعای اتمام پیاده‌سازی یا تأیید آموزشی.**
