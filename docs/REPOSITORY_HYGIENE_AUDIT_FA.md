# ممیزی ساختار مخزن و برنامهٔ پاک‌سازی مرحله‌ای

**تاریخ بررسی:** ۲۰۲۶-۱۱-۱۹  
**مبنای ممیزی:** شاخهٔ `main` در commit `86c9862dc765353f046daacca36ac5b55b8d2373`  
**دامنه:** ساختار فایل‌ها، مرز پروژه‌ها، اسناد و دستورهای عامل‌ها، منابع تولیدشده، مسیرهای اعتبارسنجی و امکان نوشتن مستقیم روی `main`.

> این سند گزارش ممیزی و پیشنهاد اجراست؛ به‌تنهایی مجوز حذف فایل یا تغییر معماری برنامه محسوب نمی‌شود.

## ۱. نمای کلی مخزن

درخت فعلی شامل **۴۳۴ فایل و ۹۴ پوشه** است و حجم مجموع blobهای ثبت‌شده حدود **۱۵٫۷ MiB** است. مخزن چند حوزهٔ مجزا دارد:

| مسیر | نقش | تصمیم اولیه |
|---|---|---|
| `android/` | محصول اصلی؛ Kotlin و Jetpack Compose | مسیر اصلی توسعه |
| `cms/payload/` | نمونهٔ مستقل CMS با lockfile و چرخهٔ اجرای خودش | مستقل نگه داشته شود |
| `design/` | منبع canonical محتوای فارسی، توکن‌ها، manifest و قراردادها | منبع حقیقت داده و منابع |
| `public/` | منابع اصلی تصویر و فونت برای generator و پروتوتایپ وب | حفظ به‌عنوان منبع تولید |
| `src/` و تنظیمات npm ریشه | پروتوتایپ تاریخی React/Vite | توسعه داده نشود؛ فعلاً حفظ شود |
| `docs/` و `harness/` | قراردادها، شواهد، نقشهٔ راه و کنترل عامل‌ها | نگهداری و همگام‌سازی |
| `.agents/` | مهارت‌های pinned با hash و license | بدون تصمیم مستقل حذف یا جابه‌جا نشود |
| `reference/` | تصاویر مرجع مورد استفادهٔ ممیزی | حفظ شود |

## ۲. یافته‌های مهم

### P1 — ناهماهنگی وضعیت پروژه **رفع شد**
`PROJECT_STATE.md` هنوز تاریخ ۲۰۲۶-۱۱-۰۷ و HEAD قدیمی `2f67ba8` را به‌عنوان وضعیت جاری معرفی می‌کند. HEAD واقعی زمان این ممیزی `86c9862` است و تغییر R01 در ۱۱ نوامبر، ۱۱ تست جدید و وضعیت ۱۵۴ تست را به پروژه اضافه کرده است. در مقابل، `docs/PROGRESS_FA.md` بخش R01 را ثبت کرده است.

**اقدام انجام‌شده:** `PROJECT_STATE.md` به snapshot عملیاتی کوتاه تبدیل شد؛ جزئیات و شواهد در `docs/PROGRESS_FA.md` و `docs/NATIVE_VERIFICATION.json` حفظ شدند.

### P1 — سیاست line ending در baseline وجود نداشت **رفع شد**
فایل `.gitattributes` در ریشه وجود ندارد. در تاریخچهٔ پروژه، تنظیم سراسری `core.autocrlf=true` باعث اختلاف CRLF/LF و شکست کنترل hash برای فایل‌های تولیدی و مهارت pinned شده است.

**اقدام انجام‌شده:** `.gitattributes` با LF برای متن و binary برای گروه‌های فایل مناسب افزوده شد؛ blobهای مهارت‌های pinned و Catalog با parent مقایسه شدند و هیچ mass-renormalize انجام نشد. **باز:** checkout واقعی ویندوز/لینوکس هنوز باید روی ماشین مالک اعتبارسنجی شود.

### P1 — گیت خودکار GitHub وجود ندارد
در درخت فعلی پوشهٔ `.github/workflows/` دیده نمی‌شود و Combined Status برای HEAD فعلی خالی است. بنابراین موفقیت‌های ثبت‌شده در مستندات، شواهد اجرای محلی‌اند و از CI خودکار همین commit به دست نیامده‌اند.

**اقدام:** پس از تثبیت گیت‌ها، workflow سبک برای validatorها، بررسی اسناد، build/typecheck وب تاریخی در صورت نیاز و تست‌های CMS ایجاد شود. گیت Native باید با toolchain مشخص اجرا شود و نبود SDK یا وابستگی نباید به‌عنوان موفقیت گزارش شود.

### P2 — بررسی اسناد از گیت canonical جدا بود **رفع شد**
`check-docs.py` در ابتدا با قالب قبلی `PROJECT_STATE.md` همگام بود و دیگر snapshot کوتاه فعلی را نمی‌فهمید.

**اقدام انجام‌شده:** parser اکنون ارقام فارسی/عربی/انگلیسی را می‌خواند، شمار `@Test` را با تست‌های Kotlin و شمار string resourceها را با XML تولیدی مقایسه می‌کند، نام تکراری resource را رد می‌کند و لینک/فهرست اسناد را کنترل می‌کند. هفت آزمون واحد برای parser و شمارنده‌ها در `scripts/test-docs-check.py` اضافه شد. هر دو اسکریپت به `scripts/audit-project.py` متصل شدند؛ فایل‌های untracked غیرignored هم در Git بررسی می‌شوند و source ZIP بدون .git با os.walk و حذف پوشه‌های cache/build پیش از descent پیمایش می‌شود؛ اجرای کامل audit در این نشست هنوز انجام نشده است.

### P2 — ورودی‌های عامل‌های کدنویسی چندلایه بودند **رفع شد**
`AGENTS.md`، `CLAUDE.md`، `ZCODE.md` و `harness/ZCODE_SYSTEM_PROMPT_FA.md` همگی بخشی از قواعد کار را تکرار می‌کنند. وجود entry point جدا برای ابزارها لازم است؛ تکرار سیاست‌ها خطر ناسازگاری ایجاد می‌کند.

**اقدام انجام‌شده:** `AGENTS.md` مرجع canonical قواعد محصول/مهندسی است و `CLAUDE.md` به entrypoint کوتاه تبدیل شد؛ `ZCODE.md` و دستور کامل هارنس به‌دلیل نقش مستقل حفظ شدند.

### P2 — اسناد تاریخی ریشه مرتب شد؛ جداسازی کد وب باز است
`DESIGN_BRIEF.md`، `PROMPT_01.md`، `README_FA.md` و `src/` متعلق به پروتوتایپ اولیهٔ React/Google AI Studio هستند و اکنون تاریخی محسوب می‌شوند. برخی از این اسناد همین حالا نیز برچسب تاریخی دارند.

**اقدام انجام‌شده:** سه سند Markdown اولیه به `docs/history/web-prototype/` منتقل شدند؛ محتوا و منابع مشترک حفظ شد. **باز:** کد و تنظیمات React/Vite در ریشه باقی‌اند چون build فعلی و `public/`/`design/` مشترک به آن‌ها وابسته‌اند؛ جداسازی کامل باید در پروژهٔ مستقل و با حفظ build انجام شود.

## ۳. مواردی که نباید به‌عنوان فایل اضافه حذف شوند

1. **`DesignTokens.kt` و `AvaTokens.kt`:** اولی خروجی تولیدی رنگ‌های خام از `design/design_tokens.json` است؛ دومی نقش‌های معنایی و مقیاس فاصله/شکل/ارتفاع/حرکت را تعریف می‌کند. مسئولیت یکسان ندارند.
2. **`public/ava-assets` و منابع drawable در Android:** کپی‌های byte-identical عمدی‌اند. `scripts/sync-android-resources.py` منابع Android را از `public/` تولید و `--check` آن‌ها را کنترل می‌کند.
3. **`AvaUI.kt` و `ui/screens/Components.kt`:** هم‌پوشانی بخشی از migration طراحی است. در R01 هیچ صفحه‌ای مهاجرت نکرده و صفحات هنوز از کامپوننت‌های قبلی استفاده می‌کنند؛ ادغام یا حذف زودهنگام خلاف برنامهٔ R02 به بعد است.
4. **`.agents/skills/`:** مهارت‌ها قفل hash و مجوز دارند و قرارداد پروژه حفظ آن‌ها را الزام می‌کند.
5. **lockfileهای ریشه و CMS:** یکی متعلق به Vite/npm و دیگری متعلق به پروژهٔ مستقل Payload/pnpm است؛ جایگزین یکدیگر نیستند.
6. **`docs/history/` و تصاویر preview/reference:** شواهد تاریخی، آزمون و طراحی هستند؛ حذف صرفاً بر اساس نام یا قدیمی بودن مجاز نیست.

در بررسی hash، ۱۸ گروه فایل با blob یکسان دیده شد: ۱۷ گروه از آینه‌سازی عمدی منابع Android/public و یک جفت تصویر preview تاریخی. حذف کپی‌های آینه‌ای توصیه نمی‌شود. جفت preview تنها پس از بررسی ارجاع‌ها می‌تواند به‌عنوان پاک‌سازی کوچک بررسی شود؛ چون Git blob یکسان را فقط یک‌بار ذخیره می‌کند، حذف مسیر دوم صرفه‌جویی معناداری در فضای object database ایجاد نمی‌کند.

## ۴. برنامهٔ پیشنهادی فاز اول: Repository Hygiene

ترتیب پیشنهادی و وضعیت اجرا:

1. **انجام شد** کوتاه‌سازی `PROJECT_STATE.md` و مشخص‌کردن محل اسناد canonical.
2. **انجام شد** افزودن `.gitattributes` و کنترل عدم تغییر blob مهارت‌های pinned و resource generated.
3. **کد تکمیل شد** بازنویسی `check-docs.py`، افزودن ۵ unit test و اتصال هر دو به `audit-project.py`. اجرای کامل checkout هنوز باز است.
4. **انجام شد** کوتاه‌سازی ورودی Claude و تمرکز قواعد در `AGENTS.md`.
5. **باز** ساخت گزارش dependency/reference برای کاندیداهای حذف؛ حذف فقط پس از اثبات نبود مصرف‌کننده.
6. پس از هر برش، اجرای گیت متناسب، ثبت نتیجهٔ واقعی و مقایسهٔ tree/diff قبل و بعد.

## ۵. ترتیب کارهای خارج از فاز اول

- مهاجرت و ادغام کامپوننت‌های قدیمی فقط در امتداد R02 تا R13 انجام شود؛ پس از آخرین مصرف‌کننده، فایل‌های جایگزین‌شده حذف شوند.
- انتقال پروتوتایپ وب به پوشهٔ آرشیو مستقل، بعد از نقشه‌برداری همهٔ path referenceها و بدون حذف تاریخچه انجام شود.
- بازطراحی معماری CMS، انتقال assetها یا ادغام lockfileها جزو پاک‌سازی فایل نیست و نباید با آن مخلوط شود.

## ۶. وضعیت دسترسی GitHub در زمان ممیزی

- حساب متصل: `MehdiGhouryani`، همان مالک مخزن.
- مجوز repository: `admin=true` و `push=true`.
- شاخهٔ `main`: مقدار `protected=false`.
- Repository rulesets: پاسخ فهرست خالی.
- Combined Status برای HEAD ممیزی: خالی.

این داده‌ها نشان می‌دهند مسیر نوشتن مستقیم روی `main` از نظر مجوز اتصال و metadata شاخه مهیاست؛ با این حال، تا ثبت و تأیید commit واقعی، نباید آن را push عملیِ آزمایش‌شده نامید.


## ۷. الحاقیهٔ وضعیت پس از پاک‌سازی ۲۰۲۶-۱۱-۱۹

این گزارش در بخش‌های ۱ تا ۶ snapshot زمان commit `86c9862dc765353f046daacca36ac5b55b8d2373` باقی می‌ماند؛ اعداد و وضعیت آن baseline تاریخی‌اند، نه آمار لحظه‌ای مخزن.

### موارد تکمیل‌شده پس از baseline

- `PROJECT_STATE.md` به snapshot عملیاتی کوتاه تبدیل شد؛ وضعیت جزئی و شواهد در `docs/PROGRESS_FA.md` و `docs/NATIVE_VERIFICATION.json` باقی مانده‌اند.
- اسناد اولیهٔ React/Google AI Studio از ریشه به `docs/history/web-prototype/` منتقل شدند؛ منابع مشترک و کد `src/` عمداً جابه‌جا نشدند.
- گالری صرفاً تستی از فایل production به source set تست منتقل شد؛ تست Gradle بعد از این جابه‌جایی اجرا نشده است.
- wrapper تکراری scripts/validate-harness.py حذف و فراخوانی‌ها به `scripts/harness.py validate` منتقل شدند.
- `.gitattributes` در commit `4b6b1edc86c42a2bf2c0ff7c6ffe52bbdf0d849f` اضافه شد. سه blob مهارت pinned و blob فایل generated `Catalog.kt` با parent مقایسه و بدون تغییر بودند؛ هیچ renormalization سراسری انجام نشد.

### تصمیم‌های بازبینی تازه

- انتقال پروتوتایپ وب از ریشه فعلاً متوقف است: `npm run check` شامل `npm run build` است، `index.html` ورودی `/src/main.tsx` دارد، `tsconfig.json` شامل `src` و `design` است و `public/` منبع مشترک Native و وب محسوب می‌شود. انتقال نیازمند تنظیم مستقل Vite/TypeScript و مسیر assetهاست.
- `metadata.json` هنوز در ریشه حفظ شده است؛ نبود import در کد به‌تنهایی ثابت نمی‌کند فایل metadata پلتفرمی Google AI Studio دیگر لازم نیست.
- فایل ریشهٔ `.env.example` فقط دو خط توضیح بدون هیچ متغیر محیطی داشت و هیچ مصرف‌کننده‌ای در React/Native نداشت؛ حذف شد. نمونهٔ واقعی محیط CMS در `cms/payload/.env.example` حفظ شده و مسیر مستندشدهٔ راه‌اندازی CMS تغییر نکرد.
- `scripts/check-docs.py` اکنون با snapshot فعلی هم‌راستاست و از `audit-project.py` اجرا می‌شود. `PROJECT_STATE.md` اعداد ۱۵۴ تست Kotlin و ۲۹۵ string resource را به‌صورت قابل‌خواندن نگه می‌دارد. `scripts/test-docs-check.py` شش آزمون helper دارد. unit testها در محیط موقت اجرا شدند (۶ پاس)، اما اجرای کامل روی checkout واقعی مخزن و لینک‌های همهٔ اسناد هنوز تأیید نشده است.
- باقی‌ماندن کپی‌های `public/` و drawableهای Android مورد حذف نیست؛ این‌ها خروجی‌های sync هستند.

### محدودیت شواهد این الحاقیه

این بررسی از خواندن فایل‌ها و مقایسهٔ blobهای GitHub انجام شده است. checkout ویندوز/لینوکس، audit محلی، build وب، Gradle، تست Native و lint در این مرحله اجرا نشده‌اند. آخرین شاهد اجرای کامل Native همچنان اجرای ۲۰۲۶-۱۱-۱۱ است و نباید به این commitها تعمیم داده شود.

- تکرار قواعد در ورودی عامل‌ها تا حد لازم کم شد: `AGENTS.md` مرجع canonical قواعد محصول/مهندسی است و `CLAUDE.md` صرفاً نقطهٔ ورود Claude است. `ZCODE.md` و دستور کامل `harness/ZCODE_SYSTEM_PROMPT_FA.md` به‌دلیل نقش‌های متفاوت حفظ شدند.

- `AGENTS.md` اکنون هر دو مهارت مهندسی و یادگیری AVA را به تفکیک scope معرفی می‌کند؛ مهارت‌های pinned ثالث تغییر نکرده‌اند.

- سه تصویر ۱۹۲۰×۱۰۸۰ اسکرین‌شات پروتوتایپ که اشتباهاً زیر `public/assets/aistudio/` بودند و فقط در manifest ممیزی مصرف می‌شدند، به `docs/history/web-prototype/references/` منتقل شدند. هر سه Blob SHA حفظ شد و `audit-project.py` محل جدید را کنترل می‌کند؛ مجموع ۲٬۵۳۴٬۷۲۴ بایت از public خارج شد.


### بهینه‌سازی تکمیلی قوانین عامل‌ها — ۲۰۲۶-۱۱-۱۹

- **انجام شد:** سلسله‌مراتب منابع و مالکیت قواعد در `AGENTS.md` روشن شد؛ roadmap فقط task state/scope/gates را تعیین می‌کند و playbook/skillها نمی‌توانند قرارداد سراسری را تضعیف کنند.
- **انجام شد:** توالی شروع در ورودی Claude، Zcode و پرامپت Harness هم‌راستا شد؛ task ID مشخص مالک مسیر `next` را کنار می‌زند، اما بررسی status و dependency همچنان اجباری است.
- **انجام شد:** تکرار قواعد در دو skill داخلی AVA کاهش یافت؛ جزئیات UX کودک و طراحی یادگیری حذف نشدند. مهارت‌های ثالث و hash آن‌ها دست‌نخورده ماندند.
- **انجام شد:** تولید source ZIP فقط در صورت درخواست یا الزام delivery task است؛ هر چرخهٔ کوچک مجبور به بسته‌بندی نیست. دستور متناقض در `android/README.md` نیز اصلاح شد.
- **اعتبارسنجی باز:** بررسی محتوایی/ارجاعی از GitHub انجام شد؛ اجرای `harness.py validate` و `audit-project.py` روی checkout واقعی پس از این تغییرات لازم است.



## ۱۰. نتیجهٔ بازبینی اولیهٔ PRهای Dependabot — ۲۰۲۶-۱۲-۰۱

- به‌روزرسانی‌های مستقل، چند ناسازگاری وابسته به هم را آشکار کردند:
  - AGP 9.5.3 حداقل Gradle 9.6.0 می‌خواهد؛ wrapper فعلی 8.11.1 است.
  - Kotlin Android plugin 2.4.21 حداقل Gradle 8.14.4 می‌خواهد و DSL قدیمی `kotlinOptions.jvmTarget` را رد می‌کند؛ پروژه هنوز روی این DSL است.
  - TypeScript 7 واردات side-effect فایل `src/index.css` را بدون declaration رد می‌کند.
  - Next 16.4.6 با نسخهٔ pin شده در `scripts/validate-payload-prototype.py` تعارض دارد.
  - Vite 8 و `@vitejs/plugin-react` 6 باید به‌صورت هماهنگ ارتقا یابند؛ هرکدام به‌تنهایی با peer range نسخهٔ دیگر ناسازگار است.
- PRهای `actions/setup-node@v7`، `@types/node@26` و `@types/react@19.3.3` تا این snapshot CI سبز داشتند؛ ارتقاهای major/toolchain merge نشدند.
- پیکربندی Dependabot گروه‌بندی شد تا Vite/plugin، Android toolchain و CMS framework در PRهای سازگار با هم بررسی شوند؛ سقف PR باز برای هر ecosystem به ۳ کاهش یافت.
- پس از عبور کامل CI، PRهای #4، #5، #8، #13، #16، #18 و #20 به‌صورت squash ادغام شدند. تغییر `kotlinx-coroutines-test 1.11.0` از PR #7 به‌دلیل هم‌پوشانی فایل، مستقیماً روی main اعمال و PR تکراری بسته شد.


## ۱۱. نتیجهٔ نهایی فاز ۱ — ۲۰۲۶-۱۲-۰۱

### وضعیت نهایی main و CI

- آخرین commit: `668e76762f4c6c8f607228d10c105d13444b32a4`.
- آخرین اجرای CI: [46616694536](https://github.com/MehdiGhouryani/AVA/actions/runs/46616694536) — **success**.
- Android: **۱۵۴ تست JUnit، ۰ failure، ۰ error، ۰ skipped**؛ `testDebugUnitTest` و `lintDebug` موفق.
- Audit/contracts/docs/assets، web build، و CMS frozen install/typecheck/test/build همگی موفق.
- درخت Git نهایی: **۵۳۸ entry**، شامل **۴۴۰ blob** و **۹۸ tree**؛ recursive tree کامل و بدون truncation. **۱۷ گروه duplicate blob**؛ همان mirrorهای عمدی ۱۶ منبع artwork و فونت باقی ماندند.

### dependencyهای ادغام‌شده و هماهنگ‌شده

- PR #4: `actions/setup-node@v7`.
- PR #5: Robolectric 4.18.1.
- PR #8: `@types/react 19.3.3`.
- PR #13: `@types/node 26.6.11`.
- PR #16: sharp 0.35.5.
- PR #18: Vite 8 و `@vitejs/plugin-react` 6 به‌صورت هماهنگ.
- PR #20: dotenv 18.0.10.
- `kotlinx-coroutines-test 1.11.0` از PR #7، پس از conflict ناشی از تغییر هم‌زمان build.gradle، به‌صورت مستقیم روی main اعمال و PR تکراری بسته شد.
- CMS framework: Next 16.4.6، React/ReactDOM 19.3.1، همراه با lockfile هماهنگ، از شاخهٔ به‌روز‌شدهٔ Dependabot وارد main شد. PR #19 به‌دلیل قدیمی‌بودن base و conflict merge نشد؛ همان package/lock تغییرات پس از بررسی CI روی main اعمال و PR به‌عنوان superseded بسته شد.
- `validate-payload-prototype.py` طوری اصلاح شد که نسخهٔ core Payload را دقیق pin کند و همهٔ dependencyها را exact-version نگه دارد، اما اعداد Next/React را در validator تکرار نکند. این کار مانع اختلاف package.json و validator در به‌روزرسانی‌های آینده می‌شود.

### PRهای باز و عمداً merge‌نشده

- PR #3: تغییرات UI/entry-auth؛ خارج از فاز hygiene و دارای هم‌پوشانی با roadmap/کامپوننت‌ها.
- PR #9: TypeScript 7؛ build به‌علت TS2882 برای side-effect CSS import شکست خورد.
- PR #21: Android build toolchain؛ AGP 9.5.3 به Gradle 9.6.0 نیاز دارد و Kotlin plugin 2.4.21 نیز DSL فعلی `kotlinOptions.jvmTarget` را نمی‌پذیرد.
- PR #23: Kotlin Compose plugin 2.4.21؛ به‌روزرسانی عمدهٔ هم‌راستا با مهاجرت Kotlin/Gradle است و جدا نگه داشته شد.

### جمع‌بندی دامنه

- حذف فایل یا کد محصول انجام نشد، چون هیچ کاندیدای حذف بدون مصرف‌کننده با شواهد کافی اثبات نشد.
- `metadata.json`، React/Vite تاریخی، کامپوننت‌های مهاجرت Compose، توکن‌های طراحی و mirrorهای منابع حفظ شدند.
- هیچ UI، artwork، محتوای آموزشی canonical، رفتار محصول یا هویت Living Garden تغییر نکرد.
- هیچ APK/AAB ساخته نشد؛ QA دستگاه، integration واقعی PostgreSQL/MinIO و human review همچنان گیت‌های جدا هستند.


> یادداشت نسخه‌ها: بخش‌های ۱۰ و ۱۱ snapshotهای میانی طی اجرای ممیزی هستند. وضعیت نهایی و معتبر پس از ادامهٔ فاز در این بخش ثبت شده است.

## ۱۲. وضعیت نهایی پس از ادامهٔ فاز ۱ — ۲۰۲۶-۱۲-۰۱

### آخرین CI و وضعیت درخت

- Main commit: `bb952ffba1efd61cad604fbd1e830450d25fb65e`.
- [CI run 46623685587](https://github.com/MehdiGhouryani/AVA/actions/runs/46623685587): **success** در هر چهار job (audit/contracts/assets/docs، وب، Android، CMS).
- Native: **۱۵۴ JUnit tests، صفر failure، صفر error، صفر skipped**. هر دو Gradle task شامل `testDebugUnitTest` و `lintDebug` موفق.
- درخت Git: **۵۳۹ entry** شامل ۴۴۱ blob و ۹۸ tree؛ recursive response کامل و بدون truncation. ۱۷ گروه blob تکراری همچنان mirrorهای عمدی منابع artwork و فونت‌اند.
- PRهای باز در پایان این snapshot: فقط PR #3 برای Entry/Auth UI؛ عمداً خارج از دامنهٔ hygiene نگه داشته شد.

### اصلاحات build و TypeScript

- Android toolchain به AGP 9.3.1، Gradle Wrapper 9.7.0، Compose compiler plugin 2.4.21 و Kotlin داخلی AGP هم‌تراز شد؛ پلاگین `org.jetbrains.kotlin.android` حذف شد و `kotlinOptions` قدیمی دیگر استفاده نمی‌شود.
- JDK 17، compileSdk/targetSdk 35، minSdk 26 بدون تغییر باقی ماندند؛ CI از Android Build Tools 36.0.0 استفاده می‌کند.
- Root web prototype به TypeScript 7.0.2 ارتقا یافت؛ `src/vite-env.d.ts` declaration برای side-effect CSS import دارد.
- CMS نیز به TypeScript 7.0.2 ارتقا یافت؛ گزینهٔ حذف‌شدهٔ `baseUrl` از tsconfig حذف شد و مسیرهای `@/*` و `@payload-config` حفظ شدند.

### dependencyهای تأیید و ادغام‌شده

- GitHub Actions: `actions/setup-node@v7`.
- Root prototype: Vite 8 و `@vitejs/plugin-react` 6.
- CMS: Payload 3.92.1، Next 16.4.6، React/ReactDOM 19.3.1، GraphQL 16.15.0، TypeScript 7.0.2، Vitest 5.1.2، cross-env 10.1.0، dotenv 18.0.10 و sharp 0.35.5.
- CMS dev tooling: `@types/node 26.6.11` و `@types/react 19.3.3`; pnpm 11.25.0.
- Android: DataStore 1.3.0، coroutines Android/test 1.11.0، Robolectric 4.18.1.
- Dependabot groups برای Vite/plugin، CMS framework، Android test runtime و Android toolchain باقی ماندند. درخواست labelهای تعریف‌نشده از config حذف شد.
- تغییرات کم‌ریسک با CI سبز ادغام یا روی main اعمال شدند؛ lockfileهای مستقل npm/pnpm حفظ شدند.

### موارد عمداً به تعویق‌افتاده یا خارج از فاز

- Compose BOM پیشنهادی 2026.11.01 به artifactهایی می‌رسید که `compileSdk 37/37.1` لازم داشتند؛ چون پروژه هنوز روی compileSdk/targetSdk35 است، PR مربوطه بدون تغییر پلتفرم بسته شد.
- ارتقاهای ناسازگار اولیهٔ AGP 9.5.3/Gradle 9.9 و Kotlin plugin جداگانه بسته شدند؛ به‌جایش ترکیب پشتیبانی‌شده و تست‌شدهٔ AGP 9.3.1/Gradle 9.7/Compose plugin 2.4.21 وارد شد.
- PR #3 مربوط به UI/Entry/Auth باز و merge‌نشده ماند؛ تغییر محصول در cleanup فاز ۱ ادغام نشد.
- هیچ فایل یا کامپوننت محصول بدون اثبات نبود مصرف‌کننده حذف نشد. React/Vite تاریخی، metadata پلتفرمی، توکن‌های طراحی، کامپوننت‌های migration و mirrorهای assets حفظ شدند.
- هیچ UI، artwork، محتوای canonical، رفتار محصول یا هویت Living Garden تغییر نکرد. APK/AAB ساخته نشد؛ DB/S3 integration واقعی، device QA و بازبینی انسانی همچنان گیت‌های مستقل هستند.


## ۱۳. ممیزی جاری main — ۲۰۲۶-۱۲-۱۲

**Baseline:** `main` در `15d6a430278eda793f320029acd76fca4c937383`. این بخش snapshot جاری را به نتایج تاریخی بالا اضافه می‌کند و آن‌ها را بازنویسی نمی‌کند.

### شمار و ساختار درخت

- Recursive Git tree: **۵۴۹ entry**.
- توزیع مسیرهای اصلی: `.agents/` ۱۱۹ فایل؛ `docs/` ۱۱۶؛ `android/` ۱۰۸؛ `cms/` ۵۹؛ `src/` ۳۵؛ `scripts/` ۲۷؛ `public/` ۲۵؛ `harness/` ۱۷؛ `design/` ۱۷؛ `reference/` ۸.
- Blobهای تکراری: **۱۸ گروه**؛ ۱۷ گروه mirror عمدی artwork از `public/ava-assets` به drawableهای Android (۱۶ raster و یک VectorDrawable) و یک گروه فونت Vazirmatn از `public/fonts` به Android font resource.
- در snapshot جاری duplicate blob مستقل دیگری خارج از این mirrorهای generator دیده نشد. Git blobهای همسان را یک‌بار ذخیره می‌کند؛ حذف مسیر تولیدی هم‌محتوا فضای object database را به‌طور معنادار کم نمی‌کند و منبع/خروجی sync را می‌شکند.

### تصمیم فایل‌ها و مسیرهای حساس

| مسیر/گروه | شواهد مصرف یا نقش | تصمیم |
|---|---|---|
| `public/ava-assets` و `android/app/src/main/res/drawable-nodpi` | `scripts/sync-android-resources.py` آن‌ها را mirror می‌کند؛ CI با `--check` hash/محتوا را کنترل می‌کند | هر دو حفظ؛ Android خروجی تولیدی است |
| `public/fonts/Vazirmatn.ttf` و `android/.../res/font/vazirmatn.ttf` | منبع و خروجی generator | هر دو حفظ |
| `design/` | content، schema، release hash، tokens و asset manifest canonical | حفظ؛ تغییر فقط با validator/generator |
| `.agents/` | ۳ skill قفل‌شده با SHA256 و license؛ audit هر سه را verify می‌کند | هیچ فایل skill حذف/ویرایش نشود مگر با فرآیند lock |
| `reference/` و تصاویر تاریخچه | در `design/screen-references.audit.json` ثبت و audit با hash و set دقیق کنترل می‌شوند | حفظ؛ تصویر خارج از manifest به‌عنوان فایل اضافی تلقی نشود |
| `src/` و Vite ریشه | root `npm run check` شامل audit و build است؛ `tsconfig.json` به `src` و `design` وابسته است | فعلاً حفظ؛ انتقال فقط با extraction کامل build و مسیرهای asset |
| `metadata.json` | metadata پلتفرمی Google AI Studio؛ نبود import کد، بی‌نیازی پلتفرم را ثابت نمی‌کند | حفظ |
| `cms/payload/` و lockfileها | پروژه مستقل Payload/Next با pnpm و lockfile خودش | حفظ جداسازی؛ ادغام lockfile ممنوع |
| `DesignTokens.kt` و `AvaTokens.kt` | اولی خروجی رنگ‌های خام از JSON؛ دومی نقش‌های معنایی/spacing/motion/elevation | دو مسئولیت متفاوت؛ ادغام/حذف نشود |
| `AvaUI.kt` و `ui/screens/Components.kt` | migration کامپوننت‌های قدیمی به R01 هنوز همهٔ صفحه‌ها را پوشش نداده | تا مهاجرت آخرین مصرف‌کننده حفظ |
| `README.md` و `docs/README.md` | یکی quick start ریشه و دیگری index اسناد تخصصی است | هر دو حفظ |
| `docs/history/` و `harness/WORKLOG.md` | تاریخچه و شواهد اجرای قابل ردیابی | حفظ؛ خلاصه‌سازی به معنی حذف شواهد نیست |

### گیت‌های واقعی روی همین baseline

CI run `48928540858` روی commit `15d6a430278eda793f320029acd76fca4c937383` کامل و موفق شد:

- Native: **۱۵۶ تست، ۰ failure، ۰ error، ۰ skipped**؛ `testDebugUnitTest` و `lintDebug` موفق.
- Web prototype build: موفق.
- Payload CMS typecheck، tests و build: موفق.
- Contracts/assets/repository hygiene: موفق؛ Harness معتبر (۲۲ task در ۶ phase)، Activity kinds tests برابر ۷/۷، Docs check صفر مشکل و Project audit موفق.
- Project audit: content/release/audio/CMS contracts، Payload prototype، harness، deterministic bundle/tamper، migration، docs consistency، asset dimensions، ۳ skill hash، ۱۰ design references، font و generated native resources را کنترل کرد.

### نتیجهٔ پاک‌سازی

هیچ فایل/پوشه‌ای حذف یا جابه‌جا نشد؛ هیچ کاندیدای حذف با شواهد کافی برای نبود مصرف‌کننده، نبود نقش generator، نبود نیاز تاریخی و نبود اثر بر audit اثبات نشد. این **نتیجهٔ مثبت ممیزی** است، نه توقف کار: ساختار موجود مرزهای روشن دارد و حذف کپی‌های تولیدی/تاریخی فقط برای کاهش شمار فایل‌ها آسیب‌زا خواهد بود.

**محدودیت:** GitHub recursive tree، فایل‌های tracked را نشان می‌دهد؛ وضعیت working tree محلی یا فایل untracked روی رایانهٔ مالک از این ابزار قابل مشاهده نیست. CI audit روی checkout خودش موفق است، اما این به معنی مشاهدهٔ فایل‌های محلی کاربر نیست.
