# وضعیت واقعی AVA — سورس ۰٫۶٫۱

فاز ۰٫۶٫۱ اکنون علاوه بر برش واقعی محتوای سطح ۱، پروژهٔ مستقل Payload و هارنس ادامهٔ کار دارد. مسیر توسعه‌ای ۳ واحد، ۶ درس و ۱۷ فعالیت است. CMS شامل PostgreSQL، adapter خصوصی S3، پنج collection، نقش‌های شش‌گانه، قرنطینه و دو بازبینی صوت، audit و export قطعی است. مرز master/delivery fail-closed است و ۱۸ تست دامنه CMS موفق‌اند. با درخواست صریح مالک، مسیر ساخت APK فعال و اسکریپت یک‌مرحله‌ای build/verify افزوده شد؛ اما APK در محیط حاضر تولید نشد، زیرا Android SDK/Build Tools وجود ندارد و Gradle 8.11.1 نیز به علت `Network is unreachable` قابل دریافت نیست. امتیاز مهندسی عمداً افزایش نیافته است.

## خلاصهٔ قابل سنجش

- پیشرفت کل نقشهٔ ۱۰۰ امتیازی: **۴۵ از ۱۰۰ (۴۵٪)**.
- پیشرفت تا محدودهٔ پایان فاز ۰٫۶٫۱: **۴۵ از ۵۵ امتیاز (۸۲٪)**.
- خود فاز ۰٫۶٫۱: **۸ از ۱۰ امتیاز**.
- دو امتیاز باز این فاز میان سه گیت تقسیم می‌شوند: integration واقعی DB/object storage، تأیید متخصص آموزش/صوت و compile/QA Native.
- درصدها شواهد مهندسی‌اند؛ آمادگی انتشار یا اثربخشی آموزشی را نشان نمی‌دهند.

## چک‌لیست فازبندی

| فاز | وزن | بسته‌شده | وضعیت | کار باز اصلی |
|---|---:|---:|---|---|
| مبنا و معماری محتوا — ۰٫۴٫۲ | ۱۰ | ۶ | 🟡 | ابزار/دستگاه/تأیید آموزشی |
| قرارداد content v3 — ۰٫۵٫۰ | ۱۰ | ۹ | 🟡 | اجرای Native |
| runtime محتوای محلی — ۰٫۵٫۱ | ۱۰ | ۹ | 🟡 | persistence دیسک و اجرای Native |
| موتور فعالیت v3 — ۰٫۶٫۰ | ۱۵ | ۱۳ | 🟡 | compile و QA دستگاه |
| محتوای سطح ۱ + CMS spike — ۰٫۶٫۱ | ۱۰ | ۸ | 🟡 | integration DB/storage، review آموزشی/صوت و QA |
| CMS MVP و workflow صوت — ۰٫۷٫۰ | ۱۵ | ۰ | ⬜ | پنل، upload، quarantine، QC، audit و release آزمایشی |
| همگام‌سازی offline-first — ۰٫۷٫۱ | ۱۰ | ۰ | ⬜ | persistence، دانلود، verify، activation و rollback |
| غنی‌سازی، QA و انتشار — ۰٫۸٫۰+ | ۲۰ | ۰ | ⬜ | محتوای کامل، دستگاه، حقوقی، حساب و release |
| **جمع** | **۱۰۰** | **۴۵** | **۴۵٪** | APK/AAB عمداً ساخته نشده است |

## چک‌لیست انجام‌شده در ۰٫۶٫۱

- [x] نسخه اپ ۰٫۶٫۱ و versionCode 16.
- [x] ترتیب سه‌مرحله‌ای سطح ۱: نشانه‌ها → صداهای واژه → واژه‌های نخست.
- [x] دو درس تازه: «اول و آخر واژه» و «صداها کنار هم».
- [x] پنج فعالیت تازه: دو InitialSound، یک FinalSound و دو Blend.
- [x] تغییر معنایی دو فعالیت نقطه از Recognize به DotFamily بدون تغییر ID.
- [x] افزایش دامنه از ۴ درس/۱۲ فعالیت به ۶ درس/۱۷ فعالیت؛ ۲ قصه/۹ صفحه ثابت.
- [x] اصلاح صوت فعالیت واجی: `writtenFallback` واژهٔ محرک است و target پاسخ.
- [x] TTS/hint برای «بابا»، «مادر» و «آب» به‌جای لو‌دادن پاسخ حرف.
- [x] سه نیاز صوت تازه؛ inventory اکنون ۲۲ asset و ۱۲ prompt فعالیت دارد.
- [x] migration قطعی v2→canonical ۰٫۶٫۱ و حفظ IDهای قدیمی.
- [x] strict JSON loader و رد کلید تکراری در قراردادهای release.
- [x] قرارداد `cms-export-v1` مستقل از Strapi/Payload.
- [x] شش نقش و پنج separation rule برای جلوگیری از self-approval.
- [x] fixture خروجی Payload و validator تطبیق محتوا/صوت.
- [x] چهار blocker واقعی publication: محتوای تأییدنشده، صوت تأییدنشده، export جزئی و candidate ناآماده.
- [x] مقایسه منابع رسمی و انتخاب مشروط Payload برای prototype؛ انتخاب production هنوز مشروط است.
- [x] پروژهٔ مستقل Payload 3.92.1 با نسخه‌های دقیق، lockfile، PostgreSQL و adapter رسمی S3.
- [x] پنج collection واقعی: Users، CurriculumItems، AudioAssets، Releases و AuditEvents.
- [x] bootstrap امن مدیر نخست، کنترل دسترسی شش‌نقشی و فیلدهای server-managed غیرقابل‌دستکاری از API.
- [x] upload صوت با allowlist، سقف ۲۵ MiB، تشخیص magic WAV/MP3/M4A و SHA-256 در `beforeValidate`.
- [x] workflow قرنطینه → review فنی → review آموزشی → تأیید، با ممنوعیت self-review و reviewer تکراری.
- [x] release gate، audit append-only در سطح API و export قطعی بر پایه stable ID.
- [x] موفقیت ۱۸ تست CMS، type-check، تولید payload-types و production build با routeهای Admin/REST/GraphQL.
- [x] بستن شکاف master/delivery: inspection پیش از review و delivery آماده/hash معتبر پیش از release.
- [x] export صوت فقط از delivery metadata؛ filename/hash فایل master قرنطینه وارد خروجی اپ نمی‌شود.
- [x] افزایش تست‌های دامنه CMS از ۱۶ به ۱۸ برای inspection و delivery gate.
- [x] هارنس tool-neutral برای Zcode/Codex/Claude: ۱۴ task، ۴ فاز، dependency بدون چرخه و commandهای allowlisted.
- [x] چهار playbook تفصیلی برای integration، CMS/audio، offline sync و quality/release.
- [x] human gate غیرقابل‌خودکارسازی برای review آموزشی، حقوق صوت و QA دستگاه.
- [x] مرتب‌سازی تحویل نهایی: مسیرهای canonical، ignore cache/build/keystore و فیلتر ZIP سورس.
- [x] اسکریپت رسمی `build-android-apk.py` برای sync → audit → test → lint → assembleDebug → integrity/hash.
- [x] تلاش واقعی build در محیط فعلی: JDK 17 موجود است.
- [ ] تولید APK: Android SDK/Build Tools نصب نیست و Gradle 8.11.1 از شبکه دریافت نمی‌شود.
- [x] اضافه‌شدن تست UI برای fallback/hint واژهٔ محرک؛ مجموع تست‌سورس ۱۰۴.
- [x] audit محتوا، migration، release hash، صوت، CMS، bundle deterministic و tamper rejection موفق.
- [ ] اجرای integration واقعی server با PostgreSQL/MinIO؛ Docker در محیط حاضر نصب نیست.
- [ ] اسکن malware، decode واقعی، transcode و delivery job صوت (فاز ۰٫۷٫۰).
- [ ] تأیید ترتیب، distractorها، متن و تلفظ توسط متخصص آموزش فارسی.
- [x] اجرای کامل Native در ۲۰۲۶-۱۱-۱۱: ۱۵۴ تست، ۰ شکست/خطا و lint موفق.
- [ ] اجرای دوبارهٔ Gradle test/lint پس از پاک‌سازی‌های ۲۰۲۶-۱۱-۱۹؛ آخرین اجرای کامل به قبل از این تغییرها تعلق دارد.
- [ ] QA نظارت‌شده روی emulator/گوشی واقعی و مشاهدهٔ کودک؛ تست Native جای این گیت انسانی/دستگاهی را نمی‌گیرد.

## دلیل ترتیب آموزشی

شناخت دیداری و تفاوت نقطه قبل از آگاهی صدای آغاز/پایان می‌آید؛ سپس دو فعالیت کوتاه کنارهم‌گذاری نشانه، کودک را برای ساخت واژه آماده می‌کند. `Segment` و `PositionalForm` عمداً فعال نشده‌اند: interaction فعلی برای segmentation و محرک جایگاه حرف هنوز از نظر آموزشی کافی نیست. جزئیات در `LEVEL1_SEQUENCE_FA.md` ثبت است.

## وضعیت CMS و صوت

Payload برای prototype از حالت ADR خارج و به سورس اجرایی تبدیل شده است: نسخهٔ پایدار 3.92.1، PostgreSQL، S3-compatible خصوصی، access/hook/version، پنج collection و ۱۸ تست دامنه. production build بدون DB موفق است، اما خود server و مسیر upload در برابر PostgreSQL/MinIO اجرا نشده‌اند؛ بنابراین تصمیم production هنوز مشروط است. تشخیص magic/hash پیاده شده ولی antivirus، decode و transcode عمداً به‌عنوان گیت واقعی باقی مانده‌اند.

اپ Android هیچ وابستگی، URL یا query مستقیم به CMS ندارد. ادمین آینده asset را مدیریت می‌کند؛ compiler فقط export کامل و تأییدشده را به ContentRelease تبدیل می‌کند. TTS دستگاه همچنان fallback توسعه است.

## شواهد همین سورس

| بررسی | نتیجه |
|---|---|
| resource sync | ۱۶ تصویر، ۲۶۳ متن، ۳ واحد، ۶ درس، ۱۷ فعالیت، ۲ قصه |
| content migration/contract | موفق؛ v2→v3 قطعی و hash release معتبر |
| audio inventory | موفق؛ ۲۲ asset، ۱۲ prompt و ۹ صفحه قصه |
| CMS contract | موفق؛ ۶ نقش، ۳ رکورد spike و ۴ blocker publication |
| Payload prototype | type-check و ۱۸/۱۸ تست موفق؛ type generation/build قبلی موفق؛ ۵ collection و ۶ نقش |
| coding-agent harness | معتبر؛ ۱۴ task در ۴ فاز، dependency بدون چرخه، scope و gate امن |
| DB/object storage | compose آماده است؛ اجرا نشد چون Docker در محیط نصب نیست |
| bundle/tamper | موفق و deterministic |
| JSON/Python | ۷۶ JSON strict و Python compile موفق |
| تست‌های Native/Compose در سورس | ۱۴۰ |
| اجرای Gradle/APK | JDK 17 و Android SDK 35 و Gradle 8.11.1 در سندباکس نصب‌اند؛ اجرای Gradle در سندباکس ممکن نیست — پس از Ask شدن `other_tcp` پیام مسدودیت رفت ولی daemon جاوا همان اول می‌میرد (مسیر دادهٔ loopback سیاه‌چاله است)؛ مالک گیت‌ها را روی Android Studio ماشین خودش اجرا می‌کند؛ هیچ تستی هنوز اجرا نشد |
| permission اینترنت/میکروفن | وجود ندارد |
| APK/AAB | ساخته نشد |

## گیت‌های باز و قدم بعد

1. اجرای Compose روی محیط دارای Docker و اثبات migration، bootstrap مدیر، upload خصوصی و signed download.
2. افزودن malware scan، decode با ابزار واقعی، transcode و job ساخت delivery.
3. اثبات access control، دو review، audit و export deterministic در تست integration متصل به DB/S3.
4. طراحی store دیسکی content bundle و process-death recovery پیش از remote sync.
5. اجرای Native tests/lint و رندر typeهای تازه در toolchain کامل.

قدم بعدی ثبت‌شده: اجرای `python3 scripts/build-android-apk.py --output-dir <PATH>` در محیط دارای JDK 17، Android SDK 35/Build Tools و Gradle 8.11.1؛ سپس ثبت hash APK و QA نصب. در هارنس، `061-db-s3-integration` نیز در محیط دارای Docker باز است.

## بروزرسانی ۲۰۲۶-۱۱-۰۳ — برش‌های شاخه‌های Claude (بدون اثبات Native)

این بخش تغییرهای پس از ۰٫۶٫۱ را جدا از شواهد بالا نشان می‌دهد. هیچ گیت باز بسته نشد و درصد‌ها تغییر نکردند.

- تست‌های سورس اکنون ۱۱۶ است (۱۰۴ + ۱۲ تازه)؛ رشته‌های تولیدی ۲۶۴ (+ `app.skip_step`).
- اجرا‌شده (`ran`): `scripts/jvm-core-check.py` روی `content` و `data`: ۳۸ تست پاس؛ همهٔ validatorها؛ `audit-project.py` پاس (پس از حذف سه مرجع کهنهٔ `.aistudio` از ممیزی).
- تغییرهای UI/ViewModel/DataStore (اندازهٔ لمس ۶۴/۷۲dp، رد کردن پس از دو اشتباه، `activeDays`) فقط `read in code` هستند و کامپایل نشده‌اند.
- گیت‌های باز بدون تغییر: Gradle/lint، تأیید متخصص آموزش، صوت انسانی، DB/S3، QA دستگاه.

## بروزرسانی ۲۰۲۶-۱۱-۰۵ — toolchain و رفع P0 در شاخهٔ `phase-1-native-toolchain` (بدون اجرای Gradle)

این بخش کار تسک `061-native-toolchain` را نشان می‌دهد. هیچ گیتی بسته نشد و امتیاز ۴۵ عمداً تغییر نکرد.

- محیط toolchain در سندباکس آماده شد: OpenJDK 17.0.20.1 (apt)، Android SDK 35 (پلتفرم ext15، build-tools 35.0.0، platform-tools — با curl گرفته شد چون `sdkmanager` با جاوا به شبکه نمی‌رسد)، Gradle 8.11.1 (توزیع با SHA-256 تاییدشده).
- اجرای Gradle در این سندباکس ممکن نیست: سوکت‌های JVM بسته‌اند (`other_tcp` روی Deny) و با جاوای ساده بازتولید شد — دانلود wrapper، IPC حلقه‌به‌حلقهٔ daemon و دانلود وابستگی‌ها هر سه می‌میرند. رفع آن دست کاربر است: Muse settings ← Permissions ← Direct network protocols ← `other_tcp` روی Ask. تا آنجا `testDebugUnitTest` و `lintDebug` اجرا نشده‌اند.
- رفع P0 (فقط `read in code`، کامپایل نشده): در `AvaViewModel` بارگذاری محتوا به `loadContent()` جدا شد و شکست آن بنر تلاش دوباره (`storageError`، همان بنری که در Splash هم دیده می‌شود) را نشان می‌دهد؛ `retryStorage()` حالا محتوای ناموفق را هم دوباره بار می‌کند. دو تست رگرسیون تازه در `AvaViewModelTest` (همیشه‌خراب و یک‌بار‌خراب) این رفتار را می‌سنجند؛ مجموع تست‌های سورس اکنون ۱۲۲ است.
- رشتهٔ نسخه درست شد: `design/strings.fa.json` (`version`) از «۰٫۴٫۱» به «۰٫۶٫۱» و `strings.xml` با sync بازتولید شد؛ `sync --check` پاس شد.
- `android/gradlew` در ریپو مجوز اجرا ندارد (mode 644)؛ تغییر mode با API گیت‌هاب قابل push نیست و موقع مرج با یک دستور `chmod +x android/gradlew` انجام می‌شود.
- اجرا‌شده (`ran`): `audit-project.py`، `validate-harness.py`، `check-docs.py` (پس از اصلاح شمار تست در `PROJECT_STATE.md` به ۱۲۲)، `validate-content-contract.py`، `sync --check` — همه پاس.
- گیت‌های باز بدون تغییر: Gradle/lint (مسدود به تنظیم کاربر)، تأیید متخصص آموزش، صوت انسانی، DB/S3، QA دستگاه.

## بروزرسانی ۲۰۲۶-۱۱-۰۵ — تکمیل v1-3 و اسکریپت I7 در شاخهٔ `phase-1-native-toolchain` (بدون اجرای Gradle)

این بخش بقیهٔ موارد گام v1-3 و اسکریپت اعتبارسنجی تحویل صوت (I7) را نشان می‌دهد. هیچ گیتی بسته نشد و امتیاز ۴۵ عمداً تغییر نکرد.

- مورد ۳ (برگردانده شد — تصمیم مالک ۲۰۲۶-۱۱-۰۵): کد آزمایشی در حالت دولوپ می‌ماند — راهنمای `mock_hint` در صفحه‌های Phone و OTP و رشته‌اش برگردانده شد؛ `strings.xml` و `TextIds.kt` با sync بازتولید شدند (رشته‌ها دوباره ۲۹۵). حذف `mock_hint` و کد `123456` از مسیر انتشار به گام v1-7 موکول شد، وقتی سرویس واقعی می‌آید.
- مورد ۴: `SessionSnapshot` نسخه ۲ شد — `wrongCount` و وضعیت Match (`matched` و `mismatch`) هم در snapshot ذخیره می‌شوند؛ decode نسخهٔ ۱ را هم هنوز می‌خواند. `restore()` وضعیت Match را اعتبارسنجی می‌کند و یک Match کامل را checked/correct برمی‌گرداند.
- مورد ۵: guard برای Match غیرقابل‌بازی — وقتی توکن‌های PairMatch کمتر از دو تا باشند، `canSkip` همیشه true است تا کاربر روی صفحهٔ خالی گیر نکند؛ دکمهٔ رد کردن (که از قبل هست) راه خروج است.
- مورد ۶: کاهش حرکت زنده خوانده می‌شود — `AvaApp` تغییر `ANIMATOR_DURATION_SCALE` را با ContentObserver دنبال می‌کند (نه یک‌بار با remember) و مقیاس ۰٫۵× هم حرکتِ کاهش‌یافته حساب می‌شود.
- مورد ۷: آستانه‌های compact یکدست شدند — `LayoutThresholds` در `AvaTheme` با `compactWidth=360.dp` و `compactHeight=640.dp`؛ دو استثنا (۶۵۰ در Auth و ۳۴۰ در Story) اصلاح شدند. assertionهای ۴۸dp در `NativeUiTest` به ۶۴dp رسیدند (هدف لمسی ۶۴dp که در خود کامپوننت‌ها بود).
- مورد ۸: `LearnerRepository.decode` حالا با named arguments ساخته می‌شود و اندازهٔ حباب‌ها در `BubbleTask` واکنشی است — در عرض ۳۲۰ سه حباب ۹۶dp دیگر تمام عرض را پر نمی‌کنند و حداقل ۱۶dp فاصله می‌ماند (کف ۶۴dp، سقف ۹۶dp).
- تست‌های خروجی: دو تست تازه در `ActivityEngineTest` (round-trip وضعیت Match و wrongCount + سازگاری v1، و رد کردن Match خالی + کامل‌شدن توکن فرد)، `MainActivityTest` (smoke test سیم‌کشی onCreate) و `AndroidNarratorTest` (play بدون صدای فارسی، Missing می‌دهد؛ همهٔ فراخوانی‌ها پس از close امن‌اند). مجموع تست‌های سورس اکنون ۱۲۷ است.
- I7: `scripts/validate-audio-delivery.py` نوشته شد — تحویل صوت مسیر B را با inventory می‌سنجد: وجود فایل، فرمت (WAV با magic bytes و هدر، MP3 با پیمایش فریم)، مدت (۰٫۲ تا ۳۰ ثانیه) و تطابق sha256؛ حالت `--record` هش و codec و مدت را در inventory ثبت می‌کند. با فیکسچرهای WAV/MP3 ساخته‌شده تست شد (OK/FAIL درست). هنوز تحویلی نداریم: ۷ مورد لازم، ۰ تحویل‌شده. اسکریپت به‌عنوان گیت دوم تسک `080-human-audio-rights` در `harness/roadmap.json` اضافه شد و I7 در `docs/COMPLETION_PLAN_FA.md` تیک خورد.
- اجرا‌شده (`ran`): `audit-project.py`، `validate-harness.py`، `check-docs.py` (پس از اصلاح شمار تست به ۱۲۷ و رشته‌ها به ۲۹۴ در `PROJECT_STATE.md` و stage کردن فایل‌های تازه)، `validate-content-contract.py`، `sync --check`، `validate-audio-delivery.py` (بدون تحویل: exit 1 درست؛ با فیکسچر: رفتار OK/FAIL درست) — همه پاس، جز `validate-audio-delivery.py` بدون تحویل که طبق طراحی fail می‌کند.
- گیت‌های باز بدون تغییر: Gradle/lint (مسدود به تنظیم کاربر — تست جاوا ۱۸:۲۷ دوباره مسدود بودن را نشان داد)، تأیید متخصص آموزش، صوت انسانی (تحویل ۷ prompt)، DB/S3، QA دستگاه.

## بروزرسانی ۲۰۲۶-۱۱-۰۵ — I8: fixture همهٔ نوع‌ها برای تست UI (بدون اجرای Gradle)

- I8 (`AllKindsFixture` و `AllKindsUiTest` در `android/app/src/test`) ساخته شد: یک درس مصنوعی با یک task از هر ۱۲ نوع فعالیت، فقط برای تست — هیچ ورودی به محتوای منتشرشده ندارد. تست هر نوع را از مسیر واقعی صفحهٔ درس رندر می‌کند و متن هدف (یا اولین توکن در Match) و بودن/نبودن دکمهٔ «بررسی کن» را می‌سنجد. این تنها جایی است که rendererهای Find و Bubble و Match تمرین می‌شوند، چون کاتالوگ منتشرشده هنوز taskای از این نوع‌ها ندارد. PositionalForm و Segment هم در fixture هستند، هرچند در محتوا عمداً غیرفعال‌اند.
- I6 انجام نشد — اصولی: ابزار hash نسخه زیر گام v1-8 و تسک `080-release-readiness` است که هنوز blocked است (پیش‌نیاز: گام‌های v1-2 تا v1-7)؛ قرارداد AGENTS.md شروع کار blocked را ممنوع می‌کند. پس از بسته‌شدن گام‌های میانی انجام می‌شود.
- مجموع تست‌های سورس اکنون ۱۲۹ است. تغییرها فقط `read in code` هستند و کامپایل نشده‌اند (Gradle همچنان مسدود به `other_tcp`).
- اجرا‌شده (`ran`): `audit-project.py`، `validate-harness.py`، `check-docs.py` (۰ مشکل پس از اصلاح شمار تست به ۱۲۹)، `validate-content-contract.py`، `sync --check` — همه پاس.

## بروزرسانی ۲۰۲۶-۱۱-۰۵ — بازبینی کد و بهبودها پیش از اجرای مالک روی Android Studio (بدون اجرای Gradle)

- بازبینی کامل تغییرهای PR شماره ۲ (خواندن diff و ردیابی منطق) چند مورد واقعی پیدا کرد و همه اصلاح شدند:
  - **خطای کامپایل P0:** در `LessonScreens.kt` پارامتر `size: Dp` بدون import کلاس `Dp` بود — `import androidx.compose.ui.unit.Dp` اضافه شد.
  - **تست غلط AllKinds:** `onNodeWithText(target)` برای ۶ نوع از ۱۲ نوع درست نبود — برای Recognize/DotFamily/PositionalForm/Find هدف دو بار رندر می‌شود (TargetCard + کاشی انتخاب) و برای InitialSound/FinalSound هدف پشت hint پنهان است؛ حالا هر نوع با node درست خودش سنجیده می‌شود.
  - **Fixture غیرقابل‌برد:** هدف InitialSound/FinalSound واژه («بابا»/«آب») بود در حالی که انتخاب‌ها حرف‌اند و `check` هیچ‌وقت درست نمی‌شد؛ هدف‌ها «ب» شدند و واژه‌ها در `writtenFallback` ماندند (همان قرارداد محتوای واقعی).
  - **سوراخ validation:** `validationError` درس با صفر فعالیت را قبول می‌کرد و `startLesson` بعد با `coerceIn(0, -1)` کرش می‌کرد؛ حالا `lesson_tasks_empty` رد می‌شود و یک تست در `ContentRepositoryTest` دارد.
  - **کامنت حباب:** عدد «۱۶dp فاصله» با ریاضی فرمول نمی‌خواند (در ۳۲۰dp فاصله‌ها حدود ۸dp‌ا‌ند)؛ کامنت با محاسبهٔ درست بازنویسی شد.
- تست‌های تازه (همه فقط `read in code`، کامپایل و اجرا با مالک روی Android Studio):
  - `everyKindAnswersCorrectly` در `AllKindsUiTest`: هر ۱۲ نوع با actionهای واقعی پاسخ داده می‌شوند (انتخاب، توکن‌ها، جفت‌های Match) تا «پیدایش کردی!».
  - `JourneyUiTest` (۴ تست): ورود کاربر تازه با کد آزمایشی، تکمیل درس اول، خواندن قصهٔ اول، و درس → مرور → شروع دوباره (reset) — با `AvaViewModel` واقعی و `AvaApp` واقعی.
  - `WidthsUiTest` (۲ تست): رندر Home/درس/حباب در عرض‌های ۳۶۰dp (مرز compact) و ۴۱۲dp.
- مجموع تست‌های سورس اکنون ۱۳۷ است. I6 همچنان انجام نشد (همان دلیل بالا).
- اجرا‌شده (`ran`): `audit-project.py`، `validate-harness.py`، `check-docs.py` (۰ مشکل پس از اصلاح شمار تست به ۱۳۷)، `validate-content-contract.py`، `sync --check` — همه پاس.

## بروزرسانی ۲۰۲۶-۱۱-۰۵ — دور دوم بازبینی عمیق و اصلاح‌ها پیش از اجرای مالک روی Android Studio (بدون اجرای Gradle)

- دور دوم بازبینی عمیق (خواندن کد واقعی، نه خلاصه‌ها) روی شش حوزه — منطق session/ذخیره‌سازی در `AvaViewModel`، تست‌های تازه، مسیرهای صوت، قرارداد محتوا، دسترس‌پذیری/RTL، و تطابق مستندات با کد — یک مورد P0 و سه مورد P1 و ده مورد P2 پیدا کرد. موارد زیر اصلاح شدند:
  - **مسابقهٔ ورود P1-1:** در `verify()` ذخیرهٔ `signedIn=true` بعد از مکث ۶۰۰ میلی‌ثانیه‌ای پیام موفقیت بود؛ برگشت در آن پنجره job را کنسل می‌کرد و ورود بی‌صدا از دست می‌رفت. حالا ذخیره قبل از مکث انجام می‌شود و یک تست (`backDuringSuccessDelayDoesNotLoseLogin`) می‌سنجد که برگشت در آن پنجره ورود را از بین نمی‌برد. رفتار کنسل‌شدن درخواست هنگام برگشت (تست موجود) دست نخورده ماند.
  - **جعبه‌های OTP برعکس P1-2:** جعبه‌های ۶ رقم در چیدمان RTL اجباری اپ برعکس رندر می‌شدند (رقم اول سمت راست). حالا Row جعبه‌ها با `LocalLayoutDirection provides LayoutDirection.Ltr` پوشیده شده — همان قراردادی که فیلد شماره با `textDirection=Ltr` دارد. تست خودکار ندارد (ارقام از semantics پاک می‌شوند)؛ بازبینی بصری روی دستگاه.
  - **جای دکمه‌های دیالوگ P1-3:** در `AvaApp` دکمهٔ «فعلاً نه» در اسلات confirm (کنش اصلی) بود و «بله، ادامه بده» در اسلات dismiss؛ در RTL دکمهٔ اصلی سمت چپ «فعلاً نه» بود و کلیک اشتباه می‌توانست پیشرفت کودک را پاک کند. اسلات‌ها جابه‌جا شدند (confirm = «بله» پررنگ ۷۲dp، dismiss = «فعلاً نه» خط‌دار ۶۴dp) و یک تست موقعیت (`resetDialogPutsConfirmActionInPrimarySlot`) می‌سنجد که «بله» سمت چپ «فعلاً نه» است.
  - **قصهٔ بدون صفحه P2-6:** `startStory` با صفر صفحه کرش می‌کرد (`coerceIn(0, -1)`)، هم‌خانوادهٔ `lesson_tasks_empty`؛ نه `validationError` و نه اسکریپت قرارداد آن را نمی‌سنجیدند. حالا `story_pages_empty` رد می‌شود، اسکریپت `validate-content-contract.py` صفحه‌ها را non-empty می‌خواهد، و یک تست در `ContentRepositoryTest` دارد.
  - **Drift مستندات P2-9:** در `NATIVE_VERIFICATION.json` جدول `sourceSha256` بازسازی شد (۷ ورودی stale به‌روز و ۲۶ فایل تغییرکردهٔ PR شماره ۲ اضافه — اکنون ۷۸ ورودی و پوشش کامل ۳۴ فایل تغییرکردهٔ شاخه)، گیت «execute 104 tests» به ۱۴۰ اصلاح شد، `nextIncrement` از `build-android-apk.py` به اجرای گیت‌ها روی Android Studio مالک تغییر کرد (بدون APK)، و جملهٔ گمراه‌کنندهٔ «mock_hint removed» در `latestResult` با ارجاع به اصلاحیهٔ همان روز بازنویسی شد.
  - **WidthsUiTest ‏P2-10:** کوالیفایر مردهٔ سطح کلاس (`w390dp`) حذف شد؛ فقط `sdk=[35]` در سطح کلاس ماند و عرض‌ها روی متدها هستند.
- بررسی شد و نادرست/غیرقابل‌دسترس تشخیص داده شد (بدون تغییر): ناهم‌ترازی `reviewKeys` با `tasks` (P2-2) — `plannedReviewKeys` فقط کلید taskهای موجود را تولید می‌کند، پس `tasks` کوتاه‌تر از `reviewKeys` نمی‌شود.
- **P0 باز، نیازمند تصمیم مالک — مسیر پخش صوت انسانی وجود ندارد:** `AndroidNarrator.play()` فقط متن fallback را با TTS می‌خواند و فیلد `ref` را هیچ‌وقت استفاده نمی‌کند؛ در کل `android/app/src/main` صفر مورد `MediaPlayer`/`SoundPool`/`ExoPlayer`/`AudioTrack` هست و `PlayedLocal` هیچ تولیدکننده‌ای ندارد. یعنی وقتی ۷ پرامپت انسانی v1-5 تحویل داده شوند، هیچ کدی برای پخش آن‌ها نیست؛ ولیدیتور I7 فایل‌ها را روی دیسک اعتبارسنجی می‌کند ولی اپ نمی‌تواند آن‌ها را بخواند. ساخت پخش‌کننده کار ماشینی در `android/**` است ولی طراحی می‌خواهد (کجا فایل‌ها در اپ بسته‌بندی شوند، کدام API پخش، و چگونه تحویل به بسته‌بندی برسد) و با ۰ فایل صوتی فعلی قابل اثبات با صوت واقعی نیست — پیش از پیاده‌سازی، تصمیم مالک لازم است.
- موارد P2 دیگر که اصلاح نشدند و در گزارش بازبینی دوم ثبت‌اند: قفل/تایمر OTP فقط در state است و با مرگ پروسه پاک می‌شود (با mock بی‌ضرر؛ با SMS واقعی در v1-7)؛ مسیر staging/فعال‌سازی محتوا در production صدا زده نمی‌شود (مطابق Track B برای v1)؛ `offline` در production کد مرده است (فقط intent آزمایشی QA؛ تشخیص آفلاین واقعی با v1-7)؛ اعتبارسنجی زمان اجرا ضعیف‌تر از قرارداد نویسندگی است و اسکیمای JSON هیچ‌وقت اجرا نمی‌شود؛ قاعدهٔ «۳ تا ۶ فعالیت در هر درس» هیچ‌جا اجرا نمی‌شود (`blend_words_04` فقط ۲ فعالیت دارد — افزودن فعالیت سوم فقط پس از تأیید متخصص)؛ `feedback.correct` در inventory یتیم است (هیچ مصرف‌کننده‌ای ندارد؛ `celebrate()` با ToneGenerator کار می‌کند).
- مجموع تست‌های سورس اکنون ۱۴۰ است. I6 همچنان انجام نشد (همان دلیل بالا).
- اجرا‌شده (`ran`): `audit-project.py`، `validate-harness.py`، `check-docs.py` (۰ مشکل پس از اصلاح شمار تست به ۱۴۰)، `validate-content-contract.py`، `sync --check` — همه پاس.

## بروزرسانی ۲۰۲۶-۱۱-۰۵ — اولین اجرای واقعی گیت‌های Gradle روی ماشین مالک: ۱۳۳ از ۱۴۰ سبز، lint سبز؛ اصلاح ۶ تست از ۷ تست قرمز

- مالک گیت‌ها را روی ماشین خودش (ویندوز، پوشهٔ `C:\Users\VISION LAPTOP\Desktop\AVA`، SDK در `D:\SDK`) برای اولین بار واقعاً اجرا کرد — تا پیش از این `nativeTestsExecuted` در `NATIVE_VERIFICATION.json` صادقانه `false` بود و «۱۴۰ تست» فقط شمارش ایستا بود. نتیجه: `testDebugUnitTest` از ۱۴۰ تست، ۱۳۳ تا پاس و **۷ تا failed**؛ `lintDebug` ‏**BUILD SUCCESSFUL**.
- کارهای سطح ماشین (بدون تغییر سورس) که مالک برای رساندن اجرا انجام داد و برای هر اجرای بعدی لازم است: نسخهٔ Build Tools ‏۳۵٫۰٫۰ در SDK نبود و دانلودش از آن شبکه بلاک است (404؛ میرور Aliyun با `shomara-mirror.init.gradle.kts`) — کپی محلی از ۳۶٫۰٫۰ با متادیتای ۳۵٫۰٫۰ ساخته شد (`D:\SDK\build-tools\35.0.0`)؛ باگ مسیر Robolectric در ویندوز (فاصله در نام کاربر → مسیر انکودشدهٔ `VISION%20LAPTOP` در `.m2`، اول ۵۵ خطای `UnsatisfiedLinkError` در RenderNode) — با `D:\robolectric-deps` و `JAVA_TOOL_OPTIONS=-Drobolectric.dependency.dir=D:\robolectric-deps` در هر اجرا حل شد.
- ۷ خطا، همه باگ تست (نه باگ اپ) در تحلیل اول:
  - **سه مورد «Cannot call setContent twice per test!»** — ‏`WidthsUiTest` (هر دو تست) و `AllKindsUiTest.everyKindRendersItsTask` در هر تست چند بار `setContent` صدا می‌زدند؛ Compose فقط یک بار در هر تست اجازه می‌دهد. اصلاح: یک `setContent` در هر تست و جابه‌جایی بین صفحه‌ها/تسک‌ها با تغییر state (همان الگوی `NativeUiTest`).
  - **`AllKindsUiTest.everyKindAnswersCorrectly`** — ‏`performScrollTo` روی «بررسی کن» با خطای «no parent layout with a Scroll SemanticsAction»؛ دکمهٔ بررسی در فوتر ثابت درس است، بیرون از ستون اسکرول‌شونده. اصلاح: کلیک مستقیم بدون `performScrollTo` (در هر ۴ شاخه). مشکل `setContent` دوبار هم در همین تست بود و هم‌زمان اصلاح شد.
  - **`NativeUiTest.completeProgressOffersStoriesAndRealBadgeCount`** — متن «۶ از ۶ یادگاری به دست آمده» پیدا نشد؛ فقط **۴** یادگاری وجود دارد (اولین درس، همهٔ درس‌ها، قصه، مرور) و این یادگیرنده هر ۴ را دارد. اصلاح: «۴ از ۴ یادگاری به دست آمده».
  - **`NativeUiTest.wordBuilderUsesLargeTapTargetsAndSupportsCorrection`** — تست درس سوم (`edge_sounds_03`) را باز می‌کرد که اولین تسکش `initial_sound` است، نه word-builder؛ «آ» هیچ‌وقت روی صفحه نبود. اصلاح: درسی که اولین تسکش `build_word` است (`words_03`، هدف «آب»، توکن‌های [ب، آ]).
  - **`JourneyUiTest.newUserLogsInWithMockCode`** — ‏«The component is not displayed!»؛ از روی سورس نمی‌شود خط دقیق را تعیین کرد (مسیر ورود، فیلدها و نرمال‌سازی شماره از روی کد سالم‌اند). **اصلاح نشد — منتظر متن کامل `<failure>` از XML مالک است** (`TEST-com.ava.reading.JourneyUiTest.xml`) تا خط دقیق مشخص شود.
- مجموع تست‌های سورس همچنان ۱۴۰ است (بدون تست تازه). همهٔ تغییرهای این دور فقط `read in code` هستند؛ اجرای دوباره با مالک است.
- اجرا‌شده (`ran`): `audit-project.py`، `validate-harness.py`، `check-docs.py` (۰ مشکل)، `validate-content-contract.py`، `sync --check`، `validate-audio-inventory.py` — همه پاس.

## بروزرسانی ۲۰۲۶-۱۱-۰۶ — مسیر پخش صوت انسانی در اپ کامل شد؛ گیت ۱۴۳/۰

- P0 باز دورهای بازبینی بسته شد: `AndroidNarrator.play()` دیگر audioRef را دور نمی‌ریزد. اگر audioRef به یک asset تحویل‌شده اشاره کند، فایل باندل‌شده از `res/raw` با MediaPlayer پخش می‌شود و `PlayedLocal` برمی‌گردد؛ در غیر این صورت همان مسیر قبلی (TTS نصب‌شده → `PlayedFallback`، نبودِ صدا → `Missing` + پیام راهنما). هیچ دانلود یا دسترسی شبکه‌ای اضافه نشده.
- زنجیرهٔ CMS تا کودک اکنون کامل است: ادمین در CMS صوت را ست/تأیید می‌کند → delivery artifact → `design/audio/delivery/<id>.wav|.mp3` (گیت I7: hash/کدک/مدت) → `sync-android-resources.py` (تطبیق hash و باندل در res/raw + تولید `content/Audio.kt` با مپ `BundledAudio.ids`) → پخش محلی در اپ. با delivery خالی، مپ خالی تولید می‌شود و همه‌چیز مثل قبل fail-closed می‌ماند.
- تست‌های تازه (۳): PlayedLocal برای ref موجود (ShadowMediaPlayer با state machine واقعی)، fallback برای ref غایب، fallback وقتی باز شدن فایل شکست می‌خورد. `AndroidNarratorTest` اکنون ۵ تست دارد؛ مجموع سورس ۱۴۳.
- **یافتهٔ محیطی:** از ظهر ۲۰۲۶-۱۱-۰۶ روی ماشین مالک، اتصال IPC دایمن‌های Gradle/Kotlin با «Cannot assign requested address» شکست می‌خورد (loopback خام سالم است؛ علت دقیق نامشخص). دستور کارکرد گیت: `_JAVA_OPTIONS=-Djava.net.preferIPv4Stack=true` + `JAVA_TOOL_OPTIONS=-Drobolectric.dependency.dir=D:\robolectric-deps` + `-Pkotlin.compiler.execution.strategy=in-process`.
- فاز بعدی (تصمیم مالک): بوت واقعی CMS طبق `061-db-s3-integration` نیازمند Docker Desktop است که روی ماشین نصب نیست؛ طبق شرط توقف playbook بدون Docker implementation حدسی انجام نشد و تسک باز ماند.

## بروزرسانی ۲۰۲۶-۱۱-۰۷ — تکمیل رسمی `061-native-toolchain`: اصلاح محیطی پایان‌خط و گیت تازهٔ ۱۴۳/۰

- ریشهٔ شکست دو گیت بایتی روی این ماشین پیدا و اصلاح شد: `core.autocrlf=true` سراسری (در `.gitconfig` کاربر) worktree ویندوز را CRLF می‌کند؛ `sync-android-resources.py --check` روی `Audio.kt` تولیدی و هش پین‌شدهٔ `ava-duolingo-learning/SKILL.md` در `audit-project.py` بایت‌به‌بایت می‌شکستند، در حالی که blobهای کامیت‌شده LF و درست بودند و `git status` پاک می‌ماند (برای git نامرئی). اصلاح محلی: `git config --local core.autocrlf input` و بازسازی اجباری فقط همان دو فایل از HEAD — نکتهٔ فنی: `git restore` ساده بازنویسی نمی‌کند چون فایل CRLF پس از فیلتر clean «تمیز» محسوب می‌شود؛ دو فایل حذف و با checkout از HEAD بازسازی شدند (بایت‌برابر blob). بدون `.gitattributes` (سیاست کل مخزن عمداً به task جدا موکول شد). فایل‌های untracked کاربر از جمله `.zcode/` دست‌نخورده ماندند.
- رانر هارنس (`python scripts/harness.py run-gates 061-native-toolchain`) روی ویندوز با `FileNotFoundError: [WinError 2]` روی `./gradlew` شکست خورد و exact همین ثبت شد؛ رانر «passed» اعلام نشد و معادل ویندوزی `gradlew.bat` با همان آرگومان‌ها اجرا شد.
- گیت کامل تازه با `--rerun-tasks` (هر ۳۸ تسک واقعاً بازاجرا شدند، ۱۳ فایل XML با تاریخ ۲۰۲۶-۱۱-۰۷ ۲۰:۳۷): **۱۴۳ تست، ۰ شکست، ۰ خطا** و `lintDebug` **BUILD SUCCESSFUL** (۳ دقیقه و ۱۹ ثانیه؛ Gradle 8.11.1، Launcher JVM 17.0.20.1 Adoptium، SDK ‏D:/SDK با build-tools 35.0.0 و platform android-35). نکتهٔ صداقت شواهد: اجرای اولِ همین روز بدون `--rerun-tasks` به‌عنوان شواهد تازه پذیرفته نشد چون `testDebugUnitTest` به‌خاطر ورودی‌های بدون تغییر UP-TO-DATE ماند و XMLها مال اجرای ۲۰۲۶-۱۱-۰۶ بودند؛ دور انداخته شد و اجرای تازهٔ کامل جایگزین شد.
- اجرا‌شده (`ran`): `validate-harness.py`، `sync-android-resources.py --check` (۱۶ تصویر، ۲۹۵ رشته، ۰ صوت باندل‌شده)، `check-docs.py` (۰ مشکل)، `validate-content-contract.py`، `validate-audio-inventory.py`، `validate-cms-contract.py`، `validate-payload-prototype.py`، `test-content-bundle.py`، `test-activity-kinds.py` (۷ از ۷) و `audit-project.py` کامل (۳ هش skill، ۱۰ مرجع طراحی) — همه پاس.
- وضعیت هارنس: `061-native-toolchain` → **completed**؛ وابستهٔ تنها-متکی‌اش `080-account-privacy-operations` → **ready**؛ `080-device-accessibility-qa` طبق قاعدهٔ اعتبارسنجی هارنس (human_gate با automationAllowed=false نمی‌تواند ready شود) در وضعیت `human_gate` می‌ماند و اجرای آن با مالک است. وابستگی هیچ تسکی تغییر نکرد.
- آزمون دستگاه تغییری نکرد: همان ران دودی ۲۰۲۶-۱۱-۰۶ روی شبیه‌ساز است و جای QA نظارت‌شدهٔ دستگاه واقعی/کودک را نمی‌گیرد (`080-device-accessibility-qa`).
- قدم بعدی (تصمیم مالک): شروع فاز بازطراحی UI/UX که جداگانه برنامه‌ریزی می‌شود (ابتدا بنیاد دیزاین‌سیستم، سپس صفحه‌به‌صفحه) یا شروع `080-account-privacy-operations`؛ `061-db-s3-integration` طبق ADR-0004 معوق است (Docker و pnpm روی این ماشین نصب نیستند) و ضبط صوت انسانی human gate است.

## بروزرسانی ۲۰۲۶-۱۱-۱۱ — R01: بنیان دیزاین‌سیستم — گیت ۱۵۴/۰

- برش R01 از نقشهٔ `docs/design/AVA_UX_DISCOVERY.md` روی شاخهٔ `062-r01-design-system` (از `b70b7f9`) اجرا شد. **هیچ صفحه‌ای تغییر ظاهر نداد** (`git diff` روی `ui/screens/` و `content/` خالی است)؛ کامپوننت‌های موجود `Components.kt` دست‌نخورده ماندند و مهاجرت صفحه‌به‌صفحه به R02+ موکول شد.
- تازه: `ui/theme/AvaTokens.kt` — مقیاس‌های غیررنگی دیزاین‌سیستم (فاصلهٔ ۴dp-پایه با استثنای مستند `page=20`، شکل ۵سطحی جایگزین ۱۰ شعاع پراکنده، ارتفاع ۳پله + flat، حرکت با `motionMs()` احترام‌گذار به reduced-motion) + نقش‌های معنایی رنگ مشتق از پالت تولیدی موجود (focus/scrim/success/progress) — بدون هیچ رنگ خام تازه؛ `DesignTokens.kt` تولیدی است و ویرایش نشد.
- تازه: `ui/components/AvaUI.kt` — ۹ کامپوننت پایه (`AvaButton` سه سبک × enabled/disabled/loading با ۷۲dp CTA و ۶۴dp ثانویه، `AvaIconButton` با contentDescription الزامی، `AvaCard` چهار حالته، `AvaHeader`، `AvaProgress` ۸dp یکتا، `AvaFeedback` سه tone با liveRegion، `AvaAnswerOption` رادیویی، `AvaCharacterMessage`، `AvaStateMessage`) + گالری رندرشدنی `AvaComponentGallery`.
- تازه: `AvaComponentsTest` (۱۱ تست) — اندازه‌ها/semantics/کلیک/حالت‌ها/RTL/فونت ۱٫۵ + اسنپ‌شات گالری در `build/reports/native-ui/ava-components-gallery.png`.
- محدودیت صادقانه: `@Preview` و وابستگی `ui-tooling-preview` حذف شدند — دانلود artifact روی این شبکه بلاک است (خطای TLS آینه ثبت شد) و نسخهٔ کش‌شده با BOM ناسازگار؛ گالری با تست اسنپ‌شات واقعی جایگزین شد. وزن واقعی فونت هم وارد نشد (تصمیم باز F5).
- اجرا‌شده (`ran`): گیت کامل `gradlew.bat testDebugUnitTest lintDebug -Pkotlin.compiler.execution.strategy=in-process --no-daemon` با فلگ‌های ماشین → **۱۵۴ تست، ۰ شکست، ۰ خطا (۱۴ فایل XML)** + lint ‏BUILD SUCCESSFUL؛ `audit-project.py` کامل پاس؛ کنتراست همهٔ جفت‌های واقعی محاسبه و در `docs/design/AVA_DESIGN_SYSTEM.md` ثبت شد (کمینهٔ متنی ۵٫۰۹:۱، فوکوس ۴٫۹۸:1، disabled ‏۴٫۷۷ معاف).
- قدم بعد: برش R02 (Home و مسیر) پس از تأیید مالک؛ تصمیم‌های باز در بخش ۱۵ سند Discovery هنوز پذیرفته نشده‌اند.


## بروزرسانی ۲۰۲۶-۱۱-۱۹ — خلوت‌سازی کد تولیدی

- تابع `AvaComponentGallery` و helper خصوصی `GalleryScaffold` فقط از `AvaComponentsTest` فراخوانی می‌شدند و هیچ مصرف‌کننده‌ای در مسیر اجرای اپ نداشتند. این بخش به فایل تستی `android/app/src/test/java/com/ava/reading/ui/components/AvaComponentGallery.kt` منتقل شد؛ کامپوننت‌های واقعی `AvaUI.kt` و رفتار آن‌ها تغییر نکرد.
- importهای Compose و theme که فقط برای گالری لازم بودند از فایل production حذف شدند. تست گالری از همان package مشترک test به helper دسترسی دارد.
- اعتبارسنجی: جست‌وجوی ارجاعات `AvaComponentGallery` در مخزن و بازبینی imports/package؛ **Gradle، testDebugUnitTest و lintDebug در این تغییر اجرا نشدند**. نتیجهٔ ۱۵۴ تست/صفر شکست در ۱۱ نوامبر، آخرین شاهد اجرای Native پیش از این جابه‌جایی است و اجرای همین commit محسوب نمی‌شود.


## بروزرسانی ۲۰۲۶-۱۱-۱۹ — انتقال اسناد وب تاریخی به آرشیو

- سه سند `README_FA.md`، `DESIGN_BRIEF.md` و `PROMPT_01.md` از ریشه به `docs/history/web-prototype/` منتقل شدند؛ محتوا حفظ شد و یک README آرشیو اضافه شد.
- لینک‌های داخل سه سند به راهنمای جاری اصلاح شدند و prompt قدیمی اکنون مسیر جدید `DESIGN_BRIEF.md` را می‌خواند. منابع مشترک `design/`، `public/` و `reference/` جابه‌جا نشدند.
- `docs/README.md` از آرشیو تازه خبر می‌دهد. اشاره‌های داخل WORKLOG و READINESS_REVIEW که گزارش تاریخی وضعیت قبل از انتقال‌اند عمداً دست نخورده ماندند.
- این تغییر فقط جابه‌جایی مستندات و لینک‌هاست؛ build وب، Gradle و تست‌های Native اجرا نشدند.


## بروزرسانی ۲۰۲۶-۱۱-۱۹ — ممیزی مصرف artwork و اصلاح manifest

- هر ۱۶ شناسهٔ asset از manifest در مسیر Native، محتوای جاری یا پروتوتایپ تاریخی ارجاع دارد؛ هیچ تصویر فاقد مصرف‌کنندهٔ اثبات‌شده حذف نشد.
- metadata دو مورد کهنه اصلاح شد: `char.ava.head_happy` در آواتار پروفایل، بازخورد درس و سؤال قصه استفاده می‌شود؛ `decor.magic_book` تصویر داستان `friends_book` در content v3 است، نه asset بلااستفاده.
- همهٔ کپی‌های آینه‌ای public/Android عمداً حفظ شدند؛ generator آن‌ها را از manifest تولید می‌کند.
- این تغییر فقط metadata manifest است؛ `sync-android-resources.py --check` و audit اجرا نشدند.


## بروزرسانی ۲۰۲۶-۱۱-۱۹ — ممیزی منابع متنی

- فایل `design/strings.fa.json` شامل ۲۹۵ کلید/رشته است. جست‌وجوی کد نشان داد بخشی از مصرف‌ها مستقیم و بخشی پویا از مسیر `txt(key)`، شرط‌ها، `when` و کد تاریخی React انجام می‌شوند.
- به‌دلیل وجود lookupهای پویا، نبودن یک کلید در جست‌وجوی literal دلیل کافی برای حذف نیست؛ هیچ رشته یا فایل resource حذف نشد.
- build یا test برای این ممیزی اجرا نشد؛ این فقط بررسی ارجاعات متنی در کد مخزن بود.


## بروزرسانی ۲۰۲۶-۱۱-۱۹ — تثبیت پایان‌خط‌ها و منابع باینری

- `.gitattributes` اضافه شد تا فایل‌های متنی در checkout با LF باشند و تصویر، فونت، صوت/ویدئو، آرشیو، سند و binary به‌اشتباه text-normalize نشوند.
- این تغییر فقط فایل attributes را اضافه کرد؛ blob سه مهارت pinned و `Catalog.kt` با parent commit مقایسه و بدون تغییر تأیید شدند. mass-renormalize انجام نشد.
- checkout واقعی ویندوز/لینوکس، audit، Sync منابع، build وب و Gradle در این محیط اجرا نشدند؛ بنابراین اثر روی worktree ماشین مالک هنوز باید محلی تأیید شود.
- انتقال `src/` و تنظیمات Vite به آرشیو فعلاً انجام نشد: `npm run check` هنوز build وب را اجرا می‌کند و پروژهٔ وب به `design/` و `public/` مشترک وابسته است. این جداسازی باید به‌صورت پروژهٔ مستقل با حفظ build انجام شود، نه جابه‌جایی سادهٔ پوشه‌ها.


## بروزرسانی ۲۰۲۶-۱۱-۱۹ — یکپارچه‌سازی قواعد عامل‌ها

- قواعد محصول و مهندسی در `AGENTS.md` به‌عنوان منبع canonical روشن و کامل‌تر شدند؛ محدودیت‌های مخاطب کودک، ورود mock، شخصیت‌ها، touch target، معماری Compose/CMS، سیاست شاخه و شواهد اجرا یک‌جا آمده‌اند.
- `CLAUDE.md` به entrypoint کوتاه Claude تبدیل شد و دیگر فهرست موازی قواعد محصول را نگه نمی‌دارد. `ZCODE.md` و prompt عملیاتی کامل هارنس دست‌نخورده ماندند.
- این برش فقط مستندات است؛ هیچ test/build اجرا نشد.


## بروزرسانی ۲۰۲۶-۱۱-۱۹ — بازسازی گیت بررسی اسناد

- `scripts/check-docs.py` با snapshot فعلی هماهنگ شد: شمار تست‌های Kotlin و تعداد string resourceهای Android را از منبع واقعی می‌خواند و با دو عدد ثبت‌شده در `PROJECT_STATE.md` مقایسه می‌کند. ارقام فارسی، عربی و انگلیسی پذیرفته می‌شوند؛ مقدار مفقود/تکراری، XML خراب و نام تکراری resource خطا هستند.
- شش آزمون واحد در `scripts/test-docs-check.py` اضافه شد و هر دو اسکریپت به `scripts/audit-project.py` افزوده شدند؛ بنابراین مسیر `npm run check` هم این گیت را اجرا خواهد کرد.
- `PROJECT_STATE.md` شمار resourceهای تولیدی (۲۹۵) را کنار تعداد تست‌های Native (۱۵۴) ثبت می‌کند. `docs/PROJECT_MAP_FA.md` نیز وظیفهٔ validator و آزمونش را نشان می‌دهد.
- **اجراشده در محیط موقت:** `python -m py_compile` روی دو اسکریپت و `python scripts/test-docs-check.py` — شش آزمون پاس شدند. فایل‌های آزمایش در پوشهٔ موقت از پیاده‌سازی بازسازی‌شده بر اساس سورس فعلی ساخته شدند؛ کشف فایل در Git فایل‌های untracked غیرignored را هم می‌بیند؛ fallback آرشیو با os.walk و prune پوشه‌های cache/build انجام می‌شود تا node_modules پیمایش نشود.
- **اجرا نشد:** اجرای کامل `check-docs.py` روی checkout مخزن، `audit-project.py`، Sync منابع، build وب، Gradle و lint؛ چون در این نشست worktree کامل مخزن در دسترس نیست. پاس شدن شش آزمون helper، معادل پاس شدن گیت کامل اسناد/مخزن نیست.


## بروزرسانی ۲۰۲۶-۱۱-۱۹ — حذف placeholder محیطی بلااستفاده

- فایل ریشهٔ `.env.example` فقط دو کامنت داشت و هیچ متغیر یا مقداری تعریف نمی‌کرد؛ جست‌وجوی مصرف نشان داد پروتوتایپ React و Native آن را نمی‌خوانند. حذف شد.
- نمونهٔ واقعی CMS در `cms/payload/.env.example` و فرمان کپی آن در راهنمای CMS حفظ شد؛ `scripts/package-source.py` همچنان نمونه‌های محیطی واقعی را در بستهٔ سورس نگه می‌دارد.
- هیچ secret یا مقدار پیکربندی حذف نشد؛ این تغییر فقط حذف یک placeholder خالی از ریشه بود.

## بروزرسانی ۲۰۲۶-۱۱-۱۹ — دقیق‌سازی مرز پوشه‌های مستثنا در docs checker

- تابع `is_skipped()` اکنون فقط مسیرهای دقیق و زیرشاخه‌های واقعی را مستثنا می‌کند؛ نام‌های مشابه مانند docs/history-notes/ یا docs/previewing/ دیگر اشتباهاً skip نمی‌شوند.
- یک آزمون واحد برای مرز پوشه‌ها افزوده شد؛ مجموع آزمون‌های `scripts/test-docs-check.py` اکنون **۷** است.
- **اجراشده در محیط موقت:** سورس دقیق checker و آزمون از GitHub در `/tmp/ava-cleanup-tests` بازسازی شد؛ `python -m py_compile` و `python test-docs-check.py -v` اجرا شدند: **۷ آزمون، ۰ شکست**.
- اجرای کامل `check-docs.py` و `audit-project.py` روی clone مخزن، Sync منابع، build وب و Gradle هنوز انجام نشده‌اند.


## بروزرسانی ۲۰۲۶-۱۱-۱۹ — انتقال اسکرین‌شات‌های تاریخی از public به آرشیو

- سه PNG مربوط به اسکرین‌شات مرورگر پروتوتایپ AI Studio از `public/assets/aistudio/` به `docs/history/web-prototype/references/` منتقل شدند؛ محتوا/Blob SHA هر سه فایل بدون تغییر حفظ شد.
- حجم خارج‌شده از `public/`: **۲٬۵۳۴٬۷۲۴ بایت**. این تصاویر هیچ مصرف‌کننده‌ای در کد وب/Native نداشتند و فقط در manifest ممیزی ثبت شده بودند؛ اکنون از خروجی قابل‌انتشار Vite جدا هستند.
- مسیرهای `design/screen-references.audit.json` به‌روز شد، `scripts/audit-project.py` پوشهٔ آرشیو را هم برای کنترل ابعاد و hash بررسی می‌کند و README آرشیو نقش این سه مرجع را توضیح می‌دهد.
- اجرا/اعتبارسنجی: مقایسهٔ Blob SHA مبدأ و مقصد در Git Data API برابر بود. **اجرا نشد:** build وب، `audit-project.py`، Sync منابع، Gradle و lint؛ این تغییر هنوز end-to-end روی checkout واقعی اجرا نشده است.



## بروزرسانی ۲۰۲۶-۱۲-۰۱ — شمارش واقعی تست‌های Native در CI

- اجرای دوم workflow، [run 46613342984](https://github.com/MehdiGhouryani/AVA/actions/runs/46613342984)، روی commit `6239caaa03c549e6f3156f745bdf2319a0635888` با نتیجهٔ کلی **success** پایان یافت.
- JUnit XML گزارش داد: **۱۵۴ تست، ۰ failure، ۰ error و ۰ skipped**. این عدد اکنون شمار اجراشده است، نه شمار ایستای annotationهای سورس.
- `testDebugUnitTest` و `lintDebug` هر دو موفق شدند؛ audit، docs checker، Sync منابع، build وب و CMS typecheck/test/build نیز موفق شدند.
- خلاصه‌ساز JUnit در workflow از این پس همین شمار را در صفحهٔ اجرای GitHub Actions نمایش می‌دهد. APK/AAB ساخته نشد.


## وضعیت نهایی فاز ۱ — ۲۰۲۶-۱۲-۰۱

- آخرین اجرای CI سبز: [run 46616694536](https://github.com/MehdiGhouryani/AVA/actions/runs/46616694536)، commit `668e76762f4c6c8f607228d10c105d13444b32a4`.
- Android: **۱۵۴ تست واقعی، ۰ شکست، ۰ خطا، ۰ skip**؛ `testDebugUnitTest` و `lintDebug` موفق.
- CMS پس از به‌روزرسانی هماهنگ Next 16.4.6، React/ReactDOM 19.3.1، dotenv 18.0.10، sharp 0.35.5 و @types/node 26.6.11: frozen install، typecheck، test و build موفق.
- Prototype وب پس از Vite 8 و `@vitejs/plugin-react` 6 build موفق.
- به‌روزرسانی‌های کم‌ریسک dependencyها با CI سبز وارد `main` شدند؛ ارتقاهای عمدهٔ TypeScript 7 و Android/Kotlin toolchain به‌علت خطاهای سازگاری باز و merge‌نشده‌اند.
- درخت نهایی مخزن: **۵۳۸ entry**، شامل ۴۴۰ blob و ۹۸ tree؛ ۱۷ گروه blob تکراری همچنان mirrorهای عمدی منابع‌اند.
- هیچ تغییر UI، artwork، محتوای canonical یا رفتار محصول انجام نشد؛ Living Garden حفظ شد.


## تکمیل ادامهٔ فاز ۱ — ۲۰۲۶-۱۲-۰۱

- آخرین کد اصلی: `bb952ffba1efd61cad604fbd1e830450d25fb65e`.
- آخرین CI روی `main`: [46623685587](https://github.com/MehdiGhouryani/AVA/actions/runs/46623685587) — **success** در هر چهار job.
- Native: **۱۵۴ تست، ۰ شکست، ۰ خطا و ۰ skip**؛ `testDebugUnitTest` و `lintDebug` با AGP 9.3.1 و Gradle 9.7.0 موفق؛ Kotlin داخلی AGP و Compose plugin 2.4.21.
- Android compileSdk/targetSdk همچنان 35 و minSdk 26 باقی ماند؛ Build Tools CI به 36.0.0 تغییر کرد.
- Root web prototype: TypeScript 7.0.2 و Vite 8 + React plugin 6؛ build موفق.
- CMS: TypeScript 7.0.2 (با حذف `baseUrl` منسوخ و حفظ aliasهای paths)، Next 16.4.6، React/ReactDOM 19.3.1، GraphQL 16.15.0، Vitest 5.1.2، cross-env 10.1.0، dotenv 18.0.10، sharp 0.35.5؛ frozen install/typecheck/tests/build موفق.
- Android dependency updates: DataStore 1.3.0، coroutines Android/test 1.11.0، Robolectric 4.18.1؛ تست‌ها و lint موفق.
- Dependabot config اصلاح شد تا labelهای تعریف‌نشدهٔ `dependencies` و `ci` را درخواست نکند؛ گروه‌بندی toolchain و سقف PRها حفظ شد.
- فقط PR #3 مربوط به UI/Entry/Auth باز مانده؛ در این فاز merge نشد. PRهای ناسازگار TypeScript/Android قدیمی بسته شدند؛ Compose BOM جدید که به compileSdk 37.1 نیاز داشت نیز تا تصمیم مستقل پلتفرم بسته ماند.
- هویت Living Garden، UI، artwork، محتوای canonical و رفتار محصول دست‌نخورده ماند. APK/AAB، integration واقعی DB/S3، QA دستگاه و human review اجرا نشدند.


## شروع Foundation فاز ۰۶۲ روی شاخهٔ تازه — ۲۰۲۶-۱۲-۰۱

- Task ID: `062-uiux-foundation` · وضعیت: `in_progress`.
- Baseline: `main` @ `a9e10b2eecbd6cea4d3f506d1917dc0dcb7e584c`.
- Working branch: `phase-062-foundation-rebase`.
- برش R01 فقط به‌صورت انتخابی از شاخهٔ قدیمی برداشته شد: اتصال wrapperهای موجود به AvaUI، افزودن AvaMenuRow، پوشش حالت‌های منو در گالری/تست و ثبت/اعتبارسنجی VectorDrawable تزئینی Onboarding.
- تغییر مسیر، ViewModel، reducer، محتوای آموزشی، شناسه‌ها، مجوزها، وابستگی‌ها یا منطق احراز هویت جزو این برش نیست.
- وضعیت تکمیل اعلام نمی‌شود تا Sync، audit، تست‌های Native و lint روی همین شاخه/commit اجرا و نتیجه ثبت شوند.
- اجرا نشده در زمان ثبت این یادداشت: `harness.py validate/status/next`، `sync-android-resources.py --check`، `audit-project.py` و Gradle gates. نتیجهٔ CI شاخه پس از بازشدن PR جداگانه ثبت خواهد شد.


## اصلاح snapshot تعداد تست‌ها در PR Foundation — ۲۰۲۶-۱۲-۰۱

- یک تست regression برای اتصال wrapperهای قدیمی به Foundation اضافه شد؛ بنابراین تعداد annotationهای Native در سورس از ۱۵۴ به ۱۵۵ رسید.
- عدد ۱۵۴ در سند وضعیت به ۱۵۵ به‌روزرسانی شد؛ نتیجهٔ اجرای CI قبلی main همچنان با عدد ۱۵۴ و تاریخ خودش باقی ماند.
- نتیجهٔ تست ۱۵۵تایی فقط پس از تکمیل CI شاخهٔ PR #31 قابل اعلام است.


## تکمیل Foundation UI فاز ۰۶۲ — ۲۰۲۶-۱۲-۰۱

- Task `062-uiux-foundation` پس از CI واقعی PR #31 تکمیل شد.
- CI run `46644124125` روی commit `69024b1102e2fca80281428433f187e94b4bcbb0`: هر چهار job موفق.
- Native: **۱۵۵ تست، ۰ شکست، ۰ خطا، ۰ skip**؛ `lintDebug` و resource sync موفق.
- Audit کامل repository/Harness، build وب و Payload CMS typecheck/tests/build نیز موفق شدند.
- `PROJECT_STATE.md` و `docs/NATIVE_VERIFICATION.json` شمار تست و نتیجهٔ واقعی را ثبت کردند.
- task بعدی `062-entry-auth-ui` با dependency تکمیل‌شده اکنون `ready` است؛ تنها layout و responsive behavior را تغییر می‌دهد و منطق mock-auth/OTP ثابت می‌ماند.
- هیچ APK/AAB یا QA دستگاه واقعی انجام نشد.


## آغاز بازطراحی واکنش‌گرای Entry/Auth — ۲۰۲۶-۱۲-۰۱

- Task `062-entry-auth-ui` پس از تکمیل Foundation روی `main` آغاز شد.
- Onboarding اکنون برای viewport کوتاه و فونت بزرگ scroll می‌شود؛ Phone در مرکز با حداکثر عرض 520dp و فرم SoftCard قرار می‌گیرد؛ پنل OTP در ارتفاع و فونت بزرگ متناسب‌تر است.
- Journey regression مسیر Onboarding → Phone → OTP را در 390×640dp و fontScale=1.3 پوشش می‌دهد.
- منطق mock-auth، validation، consent action، OTP و navigation تغییر نکرده است.
- شمار تست‌های Native در سورس 156 است؛ نتیجهٔ اجرا در CI همین commit بررسی می‌شود.


## تکمیل responsive Entry/Auth — ۲۰۲۶-۱۲-۰۱

- Task `062-entry-auth-ui` روی main تکمیل شد.
- CI run `46654375451` روی commit `f796658618d1e363443d0b89a3c8d8544a5f083e`: هر چهار job موفق.
- Native: **۱۵۶ تست، ۰ شکست، ۰ خطا، ۰ skip**؛ `lintDebug` و resource sync موفق.
- Journey تازه مسیر Onboarding → Phone → OTP را در 390×640dp با fontScale=1.3 اجرا می‌کند.
- audit/Harness (۱۶ task در ۵ phase، صفر مشکل docs)، build وب و CMS نیز موفق شدند.
- خطای lint یک BoxWithConstraints اضافی بود؛ با Box هم‌تراز TopCenter جایگزین شد و اجرای بعدی lint سبز شد.
- Route/state، منطق mock-auth، validation، OTP و محتوای آموزشی تغییر نکردند. QA دستگاه/TalkBack، human review آموزشی و حقوق صوت همچنان بازند.
- task بعدیِ آماده در فاز integration: `061-db-s3-integration`.


## آغاز integration واقعی Payload/PostgreSQL/MinIO — ۲۰۲۶-۱۲-۰۱

- Task `061-db-s3-integration` پس از تکمیل Entry/Auth به‌عنوان task بعدی P0 شروع شد.
- دامنهٔ این task فقط CMS و evidence/هارنس است؛ اپ Android و قرارداد محتوای کودک تغییر نمی‌کنند.
- گیت‌ها باید با Compose واقعی، PostgreSQL و MinIO خصوصی، احراز هویت bootstrap و persistence پس از restart اثبات شوند.


## تکمیل برنامه اجرایی و اولین برش مسیر یادگیری — ۲۰۲۶-۱۲-۱۲

- برنامه اجرایی `docs/IMPLEMENTATION_EXECUTION_PLAN_FA.md` ثبت شد؛ ۹ task مستقل برای فاز ۰۶۲ و human gate مشاهده کودک تعریف شدند.
- `061-db-s3-integration` طبق ADR-0004 به بعد از v1 موکول شد؛ `061-educator-review` همچنان human gate است.
- `062-home-learning-path` در commit `e2e78efe844d98363e3ab4a21cb733d394ba4365` تکمیل شد: مسیر Home بر اساس hierarchy واقعی Unit/lesson گروه‌بندی شد؛ واحد جاری باز، واحدهای کامل جمع‌شده و قابل بازکردن، و واحدهای آینده خلاصه/قفل هستند.
- Seed واقعی فعلی ۳ واحد و ۶ درس است؛ برنامهٔ ۱۰ واحد/۴۴ درس هنوز محتوای canonical ندارد و در UI جعل نشده است.
- CI run `48978118187`: هر ۴ job موفق؛ ۱۵۸ Native tests، صفر failure/error/skip؛ lint، resource sync، repository audit/Harness، web build و CMS typecheck/tests/build موفق.
- `062-lesson-details` اکنون نخستین task آمادهٔ بعدی است.
- QA دستگاه واقعی، TalkBack، educator review، حقوق صوت و مشاهده کودک همچنان human gates هستند.


## تکمیل LessonDetails — ۲۰۲۶-۱۲-۱۲

- `062-lesson-details` در commit `e970a8758da26721caed810c3b75a23f37a495c4` تکمیل شد.
- preview هدف taskها حذف شد؛ عنوان، هدف درس، شمار و نوع فعالیت، وضعیت resume/replay و CTA اصلی حفظ شدند.
- compact breakpoint برای width<360dp، height<640dp یا fontScale>1.15 اعمال شد.
- تست Native در ۳۲۰×۵۶۰dp و fontScale=1.3 عدم نمایش target پیش از شروع را تأیید می‌کند.
- CI run `48979217568`: هر ۴ job موفق؛ ۱۵۸ Native tests، صفر failure/error/skip؛ lint، sync، audit/Harness، web و CMS موفق.
- `062-learning-shell` اکنون نخستین task آماده بعدی است.


## تکمیل پوستهٔ درس — ۲۰۲۶-۱۲-۱۳

- `062-learning-shell` بر پایهٔ [CI 49029390918](https://github.com/MehdiGhouryani/AVA/actions/runs/49029390918) روی `3122494` بسته شد: sync، audit/Harness، Native (۱۶۱ تست، صفر شکست/خطا/skip)، lint، build وب و گیت CMS موفق.
- آزمون‌های پوسته شامل فضای کوچک و متن بزرگ، ادامهٔ همان سؤال پس از لغو خروج، بازگشت صریح به باغ و مسیر معمول پاسخ/بازخورد هستند. این شواهد CI جای QA دستگاه/TalkBack یا مشاهدهٔ کودک نیستند.
- `062-visual-choice-renderers` پس از باز شدن وابستگی آماده است؛ هیچ گیت انسانی تغییر نکرد.


## تأیید بازی دیداری نشانه‌ها و نقطه‌ها — ۲۰۲۶-۱۲-۱۳

- `062-visual-choice-renderers` با [CI 49074564592](https://github.com/MehdiGhouryani/AVA/actions/runs/49074564592) روی `a8183b7` بسته شد: هر ۴ job موفق، ۱۶۲ تست Native و lint سبز، ۰ خطا/شکست/skip.
- تست درس واقعی «راز نقطه‌ها»، رابط RTL و ۳۲۰×۵۶۰dp با متن ۱٫۵ را پوشش داد: انتخاب، دو پاسخ نادرست، پیشنهاد رد کردن، اصلاح پاسخ و ادامه بدون صوت.
- گیت متخصص برای محتوا، بازی‌های شنیداری و ساخت واژه تغییری نکرد. هیچ APK/AAB ساخته نشد و QA گوشی یا اثربخشی آموزشی ادعا نمی‌شود.

## تأیید فنیِ حریم خصوصی نسخهٔ محلی — ۲۰۲۶-۱۲-۱۳

- [CI 49082373923](https://github.com/MehdiGhouryani/AVA/actions/runs/49082373923) روی `ded6864`: هر چهار job موفق؛ ۱۶۲ تست Native، صفر شکست/خطا/skip، lint و audit موفق. قاعدهٔ صریح DataStore در ممیزی سورس بررسی شد؛ انتقال واقعی گوشی آزموده نشده است.
- ورود Mock شماره و کد را در وضعیت قابل‌بازیابی نگه نمی‌دارد. حساب واقعی، شبکه و پیامک اضافه نشدند. `080-account-privacy-operations` به خاطر تصمیم مالک دربارهٔ ضرورت و مدل حساب واقعی باز و مسدود است؛ پیشنهاد برای نسخهٔ اول حفظ مسیر محلی بدون حساب سروری است.
- نخستین مانع مسیر یادگیری، [بازبینی متخصص آموزش فارسی](EDUCATOR_REVIEW_PACK_FA.md) است. ترتیب معرفی، گزینه‌های انحرافی، متن جایگزین و تلفظ بر اساس ID بررسی شوند. تا ثبت نتیجه، کار شنیداری و ساخت واژه و تأیید انتشار باز می‌مانند. زیرساخت CMS برای بعد از v1 موکول است.
