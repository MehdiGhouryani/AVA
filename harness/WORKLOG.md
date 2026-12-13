{
  "$schema": "./roadmap.schema.json",
  "schemaVersion": 1,
  "project": "AVA",
  "baselineVersion": "0.6.1",
  "baselineCompleted": [
    "content-v3-contract",
    "local-runtime-memory-fixture",
    "activity-engine-v3",
    "level1-development-slice",
    "payload-buildable-prototype",
    "audio-release-fail-closed-contract"
  ],
  "globalInvariants": [
    "محصول Android فقط Kotlin و Jetpack Compose در android/ است؛ src/ مرجع تاریخی است.",
    "اپ Android هرگز مستقیماً به Payload، PostgreSQL، S3 یا GraphQL متصل نمی‌شود.",
    "محتوا تا تأیید متخصص approvedForRelease=false می‌ماند و اثربخشی آموزشی ادعا نمی‌شود.",
    "صدای انسانی فقط پس از inspection، بازبینی فنی، بازبینی آموزشی و delivery آماده قابل انتشار است.",
    "TTS فارسی آفلاین fallback اختیاری است و هر فعالیت شنیداری writtenFallback دارد.",
    "شناسه‌های محتوا پایدارند؛ تغییر یا حذف ID موجود بدون migration ممنوع است.",
    "UI فقط state/actions می‌گیرد؛ فایل، شبکه و repository از Composable خوانده نمی‌شوند.",
    "هر تغییر باید تست متناسب، PROGRESS_FA و NATIVE_VERIFICATION واقعی داشته باشد.",
    "شکست محیط یا گیت هرگز به‌عنوان passed ثبت نمی‌شود.",
    "هیچ secret، credential، فایل صدای خام کودک یا داده شخصی وارد repository نمی‌شود."
  ],
  "forbiddenActions": [
    "ساخت APK یا AAB بدون درخواست صریح مالک",
    "اجرای Gradle assembleDebug/assembleRelease/bundleDebug/bundleRelease",
    "افزودن INTERNET یا RECORD_AUDIO permission پیش از ADR و مجوز صریح",
    "اتصال مستقیم Android به CMS یا object storage",
    "فعال‌کردن محتوای جدید بدون validator و review آموزشی",
    "دورزدن release gate با overrideAccess در endpoint عمومی",
    "ویرایش یا حذف تاریخچه برای سبزکردن مصنوعی شواهد",
    "جایگزینی AVA با branding، mascot، font یا صدای اختصاصی Duolingo"
  ],
  "phases": [
    {
      "id": "060",
      "titleFa": "مبنای یکپارچه‌سازی، پژوهش آموزشی و طراحی AVA",
      "playbook": "harness/phases/060_MASTER_SOURCE_FA.md",
      "exitGate": [
        "مرجع مادر AVA با وضعیت واقعی، سلسله‌مراتب منابع، اصول آموزشی، UX، معماری و نقشه اجرای یکپارچه نگهداری شود.",
        "پژوهش سوادآموزی فارسی با منابع اولیه و تفکیک شواهد از داوری طراحی تکمیل شود.",
        "برای هر درس و فعالیت، هدف، پیش‌نیاز، محرک، تعامل، بازخورد، دارایی بصری و معیار پایان مشخص باشد.",
        "طراحی تجربه یادگیری و صفحه‌های آموزشی با قراردادهای کودک، RTL و دسترس‌پذیری منطبق باشد.",
        "پاک‌سازی فقط بر اساس شواهد مصرف/تولید و با حفظ فایل‌های تاریخی، مرجع و تولیدشده انجام شود.",
        "پیاده‌سازی به برش‌های کوچک با شناسه پایدار، تست و گیت انسانی تقسیم شود."
      ],
      "tasks": [
        {
          "id": "060-master-source",
          "titleFa": "ایجاد سند مرجع مادر و هم‌ترازی اسناد پروژه",
          "priority": "P0",
          "status": "completed",
          "automationAllowed": true,
          "dependsOn": [],
          "readFirst": [
            "AGENTS.md",
            "README.md",
            "PROJECT_STATE.md",
            "docs/README.md",
            "docs/PROGRESS_FA.md",
            "docs/PROJECT_MAP_FA.md",
            "docs/RESEARCH_FA.md",
            "docs/LEVEL1_SEQUENCE_FA.md",
            "docs/CURRICULUM_BLUEPRINT_FA.md",
            "docs/PAGE_DESIGN_PLAN_FA.md",
            "docs/SCREEN_MATRIX_FA.md",
            "docs/UX_CONFORMANCE_FA.md",
            "docs/REPOSITORY_HYGIENE_AUDIT_FA.md",
            "docs/design/AVA_UX_DISCOVERY.md",
            "docs/design/AVA_DESIGN_SYSTEM.md",
            "docs/design/UI_UX_BACKLOG_NON_LESSON_FA.md"
          ],
          "allowedPaths": [
            "docs/**",
            "harness/**",
            "PROJECT_STATE.md"
          ],
          "acceptance": [
            "docs/AVA_MASTER_SOURCE_FA.md یک مرجع زنده و فارسی با baseline، مرزهای محصول، منابع حقیقت، اصول آموزشی، UX/UI، معماری، پاک‌سازی، گیت‌ها و نقشه اجرای صفر تا صد داشته باشد.",
            "وضعیت موجود، پیشنهاد طراحی، شواهد پژوهشی و گیت انسانی در سند از هم تفکیک شوند؛ هیچ پیش‌نویس آموزشی approvedForRelease معرفی نشود.",
            "منابع اولیه و پژوهش‌های اختصاصی سوادآموزی فارسی با مشخصات کتابشناختی و محدودیت تعمیم ثبت شوند.",
            "اسناد تخصصی فعلی حذف یا بی‌دلیل تکثیر نشوند و سند مادر به‌عنوان نقطه ورود به آن‌ها ارجاع دهد.",
            "نقشه taskها و playbook فاز 060 با dependency، allowedPaths، acceptance و gate معتبر تعریف شوند.",
            "docs/README.md و PROJECT_STATE.md به سند مادر و قدم بعدی اشاره کنند.",
            "WORKLOG فقط اجرای واقعی و محدودیت ابزار را ثبت کند؛ هیچ تست اجرا‌نشده passed گزارش نشود."
          ],
          "evidenceFiles": [
            "docs/AVA_MASTER_SOURCE_FA.md",
            "docs/README.md",
            "PROJECT_STATE.md",
            "harness/roadmap.json",
            "harness/phases/060_MASTER_SOURCE_FA.md",
            "harness/WORKLOG.md"
          ],
          "gates": [
            {
              "cwd": ".",
              "command": [
                "python3",
                "scripts/harness.py validate"
              ]
            },
            {
              "cwd": ".",
              "command": [
                "python3",
                "scripts/audit-project.py"
              ]
            }
          ]
        },
        {
          "id": "060-curriculum-research",
          "titleFa": "پژوهش عمیق سوادآموزی فارسی و بازبینی نقشه یادگیری",
          "priority": "P0",
          "status": "completed",
          "automationAllowed": true,
          "dependsOn": [
            "060-master-source"
          ],
          "readFirst": [
            "AGENTS.md",
            "docs/AVA_MASTER_SOURCE_FA.md",
            "docs/RESEARCH_FA.md",
            "docs/LEVEL1_SEQUENCE_FA.md",
            "docs/CURRICULUM_BLUEPRINT_FA.md",
            "docs/EDUCATOR_REVIEW_PACK_FA.md"
          ],
          "allowedPaths": [
            "docs/**",
            "harness/**"
          ],
          "acceptance": [
            "منابع رسمی آموزش فارسی پایه اول و پژوهش‌های داوری‌شده درباره رشد خواندن فارسی، واکه‌ها، واج‌آگاهی و رمزگشایی بررسی شوند.",
            "برای هر ادعای آموزشی منبع اولیه، جمعیت/سن، روش، محدودیت و سطح اطمینان ثبت شود.",
            "تفاوت واج/نام حرف/نویسه، مصوت کوتاه و بلند، اعراب، چندنمایی املایی و شکل‌های پیوسته فارسی صریح تحلیل شود.",
            "نقشه موجود ۱۰ واحدی با شواهد و اهداف پایه اول مقایسه و نقاط قابل اصلاح پیشنهاد شوند؛ هیچ approval انسانی جعل نشود.",
            "تصمیم‌های باز آموزشی به شکل پرسش روشن برای متخصص ثبت شوند."
          ],
          "evidenceFiles": [
            "docs/RESEARCH_FA.md",
            "docs/CURRICULUM_BLUEPRINT_FA.md",
            "docs/AVA_MASTER_SOURCE_FA.md",
            "harness/WORKLOG.md"
          ],
          "gates": [
            {
              "cwd": ".",
              "command": [
                "python3",
                "scripts/harness.py validate"
              ]
            },
            {
              "cwd": ".",
              "command": [
                "python3",
                "scripts/audit-project.py"
              ]
            }
          ]
        },
        {
          "id": "060-curriculum-specs",
          "titleFa": "تدوین مشخصات کامل درس و فعالیت‌های آموزشی",
          "priority": "P0",
          "status": "completed",
          "automationAllowed": true,
          "dependsOn": [
            "060-curriculum-research"
          ],
          "readFirst": [
            "AGENTS.md",
            "docs/AVA_MASTER_SOURCE_FA.md",
            "docs/RESEARCH_FA.md",
            "docs/CURRICULUM_BLUEPRINT_FA.md",
            "docs/LEVEL1_SEQUENCE_FA.md",
            "docs/ACTIVITY_ENGINE_FA.md",
            "docs/EDUCATOR_REVIEW_PACK_FA.md"
          ],
          "allowedPaths": [
            "docs/**",
            "harness/**"
          ],
          "acceptance": [
            "هر درس هدف قابل مشاهده، پیش‌نیاز، مهارت هدف، توالی فعالیت و معیار پایان داشته باشد.",
            "هر فعالیت محرک، پاسخ، distractor، hint، بازخورد، تلاش مجدد، متن کودک، audioRef و fallback مشخص داشته باشد.",
            "هر فعالیت دارایی بصری لازم و دلیل نیاز یا عدم نیاز به تصویر را مشخص کند.",
            "شناسه‌های موجود ثابت بمانند؛ تغییر ساختار محتوای canonical تا گیت انسانی و migration متوقف بماند.",
            "مشخصات با نوع‌های واقعاً قابل اجرا در ActivityRegistry و validator منطبق باشد."
          ],
          "evidenceFiles": [
            "docs/AVA_MASTER_SOURCE_FA.md",
            "docs/EDUCATOR_REVIEW_PACK_FA.md",
            "docs/ACTIVITY_ENGINE_FA.md",
            "harness/WORKLOG.md"
          ],
          "gates": [
            {
              "cwd": ".",
              "command": [
                "python3",
                "scripts/harness.py validate"
              ]
            },
            {
              "cwd": ".",
              "command": [
                "python3",
                "scripts/audit-project.py"
              ]
            }
          ]
        },
        {
          "id": "060-learning-ux",
          "titleFa": "طراحی UX/UI آموزشی و تعامل کودک برای مسیر یادگیری",
          "priority": "P0",
          "status": "completed",
          "automationAllowed": true,
          "dependsOn": [
            "060-curriculum-specs"
          ],
          "readFirst": [
            "AGENTS.md",
            "docs/AVA_MASTER_SOURCE_FA.md",
            "docs/SCREEN_MATRIX_FA.md",
            "docs/UX_CONFORMANCE_FA.md",
            "docs/ACTIVITY_ENGINE_FA.md",
            "docs/design/AVA_UX_DISCOVERY.md",
            "docs/design/AVA_DESIGN_SYSTEM.md",
            "docs/design/UI_UX_BACKLOG_NON_LESSON_FA.md"
          ],
          "allowedPaths": [
            "docs/**",
            "harness/**"
          ],
          "acceptance": [
            "برای Home learning path، LessonDetails، rendererهای فعالیت، feedback، lesson completion و review flow مشخصات حالت‌به‌حالت ارائه شود.",
            "برای هر نوع فعالیت، wireframe توصیفی، hierarchy، artwork، gesture/tap، صوت، fallback و accessibility ثبت شود.",
            "تعامل‌های ضروری و تزئینی از هم تفکیک و از شلوغی/ناوبری اضافه جلوگیری شود.",
            "طرح با RTL، متن فارسی، اندازه لمس کودک، fontScale، reduced motion و برگشت قابل پیش‌بینی سازگار باشد.",
            "هیچ ادعای usability/efficacy بدون آزمون با کودک مطرح نشود."
          ],
          "evidenceFiles": [
            "docs/AVA_MASTER_SOURCE_FA.md",
            "docs/UX_CONFORMANCE_FA.md",
            "docs/SCREEN_MATRIX_FA.md",
            "harness/WORKLOG.md",
            "docs/LEARNING_UX_SPEC_FA.md"
          ],
          "gates": [
            {
              "cwd": ".",
              "command": [
                "python3",
                "scripts/harness.py validate"
              ]
            },
            {
              "cwd": ".",
              "command": [
                "python3",
                "scripts/audit-project.py"
              ]
            }
          ]
        },
        {
          "id": "060-repository-hygiene",
          "titleFa": "پاک‌سازی کنترل‌شده ساختار فایل‌ها و آماده‌سازی زیرساخت",
          "priority": "P1",
          "status": "completed",
          "automationAllowed": true,
          "dependsOn": [
            "060-master-source"
          ],
          "readFirst": [
            "AGENTS.md",
            "docs/AVA_MASTER_SOURCE_FA.md",
            "docs/REPOSITORY_HYGIENE_AUDIT_FA.md",
            "docs/PROJECT_MAP_FA.md",
            "docs/README.md"
          ],
          "allowedPaths": [
            "android/**",
            "cms/**",
            "design/**",
            "docs/**",
            "harness/**",
            "public/**",
            "scripts/**",
            ".gitignore",
            ".gitattributes",
            "PROJECT_STATE.md"
          ],
          "acceptance": [
            "برای هر حذف یا جابه‌جایی، نبود مصرف‌کننده، نبود نقش generator/source، نبود ارجاع تاریخی و نبود نیاز audit اثبات شود.",
            "src/ و Vite تاریخی، reference، docs/history، مهارت‌های pinned، فایل‌های canonical و خروجی‌های تولیدی موردنیاز حذف نشوند.",
            "کپی‌های Android/public فقط با اثبات مسیر تولید و امکان بازتولید تغییر کنند.",
            "ساختار و نام‌گذاری پوشه‌ها یکدست شود، بدون refactor گسترده و بی‌ارتباط.",
            "audit، sync، content/audio/CMS validators و تست‌های مرتبط پس از هر برش اجرا شوند."
          ],
          "evidenceFiles": [
            "docs/REPOSITORY_HYGIENE_AUDIT_FA.md",
            "docs/PROJECT_MAP_FA.md",
            "harness/WORKLOG.md",
            "PROJECT_STATE.md"
          ],
          "gates": [
            {
              "cwd": ".",
              "command": [
                "python3",
                "scripts/audit-project.py"
              ]
            },
            {
              "cwd": ".",
              "command": [
                "python3",
                "scripts/harness.py validate"
              ]
            }
          ]
        },
        {
          "id": "060-implementation-plan",
          "titleFa": "تبدیل مشخصات آموزشی و UX به برش‌های پیاده‌سازی قابل‌آزمون",
          "priority": "P1",
          "status": "completed",
          "automationAllowed": true,
          "dependsOn": [
            "060-curriculum-specs",
            "060-learning-ux",
            "060-repository-hygiene"
          ],
          "readFirst": [
            "AGENTS.md",
            "docs/AVA_MASTER_SOURCE_FA.md",
            "docs/CURRICULUM_BLUEPRINT_FA.md",
            "docs/ACTIVITY_ENGINE_FA.md",
            "docs/UX_CONFORMANCE_FA.md",
            "harness/roadmap.json"
          ],
          "allowedPaths": [
            "docs/**",
            "harness/**"
          ],
          "acceptance": [
            "پیاده‌سازی به taskهای کوچک با dependency و allowedPaths محدود تقسیم شود.",
            "هر task معیار پذیرش قابل مشاهده و gate قابل اجرا داشته باشد.",
            "مهاجرت شناسه‌ها، منابع تولیدشده، تست reducer/UI، CI و QA دستگاه در ترتیب درست قرار گیرند.",
            "گیت‌های متخصص آموزش، حقوق صوت و آزمون کودک/device از کار خودکار جدا بمانند.",
            "هیچ task اجرایی قبل از تکمیل پیش‌نیازها ready نشود."
          ],
          "evidenceFiles": [
            "docs/AVA_MASTER_SOURCE_FA.md",
            "harness/roadmap.json",
            "harness/WORKLOG.md",
            "docs/LEARNING_UX_SPEC_FA.md",
            "docs/LESSON_ACTIVITY_SPECS_FA.md"
          ],
          "gates": [
            {
              "cwd": ".",
              "command": [
                "python3",
                "scripts/harness.py validate"
              ]
            },
            {
              "cwd": ".",
              "command": [
                "python3",
                "scripts/audit-project.py"
              ]
            }
          ]
        }
      ]
    },
    {
      "id": "061",
      "titleFa": "بستن گیت‌های prototype",
      "playbook": "harness/phases/061_INTEGRATION_FA.md",
      "exitGate": [
        "PostgreSQL و MinIO واقعی بالا آمده و migration/bootstrap اجرا شده باشد.",
        "upload خصوصی و signed download با integration test اثبات شده باشد.",
        "تست‌های Native در toolchain کامل اجرا شده یا blocker دقیق ثبت شده باشد.",
        "بازبینی آموزشی/تلفظ به‌صورت human gate ثبت شده باشد."
      ],
      "tasks": [
        {
          "id": "061-db-s3-integration",
          "titleFa": "integration واقعی Payload با PostgreSQL و MinIO",
          "priority": "P0",
          "status": "blocked",
          "automationAllowed": true,
          "dependsOn": [],
          "readFirst": [
            "AGENTS.md",
            "cms/payload/README_FA.md",
            "docs/adr/0003-cms-technology-spike-fa.md"
          ],
          "allowedPaths": [
            "cms/payload/**",
            "scripts/**",
            "docs/**",
            "harness/**"
          ],
          "acceptance": [
            "Compose services healthcheck سبز و migration بدون خطا باشد.",
            "کاربر نخست system_admin و کاربر دوم بدون مدیر قابل ساخت نباشد.",
            "upload master فقط در bucket خصوصی و prefix قرنطینه ذخیره شود.",
            "دسترسی ناشناس به فایل رد و signed download مجاز اثبات شود.",
            "integration test پس از restart نیز موفق باشد."
          ],
          "evidenceFiles": [
            "docs/PROGRESS_FA.md",
            "docs/NATIVE_VERIFICATION.json",
            "harness/WORKLOG.md",
            "docs/adr/0004-content-delivery-v1-bundled-fa.md"
          ],
          "gates": [
            {
              "cwd": "cms/payload",
              "command": [
                "pnpm",
                "typecheck"
              ]
            },
            {
              "cwd": "cms/payload",
              "command": [
                "pnpm",
                "test"
              ]
            },
            {
              "cwd": ".",
              "command": [
                "python3",
                "scripts/validate-payload-prototype.py"
              ]
            }
          ]
        },
        {
          "id": "061-native-toolchain",
          "titleFa": "اجرای همهٔ تست‌های Native و lint در toolchain کامل",
          "priority": "P0",
          "status": "completed",
          "automationAllowed": true,
          "dependsOn": [],
          "readFirst": [
            "AGENTS.md",
            "docs/TEST_STRATEGY_FA.md",
            "android/README.md"
          ],
          "allowedPaths": [
            "android/**",
            "scripts/**",
            "docs/**",
            "harness/**"
          ],
          "acceptance": [
            "Gradle 8.11.1، JDK 17 و Android SDK 35 شناسایی شوند.",
            "testDebugUnitTest و lintDebug بدون assemble/bundle اجرا شوند.",
            "تعداد تست اجراشده از گزارش واقعی استخراج شود.",
            "شکست شبکه یا SDK با command و stderr ثبت شود، نه passed."
          ],
          "evidenceFiles": [
            "docs/PROGRESS_FA.md",
            "docs/NATIVE_VERIFICATION.json",
            "harness/WORKLOG.md"
          ],
          "gates": [
            {
              "cwd": "android",
              "command": [
                "./gradlew",
                "testDebugUnitTest",
                "lintDebug",
                "--no-daemon"
              ]
            },
            {
              "cwd": ".",
              "command": [
                "python3",
                "scripts/audit-project.py"
              ]
            }
          ]
        },
        {
          "id": "061-educator-review",
          "titleFa": "تأیید انسانی ترتیب، distractor، متن و تلفظ سطح ۱",
          "priority": "P0",
          "status": "human_gate",
          "automationAllowed": false,
          "dependsOn": [],
          "readFirst": [
            "docs/LEVEL1_SEQUENCE_FA.md",
            "docs/AUDIO_INVENTORY_FA.md"
          ],
          "allowedPaths": [
            "design/**",
            "docs/**",
            "harness/**"
          ],
          "acceptance": [
            "نام و صلاحیت بازبین، تاریخ و دامنه review ثبت شود.",
            "هر اصلاح با ID پایدار task/audio ثبت شود.",
            "هیچ عامل کدنویسی حق جعل یا خودکار اعلام‌کردن approval را ندارد."
          ],
          "evidenceFiles": [
            "docs/LEVEL1_SEQUENCE_FA.md",
            "docs/AUDIO_INVENTORY_FA.md",
            "harness/WORKLOG.md"
          ],
          "gates": [
            {
              "cwd": ".",
              "command": [
                "python3",
                "scripts/validate-content-contract.py"
              ]
            },
            {
              "cwd": ".",
              "command": [
                "python3",
                "scripts/validate-audio-inventory.py"
              ]
            }
          ]
        }
      ]
    },
    {
      "id": "062",
      "titleFa": "بازطراحی Native UI و UX آوا",
      "playbook": "harness/phases/062_UI_UX_FOUNDATION_FA.md",
      "exitGate": [
        "کامپوننت‌های مشترک R01 به‌صورت واقعی در wrapperهای صفحه مصرف شوند و قراردادهای قدیمی حفظ شوند.",
        "گالری و تست‌ها حالت‌های اصلی، RTL، semantics و وضعیت‌های فعال/غیرفعال را پوشش دهند.",
        "منبع artwork، manifest، drawable تولیدی و Art mapping با یکدیگر منطبق باشند.",
        "Sync منابع، audit پروژه، تست‌های Native و lint روی commit نهایی موفق باشند.",
        "Home مسیر ۱۰ واحد/۴۴ درس را با گروه‌بندی واحدی، stateهای شروع/ادامه/پایان و یک CTA نمایش دهد.",
        "LessonDetails، پوسته درس، rendererهای دیداری/شنیداری/TokenBuild، feedback و Practice با state tests تکمیل شوند.",
        "Breakpoint، RTL، fontScale، TalkBack semantics و reduced motion در تست‌های خودکار پوشش داده شوند.",
        "Match/Segment/PositionalForm و asset task-level تأییدنشده وارد محتوای release نشوند.",
        "QA دستگاه و child usability review در فاز ۰۸۰ به‌عنوان human gate انجام شوند؛ CI جایگزین آن‌ها نیست."
      ],
      "tasks": [
        {
          "id": "062-uiux-foundation",
          "titleFa": "اتصال دیزاین‌سیستم R01، کامپوننت‌های مشترک و دارایی‌های پایه",
          "priority": "P0",
          "status": "completed",
          "automationAllowed": true,
          "dependsOn": [],
          "readFirst": [
            "AGENTS.md",
            "docs/design/AVA_DESIGN_SYSTEM.md",
            "docs/design/UI_UX_BACKLOG_NON_LESSON_FA.md",
            "docs/SCREEN_MATRIX_FA.md"
          ],
          "allowedPaths": [
            "android/**",
            "design/**",
            "docs/**",
            "scripts/**",
            "public/**",
            "harness/**",
            "PROJECT_STATE.md",
            "docs/NATIVE_VERIFICATION.json"
          ],
          "acceptance": [
            "wrapperهای مشترک صفحه به componentهای R01 delegate کنند و API/رفتار فراخواننده حفظ شود.",
            "AvaMenuRow حالت فعال/غیرفعال، RTL و semantics واحد داشته باشد و در گالری فارسی رندر شود.",
            "artwork جدید در manifest و source public ثبت شود؛ drawable و Art mapping با generator رسمی منطبق باشند.",
            "audit-project.py ابعاد raster و VectorDrawable را به‌صورت مستقل و معتبر کنترل کند.",
            "تست regression برای wrapperهای legacy و حالت منوی جدید در سورس وجود داشته باشد.",
            "هیچ route، reducer، content ID، auth contract، permission یا محتوای آموزشی تغییر نکند."
          ],
          "evidenceFiles": [
            "harness/WORKLOG.md",
            "docs/PROGRESS_FA.md",
            "docs/design/AVA_DESIGN_SYSTEM.md",
            "docs/design/UI_UX_BACKLOG_NON_LESSON_FA.md",
            "docs/NATIVE_VERIFICATION.json"
          ],
          "gates": [
            {
              "cwd": ".",
              "command": [
                "python3",
                "scripts/sync-android-resources.py",
                "--check"
              ]
            },
            {
              "cwd": ".",
              "command": [
                "python3",
                "scripts/audit-project.py"
              ]
            },
            {
              "cwd": "android",
              "command": [
                "./gradlew",
                "testDebugUnitTest",
                "lintDebug",
                "--no-daemon"
              ]
            }
          ]
        },
        {
          "id": "062-entry-auth-ui",
          "titleFa": "بازطراحی واکنش‌گرای ورود، شماره‌تلفن و OTP",
          "priority": "P0",
          "status": "completed",
          "automationAllowed": true,
          "dependsOn": [
            "062-uiux-foundation"
          ],
          "readFirst": [
            "AGENTS.md",
            "docs/design/AVA_DESIGN_SYSTEM.md",
            "docs/design/UI_UX_BACKLOG_NON_LESSON_FA.md",
            "android/app/src/main/java/com/ava/reading/ui/screens/AuthScreens.kt",
            "android/app/src/test/java/com/ava/reading/JourneyUiTest.kt",
            "harness/phases/062_ENTRY_AUTH_UI_FA.md"
          ],
          "allowedPaths": [
            "android/app/src/main/java/com/ava/reading/ui/screens/AuthScreens.kt",
            "android/app/src/test/java/com/ava/reading/JourneyUiTest.kt",
            "docs/**",
            "harness/**",
            "PROJECT_STATE.md",
            "docs/NATIVE_VERIFICATION.json"
          ],
          "acceptance": [
            "Onboarding در ارتفاع کوتاه و fontScale بزرگ بدون حذف CTA قابل اسکرول باشد.",
            "Phone در عرض‌های عریض با حداکثر عرض خوانا متمرکز شود و فرم در یک سطح بصری منسجم قرار گیرد.",
            "ورودی شماره، تبدیل ارقام، consent، legal links، خطا و loading همان قرارداد قبلی را حفظ کنند.",
            "OTP فضای ثابت و متناسب برای برند داشته باشد؛ پنل اصلی اسکرول‌پذیر و برای متن بزرگ قابل استفاده بماند.",
            "ورود آزمایشی و هشدار عدم ارسال پیامک واقعی همچنان آشکار باشد.",
            "تست Journey واقعی، مسیر Onboarding → Phone → OTP را در ارتفاع 640dp و fontScale 1.3 پوشش دهد.",
            "Route، ViewModel، reducer، MockAuthRepository، validation، timer و content/lesson/practice تغییر نکنند."
          ],
          "evidenceFiles": [
            "docs/PROGRESS_FA.md",
            "docs/NATIVE_VERIFICATION.json",
            "PROJECT_STATE.md",
            "harness/WORKLOG.md",
            "docs/design/UI_UX_BACKLOG_NON_LESSON_FA.md",
            "harness/roadmap.json"
          ],
          "gates": [
            {
              "cwd": ".",
              "command": [
                "python3",
                "scripts/sync-android-resources.py",
                "--check"
              ]
            },
            {
              "cwd": ".",
              "command": [
                "python3",
                "scripts/audit-project.py"
              ]
            },
            {
              "cwd": "android",
              "command": [
                "./gradlew",
                "testDebugUnitTest",
                "lintDebug",
                "--no-daemon"
              ]
            }
          ]
        },
        {
          "id": "062-home-learning-path",
          "titleFa": "بازطراحی مسیر باغ با گروه‌بندی واحدها و وضعیت‌های ادامه",
          "priority": "P0",
          "status": "ready",
          "automationAllowed": true,
          "dependsOn": [
            "060-implementation-plan",
            "060-learning-ux",
            "062-uiux-foundation",
            "062-entry-auth-ui"
          ],
          "readFirst": [
            "AGENTS.md",
            "docs/AVA_MASTER_SOURCE_FA.md",
            "docs/LEARNING_UX_SPEC_FA.md",
            "harness/phases/062_UI_UX_FOUNDATION_FA.md",
            "docs/PROJECT_MAP_FA.md",
            "android/app/src/main/java/com/ava/reading/ui/screens/HomeScreen.kt",
            "android/app/src/main/java/com/ava/reading/content/Progression.kt",
            "android/app/src/main/java/com/ava/reading/content/Models.kt",
            "android/app/src/test/java/com/ava/reading/JourneyUiTest.kt"
          ],
          "allowedPaths": [
            "android/app/src/main/java/com/ava/reading/ui/screens/HomeScreen.kt",
            "android/app/src/main/java/com/ava/reading/content/Progression.kt",
            "android/app/src/main/java/com/ava/reading/content/Models.kt",
            "android/app/src/test/**",
            "docs/**",
            "harness/**",
            "PROJECT_STATE.md",
            "docs/NATIVE_VERIFICATION.json"
          ],
          "acceptance": [
            "lessonها از hierarchy واقعی Unit/Lesson مشتق شوند؛ ID، ترتیب، unlock و resume فعلی تغییر نکند.",
            "مسیر ۴۴ درس به ۱۰ گروه واحد تقسیم شود؛ واحد جاری برجسته، واحدهای قبلی جمع‌شونده و واحدهای آینده کم‌جزئیات/قفل باشند.",
            "برای شروع، نیمه‌تمام، درس بعدی و پایان مسیر state مشخص و فقط یک CTA اصلی وجود داشته باشد.",
            "قفل فقط با opacity/رنگ نشان داده نشود؛ متن و semantics داشته باشد.",
            "در عرض‌های ۳۲۰/۳۶۰/۳۹۰/۴۱۲dp و ارتفاع کوتاه، node و متن clip یا فشرده نشود.",
            "تست Journey برای مسیر خالی، نیمه‌تمام، واحد جاری، واحد قفل و پایان مسیر اضافه شود."
          ],
          "evidenceFiles": [
            "docs/LEARNING_UX_SPEC_FA.md",
            "android/app/src/test/java/com/ava/reading/JourneyUiTest.kt",
            "docs/NATIVE_VERIFICATION.json",
            "harness/WORKLOG.md"
          ],
          "gates": [
            {
              "cwd": ".",
              "command": [
                "python3",
                "scripts/sync-android-resources.py",
                "--check"
              ]
            },
            {
              "cwd": ".",
              "command": [
                "python3",
                "scripts/audit-project.py"
              ]
            },
            {
              "cwd": "android",
              "command": [
                "./gradlew",
                "testDebugUnitTest",
                "lintDebug",
                "--no-daemon"
              ]
            }
          ]
        },
        {
          "id": "062-lesson-details",
          "titleFa": "ساده‌سازی صفحه جزئیات درس و خلاصه نوع فعالیت",
          "priority": "P0",
          "status": "blocked",
          "automationAllowed": true,
          "dependsOn": [
            "062-home-learning-path"
          ],
          "readFirst": [
            "AGENTS.md",
            "docs/AVA_MASTER_SOURCE_FA.md",
            "docs/LEARNING_UX_SPEC_FA.md",
            "harness/phases/062_UI_UX_FOUNDATION_FA.md",
            "docs/LESSON_ACTIVITY_SPECS_FA.md",
            "android/app/src/main/java/com/ava/reading/ui/screens/LessonScreens.kt",
            "android/app/src/main/java/com/ava/reading/ui/screens/Components.kt"
          ],
          "allowedPaths": [
            "android/app/src/main/java/com/ava/reading/ui/screens/LessonScreens.kt",
            "android/app/src/main/java/com/ava/reading/ui/screens/Components.kt",
            "android/app/src/test/**",
            "docs/**",
            "harness/**",
            "PROJECT_STATE.md",
            "docs/NATIVE_VERIFICATION.json"
          ],
          "acceptance": [
            "preview هدف/پاسخ هر task حذف یا به خلاصه تعداد نوع فعالیت تبدیل شود؛ target پیش از شروع افشا نشود.",
            "هدف درس، تعداد فعالیت و خلاصه دیدن/شنیدن/ساختن در hierarchy خوانا نمایش داده شوند.",
            "حالت شروع/ادامه/بازی دوباره از state واقعی تعیین شود و یک CTA برجسته داشته باشد.",
            "تصویر آوا در اندازه مصوب و بدون تزئین اضافه باقی بماند.",
            "عرض ۳۲۰dp، fontScale ۱٫۳/۱٫۵ و درس دارای ۲ تا ۶ فعالیت در تست پوشش داده شوند."
          ],
          "evidenceFiles": [
            "docs/LEARNING_UX_SPEC_FA.md",
            "android/app/src/test/java/com/ava/reading/JourneyUiTest.kt",
            "docs/NATIVE_VERIFICATION.json",
            "harness/WORKLOG.md"
          ],
          "gates": [
            {
              "cwd": ".",
              "command": [
                "python3",
                "scripts/sync-android-resources.py",
                "--check"
              ]
            },
            {
              "cwd": ".",
              "command": [
                "python3",
                "scripts/audit-project.py"
              ]
            },
            {
              "cwd": "android",
              "command": [
                "./gradlew",
                "testDebugUnitTest",
                "lintDebug",
                "--no-daemon"
              ]
            }
          ]
        },
        {
          "id": "062-learning-shell",
          "titleFa": "یکپارچه‌سازی پوسته درس، progress، footer و برگشت امن",
          "priority": "P0",
          "status": "blocked",
          "automationAllowed": true,
          "dependsOn": [
            "062-lesson-details"
          ],
          "readFirst": [
            "AGENTS.md",
            "docs/AVA_MASTER_SOURCE_FA.md",
            "docs/LEARNING_UX_SPEC_FA.md",
            "harness/phases/062_UI_UX_FOUNDATION_FA.md",
            "docs/ACTIVITY_ENGINE_FA.md",
            "android/app/src/main/java/com/ava/reading/ui/screens/LessonScreens.kt",
            "android/app/src/main/java/com/ava/reading/ui/screens/Components.kt",
            "android/app/src/main/java/com/ava/reading/ui/screens/AvaApp.kt",
            "android/app/src/main/java/com/ava/reading/content/Exercise.kt"
          ],
          "allowedPaths": [
            "android/app/src/main/java/com/ava/reading/ui/screens/LessonScreens.kt",
            "android/app/src/main/java/com/ava/reading/ui/screens/Components.kt",
            "android/app/src/main/java/com/ava/reading/ui/screens/AvaApp.kt",
            "android/app/src/test/**",
            "docs/**",
            "harness/**",
            "PROJECT_STATE.md",
            "docs/NATIVE_VERIFICATION.json"
          ],
          "acceptance": [
            "Header، شمارنده/progress، prompt، stimulus، response، feedback و footer ترتیب ثابت داشته باشند.",
            "محتوای سؤال scroll شود و footer اقدام اصلی در دسترس بماند؛ CTA موازی نمایش داده نشود.",
            "برگشت از درس ناتمام confirmation امن داشته باشد و ادامه درس انتخاب پیش‌فرض باشد.",
            "SavedStateHandle/SessionSnapshot و owner درس/مرور بدون regression حفظ شوند.",
            "تست idle/selected/hint/wrong/correct/skip/restore/exit-confirmation پوشش داده شود."
          ],
          "evidenceFiles": [
            "docs/LEARNING_UX_SPEC_FA.md",
            "android/app/src/test/java/com/ava/reading/JourneyUiTest.kt",
            "docs/NATIVE_VERIFICATION.json",
            "harness/WORKLOG.md",
            "docs/ACTIVITY_ENGINE_FA.md"
          ],
          "gates": [
            {
              "cwd": ".",
              "command": [
                "python3",
                "scripts/sync-android-resources.py",
                "--check"
              ]
            },
            {
              "cwd": ".",
              "command": [
                "python3",
                "scripts/audit-project.py"
              ]
            },
            {
              "cwd": "android",
              "command": [
                "./gradlew",
                "testDebugUnitTest",
                "lintDebug",
                "--no-daemon"
              ]
            }
          ]
        },
        {
          "id": "062-visual-choice-renderers",
          "titleFa": "بهبود rendererهای انتخاب دیداری Recognize و DotFamily",
          "priority": "P0",
          "status": "blocked",
          "automationAllowed": true,
          "dependsOn": [
            "062-learning-shell"
          ],
          "readFirst": [
            "AGENTS.md",
            "docs/AVA_MASTER_SOURCE_FA.md",
            "docs/LEARNING_UX_SPEC_FA.md",
            "harness/phases/062_UI_UX_FOUNDATION_FA.md",
            "docs/LESSON_ACTIVITY_SPECS_FA.md",
            "docs/ACTIVITY_ENGINE_FA.md",
            "android/app/src/main/java/com/ava/reading/ui/screens/LessonScreens.kt",
            "android/app/src/main/java/com/ava/reading/content/ActivityRegistry.kt",
            "android/app/src/main/java/com/ava/reading/content/Exercise.kt"
          ],
          "allowedPaths": [
            "android/app/src/main/java/com/ava/reading/ui/screens/LessonScreens.kt",
            "android/app/src/main/java/com/ava/reading/content/ActivityRegistry.kt",
            "android/app/src/main/java/com/ava/reading/content/Exercise.kt",
            "android/app/src/test/**",
            "docs/**",
            "harness/**",
            "PROJECT_STATE.md",
            "docs/NATIVE_VERIFICATION.json"
          ],
          "acceptance": [
            "Recognize و DotFamily با هدف دیداری واضح و گزینه‌های قابل لمس حداقل ۶۴dp اجرا شوند.",
            "idle/selected/wrong/correct/retry/skip semantics و بازخورد روشن داشته باشند.",
            "DotFamily نقطه‌ها را با شکل نویسه و اندازه یکسان نشان دهد؛ تفاوت صرفاً رنگی نباشد.",
            "asset تزئینی یا assetRefs غیرقابل‌نمایش اضافه نشود.",
            "شناسه و محتوای canonical تغییر نکند؛ reducer و Compose tests وضعیت‌ها را پوشش دهند."
          ],
          "evidenceFiles": [
            "docs/LEARNING_UX_SPEC_FA.md",
            "android/app/src/test/java/com/ava/reading/JourneyUiTest.kt",
            "docs/NATIVE_VERIFICATION.json",
            "harness/WORKLOG.md",
            "docs/LESSON_ACTIVITY_SPECS_FA.md"
          ],
          "gates": [
            {
              "cwd": ".",
              "command": [
                "python3",
                "scripts/sync-android-resources.py",
                "--check"
              ]
            },
            {
              "cwd": ".",
              "command": [
                "python3",
                "scripts/audit-project.py"
              ]
            },
            {
              "cwd": ".",
              "command": [
                "python3",
                "scripts/test-activity-kinds.py"
              ]
            },
            {
              "cwd": "android",
              "command": [
                "./gradlew",
                "testDebugUnitTest",
                "lintDebug",
                "--no-daemon"
              ]
            }
          ]
        },
        {
          "id": "062-audio-choice-renderers",
          "titleFa": "تفکیک Listen و Initial/Final با صوت و fallback درست",
          "priority": "P0",
          "status": "blocked",
          "automationAllowed": true,
          "dependsOn": [
            "062-learning-shell",
            "061-educator-review"
          ],
          "readFirst": [
            "AGENTS.md",
            "docs/AVA_MASTER_SOURCE_FA.md",
            "docs/LEARNING_UX_SPEC_FA.md",
            "harness/phases/062_UI_UX_FOUNDATION_FA.md",
            "docs/LESSON_ACTIVITY_SPECS_FA.md",
            "docs/PERSIAN_LITERACY_RESEARCH_FA.md",
            "docs/ACTIVITY_ENGINE_FA.md",
            "android/app/src/main/java/com/ava/reading/ui/screens/LessonScreens.kt",
            "android/app/src/main/java/com/ava/reading/content/AudioPlayback.kt",
            "design/strings.fa.json",
            "android/app/src/main/java/com/ava/reading/content/TextIds.kt"
          ],
          "allowedPaths": [
            "android/app/src/main/java/com/ava/reading/ui/screens/LessonScreens.kt",
            "android/app/src/main/java/com/ava/reading/content/AudioPlayback.kt",
            "android/app/src/main/java/com/ava/reading/content/TextIds.kt",
            "design/strings.fa.json",
            "android/app/src/test/**",
            "docs/**",
            "harness/**",
            "PROJECT_STATE.md",
            "docs/NATIVE_VERIFICATION.json"
          ],
          "acceptance": [
            "Listen پس از تصمیم متخصص درباره نام حرف در برابر واج، متن و صوت هم‌راستا داشته باشد.",
            "InitialSound و FinalSound prompt مستقل داشته باشند؛ recordingText/fallback واژه محرک باشد، نه نویسه پاسخ.",
            "replay، voice خاموش/غایب، hint نوشتاری و تکمیل بدون صوت تست شوند.",
            "هیچ فایل صوتی انسانی یا approval صوتی جعل نشود؛ FakeAudioPlayback برای تست استفاده شود.",
            "کلیدهای تازه در strings.fa.json ثبت و TextIds فقط با generator رسمی پروژه به‌روزرسانی شود."
          ],
          "evidenceFiles": [
            "docs/LEARNING_UX_SPEC_FA.md",
            "android/app/src/test/java/com/ava/reading/JourneyUiTest.kt",
            "docs/NATIVE_VERIFICATION.json",
            "harness/WORKLOG.md",
            "docs/LESSON_ACTIVITY_SPECS_FA.md",
            "design/strings.fa.json"
          ],
          "gates": [
            {
              "cwd": ".",
              "command": [
                "python3",
                "scripts/sync-android-resources.py",
                "--check"
              ]
            },
            {
              "cwd": ".",
              "command": [
                "python3",
                "scripts/validate-audio-inventory.py"
              ]
            },
            {
              "cwd": ".",
              "command": [
                "python3",
                "scripts/validate-content-contract.py"
              ]
            },
            {
              "cwd": ".",
              "command": [
                "python3",
                "scripts/audit-project.py"
              ]
            },
            {
              "cwd": "android",
              "command": [
                "./gradlew",
                "testDebugUnitTest",
                "lintDebug",
                "--no-daemon"
              ]
            }
          ]
        },
        {
          "id": "062-token-build-ux",
          "titleFa": "بهبود تجربه چیدن token و تفکیک آن از blending واجی",
          "priority": "P0",
          "status": "blocked",
          "automationAllowed": true,
          "dependsOn": [
            "062-learning-shell",
            "061-educator-review"
          ],
          "readFirst": [
            "AGENTS.md",
            "docs/AVA_MASTER_SOURCE_FA.md",
            "docs/LEARNING_UX_SPEC_FA.md",
            "harness/phases/062_UI_UX_FOUNDATION_FA.md",
            "docs/LESSON_ACTIVITY_SPECS_FA.md",
            "docs/ACTIVITY_ENGINE_FA.md",
            "android/app/src/main/java/com/ava/reading/ui/screens/LessonScreens.kt",
            "android/app/src/main/java/com/ava/reading/content/Exercise.kt",
            "android/app/src/main/java/com/ava/reading/content/Models.kt"
          ],
          "allowedPaths": [
            "android/app/src/main/java/com/ava/reading/ui/screens/LessonScreens.kt",
            "android/app/src/main/java/com/ava/reading/content/Exercise.kt",
            "android/app/src/main/java/com/ava/reading/content/Models.kt",
            "android/app/src/test/**",
            "docs/**",
            "harness/**",
            "PROJECT_STATE.md",
            "docs/NATIVE_VERIFICATION.json"
          ],
          "acceptance": [
            "BuildWord با target، token tray، پاسخ جزئی، undo و بررسی پاسخ hierarchy روشن داشته باشد.",
            "renderer فعلی که target را آشکار می‌کند به‌عنوان بازسازی نوشتاری/چینش معرفی شود؛ blending واجی ادعا نشود.",
            "اگر متخصص blending واجی را لازم دانست، renderer/reducer مستقل و migration جدا تعریف شود؛ در این task نوع جدید اضافه نشود.",
            "stateهای empty/partial/complete/undo/wrong/correct/restore تست شوند.",
            "stable IDs، ذخیره progress و schema فعلی بدون migration تغییر نکنند."
          ],
          "evidenceFiles": [
            "docs/LEARNING_UX_SPEC_FA.md",
            "android/app/src/test/java/com/ava/reading/JourneyUiTest.kt",
            "docs/NATIVE_VERIFICATION.json",
            "harness/WORKLOG.md",
            "docs/ACTIVITY_ENGINE_FA.md",
            "docs/LESSON_ACTIVITY_SPECS_FA.md"
          ],
          "gates": [
            {
              "cwd": ".",
              "command": [
                "python3",
                "scripts/sync-android-resources.py",
                "--check"
              ]
            },
            {
              "cwd": ".",
              "command": [
                "python3",
                "scripts/audit-project.py"
              ]
            },
            {
              "cwd": "android",
              "command": [
                "./gradlew",
                "testDebugUnitTest",
                "lintDebug",
                "--no-daemon"
              ]
            }
          ]
        },
        {
          "id": "062-feedback-result",
          "titleFa": "اصلاح بازخورد، skip و متن پایان درس بدون ادعای mastery",
          "priority": "P0",
          "status": "blocked",
          "automationAllowed": true,
          "dependsOn": [
            "062-visual-choice-renderers",
            "062-audio-choice-renderers",
            "062-token-build-ux"
          ],
          "readFirst": [
            "AGENTS.md",
            "docs/AVA_MASTER_SOURCE_FA.md",
            "docs/LEARNING_UX_SPEC_FA.md",
            "harness/phases/062_UI_UX_FOUNDATION_FA.md",
            "docs/LESSON_ACTIVITY_SPECS_FA.md",
            "android/app/src/main/java/com/ava/reading/ui/screens/LessonScreens.kt",
            "design/strings.fa.json",
            "android/app/src/main/java/com/ava/reading/content/Exercise.kt"
          ],
          "allowedPaths": [
            "android/app/src/main/java/com/ava/reading/ui/screens/LessonScreens.kt",
            "design/strings.fa.json",
            "android/app/src/main/java/com/ava/reading/content/TextIds.kt",
            "android/app/src/main/java/com/ava/reading/content/Exercise.kt",
            "android/app/src/test/**",
            "docs/**",
            "harness/**",
            "PROJECT_STATE.md",
            "docs/NATIVE_VERIFICATION.json"
          ],
          "acceptance": [
            "درست/نادرست/تلاش مجدد/skip/پایان پیام حمایتی، کوتاه و چندوجهی داشته باشند.",
            "skip فقط پس از دو خطا و بدون جریمه باشد؛ رنگ به‌تنهایی وضعیت را منتقل نکند.",
            "تا زمانی که progress مدل skipped مستقل ندارد، UI تعداد skip یا تکمیل مستقل همه taskها را ادعا نکند.",
            "feedback با live region polite و reduced motion سازگار باشد.",
            "متن «تسلط پیدا کردی/همه را یاد گرفتی» برای تکمیل task استفاده نشود."
          ],
          "evidenceFiles": [
            "docs/LEARNING_UX_SPEC_FA.md",
            "android/app/src/test/java/com/ava/reading/JourneyUiTest.kt",
            "docs/NATIVE_VERIFICATION.json",
            "harness/WORKLOG.md",
            "docs/LESSON_ACTIVITY_SPECS_FA.md",
            "design/strings.fa.json"
          ],
          "gates": [
            {
              "cwd": ".",
              "command": [
                "python3",
                "scripts/sync-android-resources.py",
                "--check"
              ]
            },
            {
              "cwd": ".",
              "command": [
                "python3",
                "scripts/audit-project.py"
              ]
            },
            {
              "cwd": "android",
              "command": [
                "./gradlew",
                "testDebugUnitTest",
                "lintDebug",
                "--no-daemon"
              ]
            }
          ]
        },
        {
          "id": "062-practice-review",
          "titleFa": "شفاف‌سازی صفحه مرور و حذف ادعای نادرست آموخته‌ها",
          "priority": "P1",
          "status": "blocked",
          "automationAllowed": true,
          "dependsOn": [
            "062-feedback-result"
          ],
          "readFirst": [
            "AGENTS.md",
            "docs/AVA_MASTER_SOURCE_FA.md",
            "docs/LEARNING_UX_SPEC_FA.md",
            "harness/phases/062_UI_UX_FOUNDATION_FA.md",
            "docs/LEARNING_UX_SPEC_FA.md",
            "android/app/src/main/java/com/ava/reading/ui/screens/PracticeScreen.kt",
            "android/app/src/main/java/com/ava/reading/content/Models.kt",
            "design/strings.fa.json"
          ],
          "allowedPaths": [
            "android/app/src/main/java/com/ava/reading/ui/screens/PracticeScreen.kt",
            "android/app/src/main/java/com/ava/reading/content/Models.kt",
            "android/app/src/main/java/com/ava/reading/content/TextIds.kt",
            "design/strings.fa.json",
            "android/app/src/test/**",
            "docs/**",
            "harness/**",
            "PROJECT_STATE.md",
            "docs/NATIVE_VERIFICATION.json"
          ],
          "acceptance": [
            "عنوان «آموخته‌ها» به «بازی‌های مرحله‌های قبلی» یا متن دقیق هم‌معنا تغییر کند؛ mastery ادعا نشود.",
            "متن مرور کوتاه موارد نیازمند تمرین دوباره را بدون شرمندگی معرفی کند.",
            "planner فعلی حداکثر ۵ task را حفظ کند و spaced repetition نامیده نشود.",
            "حالت empty با CTA ادامه باغ و حالت‌های mix/mistakes/prior tasks تست شوند.",
            "ترتیب، stable task keys و progress موجود حفظ شوند."
          ],
          "evidenceFiles": [
            "docs/LEARNING_UX_SPEC_FA.md",
            "android/app/src/test/java/com/ava/reading/JourneyUiTest.kt",
            "docs/NATIVE_VERIFICATION.json",
            "harness/WORKLOG.md",
            "design/strings.fa.json"
          ],
          "gates": [
            {
              "cwd": ".",
              "command": [
                "python3",
                "scripts/sync-android-resources.py",
                "--check"
              ]
            },
            {
              "cwd": ".",
              "command": [
                "python3",
                "scripts/audit-project.py"
              ]
            },
            {
              "cwd": "android",
              "command": [
                "./gradlew",
                "testDebugUnitTest",
                "lintDebug",
                "--no-daemon"
              ]
            }
          ]
        },
        {
          "id": "062-responsive-accessibility",
          "titleFa": "یکپارچه‌سازی breakpoint، RTL، فونت و دسترس‌پذیری مسیر یادگیری",
          "priority": "P0",
          "status": "blocked",
          "automationAllowed": true,
          "dependsOn": [
            "062-home-learning-path",
            "062-lesson-details",
            "062-learning-shell",
            "062-visual-choice-renderers",
            "062-audio-choice-renderers",
            "062-token-build-ux",
            "062-feedback-result",
            "062-practice-review"
          ],
          "readFirst": [
            "AGENTS.md",
            "docs/AVA_MASTER_SOURCE_FA.md",
            "docs/LEARNING_UX_SPEC_FA.md",
            "harness/phases/062_UI_UX_FOUNDATION_FA.md",
            "docs/UX_CONFORMANCE_FA.md",
            "docs/SCREEN_MATRIX_FA.md",
            "android/app/src/main/java/com/ava/reading/ui/theme/AvaTheme.kt",
            "android/app/src/main/java/com/ava/reading/ui/screens/HomeScreen.kt",
            "android/app/src/main/java/com/ava/reading/ui/screens/LessonScreens.kt",
            "android/app/src/main/java/com/ava/reading/ui/screens/PracticeScreen.kt"
          ],
          "allowedPaths": [
            "android/app/src/main/java/com/ava/reading/ui/theme/AvaTheme.kt",
            "android/app/src/main/java/com/ava/reading/ui/screens/HomeScreen.kt",
            "android/app/src/main/java/com/ava/reading/ui/screens/LessonScreens.kt",
            "android/app/src/main/java/com/ava/reading/ui/screens/PracticeScreen.kt",
            "android/app/src/main/java/com/ava/reading/ui/screens/Components.kt",
            "android/app/src/test/**",
            "docs/**",
            "harness/**",
            "PROJECT_STATE.md",
            "docs/NATIVE_VERIFICATION.json"
          ],
          "acceptance": [
            "helper مشترک compact بر اساس width<360dp یا height<640dp یا fontScale>1.15 در تمام صفحه‌های learning استفاده شود.",
            "عرض‌های ۳۲۰/۳۶۰/۳۹۰/۴۱۲dp، ارتفاع‌های ۵۶۰/۶۴۰/۸۴۴/۹۱۵dp و fontScaleهای ۱٫۰/۱٫۳/۱٫۵ تست شوند.",
            "RTL، ارقام فارسی، ترتیب TalkBack، semantics و stateDescription برای locked/selected/completed بررسی شوند.",
            "گزینه‌های کودک حداقل ۶۴dp، CTA اصلی ۷۲dp و فاصله لمس حداقل ۸dp باقی بماند.",
            "reduced motion سیستم و درون‌برنامه، صوت خاموش/غایب و عدم clipping متن فارسی پوشش داده شوند.",
            "Compose/Robolectric به‌عنوان تست خودکار گزارش شود؛ جای QA دستگاه واقعی را نگیرد."
          ],
          "evidenceFiles": [
            "docs/LEARNING_UX_SPEC_FA.md",
            "android/app/src/test/java/com/ava/reading/JourneyUiTest.kt",
            "docs/NATIVE_VERIFICATION.json",
            "harness/WORKLOG.md",
            "docs/UX_CONFORMANCE_FA.md",
            "docs/SCREEN_MATRIX_FA.md"
          ],
          "gates": [
            {
              "cwd": ".",
              "command": [
                "python3",
                "scripts/sync-android-resources.py",
                "--check"
              ]
            },
            {
              "cwd": ".",
              "command": [
                "python3",
                "scripts/audit-project.py"
              ]
            },
            {
              "cwd": "android",
              "command": [
                "./gradlew",
                "testDebugUnitTest",
                "lintDebug",
                "--no-daemon"
              ]
            }
          ]
        }
      ]
    },
    {
      "id": "070",
      "titleFa": "CMS MVP و pipeline امن صدا",
      "playbook": "harness/phases/070_AUDIO_CMS_FA.md",
      "exitGate": [
        "master قرنطینه‌شده fail-closed اسکن و decode شود.",
        "delivery artifact قطعی تولید و با hash ثبت شود.",
        "دو reviewer مستقل و ناشر مستقل در integration test اثبات شوند.",
        "release آزمایشی فقط از delivery artifact صادر شود."
      ],
      "tasks": [
        {
          "id": "070-audio-inspection",
          "titleFa": "malware scan و decode واقعی master صوت",
          "priority": "P0",
          "status": "blocked",
          "automationAllowed": true,
          "dependsOn": [
            "061-db-s3-integration"
          ],
          "readFirst": [
            "docs/adr/0002-audio-policy-and-workflow-fa.md",
            "cms/payload/README_FA.md"
          ],
          "allowedPaths": [
            "cms/payload/**",
            "docs/**",
            "scripts/**",
            "harness/**"
          ],
          "acceptance": [
            "ClamAV یا scanner قابل‌تعویض با timeout و fail-closed اجرا شود.",
            "ffprobe یا decoder واقعی duration، codec، channels و sample rate را استخراج کند.",
            "mismatch، فایل خراب، bomb و timeout به rejected/failed با error code امن برسند.",
            "log شامل secret، signed URL یا bytes فایل نباشد."
          ],
          "evidenceFiles": [
            "docs/PROGRESS_FA.md",
            "docs/NATIVE_VERIFICATION.json",
            "harness/WORKLOG.md"
          ],
          "gates": [
            {
              "cwd": "cms/payload",
              "command": [
                "pnpm",
                "typecheck"
              ]
            },
            {
              "cwd": "cms/payload",
              "command": [
                "pnpm",
                "test"
              ]
            }
          ]
        },
        {
          "id": "070-audio-delivery-job",
          "titleFa": "job قطعی transcode و delivery metadata",
          "priority": "P0",
          "status": "blocked",
          "automationAllowed": true,
          "dependsOn": [
            "070-audio-inspection"
          ],
          "readFirst": [
            "docs/AUDIO_INVENTORY_FA.md",
            "cms/payload/README_FA.md"
          ],
          "allowedPaths": [
            "cms/payload/**",
            "docs/**",
            "scripts/**",
            "harness/**"
          ],
          "acceptance": [
            "job idempotent و retry-safe باشد و یک master دو delivery متناقض نسازد.",
            "خروجی فقط codec/mime مجاز Android، حجم محدود و object key غیرقابل حدس داشته باشد.",
            "deliverySha256 و bytes پس از read-back verify ثبت شوند.",
            "release با pending/failed یا metadata ناقص مسدود بماند."
          ],
          "evidenceFiles": [
            "docs/PROGRESS_FA.md",
            "docs/NATIVE_VERIFICATION.json",
            "harness/WORKLOG.md"
          ],
          "gates": [
            {
              "cwd": "cms/payload",
              "command": [
                "pnpm",
                "typecheck"
              ]
            },
            {
              "cwd": "cms/payload",
              "command": [
                "pnpm",
                "test"
              ]
            },
            {
              "cwd": ".",
              "command": [
                "python3",
                "scripts/validate-cms-contract.py"
              ]
            }
          ]
        },
        {
          "id": "070-workflow-integration",
          "titleFa": "integration نقش‌ها، audit و release candidate",
          "priority": "P0",
          "status": "blocked",
          "automationAllowed": true,
          "dependsOn": [
            "070-audio-delivery-job",
            "061-educator-review"
          ],
          "readFirst": [
            "design/cms.roles.json",
            "design/cms.export.schema.json",
            "docs/CMS_SPIKE_FA.md"
          ],
          "allowedPaths": [
            "cms/payload/**",
            "design/**",
            "scripts/**",
            "docs/**",
            "harness/**"
          ],
          "acceptance": [
            "author، reviewer فنی، reviewer آموزشی و publisher حساب‌های متفاوت باشند.",
            "تلاش self-approval و publish ناقص در API واقعی رد شود.",
            "audit create/update/review/publish قابل استخراج و در API غیرقابل ویرایش باشد.",
            "export تکراری byte-identical و منطبق با cms-export-v1 باشد."
          ],
          "evidenceFiles": [
            "docs/PROGRESS_FA.md",
            "docs/NATIVE_VERIFICATION.json",
            "harness/WORKLOG.md"
          ],
          "gates": [
            {
              "cwd": "cms/payload",
              "command": [
                "pnpm",
                "test"
              ]
            },
            {
              "cwd": ".",
              "command": [
                "python3",
                "scripts/validate-cms-contract.py"
              ]
            },
            {
              "cwd": ".",
              "command": [
                "python3",
                "scripts/audit-project.py"
              ]
            }
          ]
        }
      ]
    },
    {
      "id": "071",
      "titleFa": "همگام‌سازی offline-first",
      "playbook": "harness/phases/071_OFFLINE_SYNC_FA.md",
      "exitGate": [
        "active/previous/staging روی دیسک و پس از process death معتبر بمانند.",
        "download فقط پس از hash/signature/schema verify فعال شود.",
        "activation اتمیک و rollback خودکار در fault test اثبات شود.",
        "seed بدون شبکه همیشه قابل اجرا بماند."
      ],
      "tasks": [
        {
          "id": "071-disk-store",
          "titleFa": "store دیسکی active/previous/staging",
          "priority": "P0",
          "status": "blocked",
          "automationAllowed": true,
          "dependsOn": [
            "070-workflow-integration"
          ],
          "readFirst": [
            "docs/LOCAL_CONTENT_RUNTIME_FA.md",
            "docs/CONTENT_CONTRACT_FA.md",
            "docs/PROJECT_MAP_FA.md"
          ],
          "allowedPaths": [
            "android/**",
            "design/**",
            "docs/**",
            "scripts/**",
            "harness/**"
          ],
          "acceptance": [
            "write در فایل موقت، fsync/close و rename اتمیک انجام شود.",
            "active، previous و staging جدا و نسخه‌دار باشند.",
            "corruption active را بی‌صدا حذف نکند و rollback/خطای recoverable داشته باشد.",
            "تست reopen و process recreation وجود داشته باشد."
          ],
          "evidenceFiles": [
            "docs/PROGRESS_FA.md",
            "docs/NATIVE_VERIFICATION.json",
            "harness/WORKLOG.md"
          ],
          "gates": [
            {
              "cwd": "android",
              "command": [
                "./gradlew",
                "testDebugUnitTest",
                "--no-daemon"
              ]
            },
            {
              "cwd": ".",
              "command": [
                "python3",
                "scripts/test-content-bundle.py"
              ]
            }
          ]
        },
        {
          "id": "071-download-verify",
          "titleFa": "download staging و verify مستقل",
          "priority": "P0",
          "status": "blocked",
          "automationAllowed": true,
          "dependsOn": [
            "071-disk-store"
          ],
          "readFirst": [
            "docs/LOCAL_CONTENT_RUNTIME_FA.md",
            "docs/adr/0001-content-platform-boundary-fa.md"
          ],
          "allowedPaths": [
            "android/**",
            "design/**",
            "docs/**",
            "scripts/**",
            "harness/**"
          ],
          "acceptance": [
            "network adapter بیرون UI و پشت interface تزریق‌پذیر باشد.",
            "size limit، HTTPS policy، hash، signature، schema و asset index پیش از commit بررسی شوند.",
            "قطع دانلود یا tamper active را تغییر ندهد.",
            "INTERNET permission فقط با ADR و configuration مناسب flavor اضافه شود."
          ],
          "evidenceFiles": [
            "docs/PROGRESS_FA.md",
            "docs/NATIVE_VERIFICATION.json",
            "harness/WORKLOG.md"
          ],
          "gates": [
            {
              "cwd": "android",
              "command": [
                "./gradlew",
                "testDebugUnitTest",
                "lintDebug",
                "--no-daemon"
              ]
            },
            {
              "cwd": ".",
              "command": [
                "python3",
                "scripts/audit-project.py"
              ]
            }
          ]
        },
        {
          "id": "071-activation-recovery",
          "titleFa": "activation اتمیک، rollback و fault injection",
          "priority": "P0",
          "status": "blocked",
          "automationAllowed": true,
          "dependsOn": [
            "071-download-verify"
          ],
          "readFirst": [
            "docs/LOCAL_CONTENT_RUNTIME_FA.md",
            "docs/TEST_STRATEGY_FA.md"
          ],
          "allowedPaths": [
            "android/**",
            "docs/**",
            "scripts/**",
            "harness/**"
          ],
          "acceptance": [
            "crash در هر مرز staging/commit نتیجه تعریف‌شده داشته باشد.",
            "نسخه previous تا اثبات boot نسخه جدید حفظ شود.",
            "rollback دستی و خودکار idempotent باشند.",
            "UI هنگام recover خطای قابل retry نشان دهد و seed همیشه fallback باشد."
          ],
          "evidenceFiles": [
            "docs/PROGRESS_FA.md",
            "docs/NATIVE_VERIFICATION.json",
            "harness/WORKLOG.md"
          ],
          "gates": [
            {
              "cwd": "android",
              "command": [
                "./gradlew",
                "testDebugUnitTest",
                "--no-daemon"
              ]
            },
            {
              "cwd": ".",
              "command": [
                "python3",
                "scripts/test-content-bundle.py"
              ]
            },
            {
              "cwd": ".",
              "command": [
                "python3",
                "scripts/audit-project.py"
              ]
            }
          ]
        }
      ]
    },
    {
      "id": "080",
      "titleFa": "غنی‌سازی، QA و آمادگی انتشار",
      "playbook": "harness/phases/080_QUALITY_RELEASE_FA.md",
      "exitGate": [
        "محتوا و صوت مورد استفاده تأیید انسانی و حقوقی داشته باشند.",
        "ماتریس دستگاه، TalkBack، فونت، TTS و performance اجرا شده باشد.",
        "حریم خصوصی، حساب واقعی، backup/restore و rollback عملیاتی تأیید شوند.",
        "ساخت release فقط پس از درخواست صریح مالک انجام شود."
      ],
      "tasks": [
        {
          "id": "080-content-expansion",
          "titleFa": "گسترش کنترل‌شده محتوا پس از approval",
          "priority": "P1",
          "status": "blocked",
          "automationAllowed": true,
          "dependsOn": [
            "061-educator-review"
          ],
          "readFirst": [
            "docs/LEVEL1_SEQUENCE_FA.md",
            "docs/RESEARCH_FA.md",
            "docs/ACTIVITY_ENGINE_FA.md"
          ],
          "allowedPaths": [
            "design/**",
            "android/**",
            "docs/**",
            "scripts/**",
            "harness/**"
          ],
          "acceptance": [
            "هر درس هدف آموزشی، پیش‌نیاز و معیار پایان روشن داشته باشد.",
            "Segment/PositionalForm فقط با interaction و محرک تأییدشده فعال شوند.",
            "IDهای قدیمی حفظ و migration برای تغییر ساختاری ارائه شود.",
            "content/audio/CMS validatorها و تست renderer پاس شوند."
          ],
          "evidenceFiles": [
            "docs/PROGRESS_FA.md",
            "docs/NATIVE_VERIFICATION.json",
            "harness/WORKLOG.md"
          ],
          "gates": [
            {
              "cwd": ".",
              "command": [
                "python3",
                "scripts/validate-content-contract.py"
              ]
            },
            {
              "cwd": ".",
              "command": [
                "python3",
                "scripts/validate-audio-inventory.py"
              ]
            },
            {
              "cwd": ".",
              "command": [
                "python3",
                "scripts/audit-project.py"
              ]
            }
          ]
        },
        {
          "id": "080-human-audio-rights",
          "titleFa": "ضبط انسانی، رضایت و حقوق استفاده",
          "priority": "P0",
          "status": "human_gate",
          "automationAllowed": false,
          "dependsOn": [
            "061-educator-review"
          ],
          "readFirst": [
            "docs/AUDIO_INVENTORY_FA.md",
            "docs/adr/0002-audio-policy-and-workflow-fa.md"
          ],
          "allowedPaths": [
            "design/**",
            "docs/**",
            "harness/**"
          ],
          "acceptance": [
            "رضایت/مجوز گوینده و دامنه استفاده ثبت شود.",
            "متخصص تلفظ فارسی هر asset را با stable ID تأیید کند.",
            "فایل master در repository یا گزارش عمومی قرار نگیرد."
          ],
          "evidenceFiles": [
            "docs/AUDIO_INVENTORY_FA.md",
            "harness/WORKLOG.md"
          ],
          "gates": [
            {
              "cwd": ".",
              "command": [
                "python3",
                "scripts/validate-audio-inventory.py"
              ]
            },
            {
              "cwd": ".",
              "command": [
                "python3",
                "scripts/validate-audio-delivery.py"
              ]
            }
          ]
        },
        {
          "id": "080-device-accessibility-qa",
          "titleFa": "QA دستگاه، دسترس‌پذیری و عملکرد",
          "priority": "P0",
          "status": "human_gate",
          "automationAllowed": false,
          "dependsOn": [
            "061-native-toolchain",
            "062-responsive-accessibility"
          ],
          "readFirst": [
            "docs/DEVICE_QA_FA.md",
            "docs/TEST_STRATEGY_FA.md",
            "docs/SCREEN_MATRIX_FA.md"
          ],
          "allowedPaths": [
            "android/**",
            "docs/**",
            "harness/**"
          ],
          "acceptance": [
            "عرض‌های هدف، fontScale تا ۱٫۵، RTL و reduced motion روی دستگاه بررسی شوند.",
            "TalkBack، IME، lifecycle صوت، voice موجود/ناموجود و process death بررسی شوند.",
            "startup/jank/memory برای release-like build اندازه‌گیری و ثبت شوند.",
            "Robolectric یا screenshot محلی به‌جای دستگاه گزارش نشود."
          ],
          "evidenceFiles": [
            "docs/DEVICE_QA_FA.md",
            "docs/NATIVE_VERIFICATION.json",
            "harness/WORKLOG.md"
          ],
          "gates": [
            {
              "cwd": ".",
              "command": [
                "python3",
                "scripts/audit-project.py"
              ]
            }
          ]
        },
        {
          "id": "080-account-privacy-operations",
          "titleFa": "حساب واقعی، حریم خصوصی و عملیات",
          "priority": "P1",
          "status": "ready",
          "automationAllowed": true,
          "dependsOn": [
            "061-native-toolchain"
          ],
          "readFirst": [
            "docs/RESEARCH_FA.md",
            "docs/DEVICE_QA_FA.md",
            "docs/adr/0001-content-platform-boundary-fa.md"
          ],
          "allowedPaths": [
            "android/**",
            "docs/**",
            "scripts/**",
            "harness/**"
          ],
          "acceptance": [
            "auth واقعی قرارداد خطا/timeout/rate-limit و محیط mock جدا داشته باشد.",
            "OTP/شماره در storage آموزشی یا log ذخیره نشوند.",
            "سیاست retention، حذف حساب، backup/restore و incident path ثبت شوند.",
            "permission و dependency تازه با ADR و least privilege توجیه شوند."
          ],
          "evidenceFiles": [
            "docs/PROGRESS_FA.md",
            "docs/NATIVE_VERIFICATION.json",
            "harness/WORKLOG.md"
          ],
          "gates": [
            {
              "cwd": "android",
              "command": [
                "./gradlew",
                "testDebugUnitTest",
                "lintDebug",
                "--no-daemon"
              ]
            },
            {
              "cwd": ".",
              "command": [
                "python3",
                "scripts/audit-project.py"
              ]
            }
          ]
        },
        {
          "id": "080-release-readiness",
          "titleFa": "ممیزی نهایی آمادگی انتشار بدون ساخت خودکار بسته",
          "priority": "P0",
          "status": "blocked",
          "automationAllowed": true,
          "dependsOn": [
            "080-human-audio-rights",
            "080-device-accessibility-qa",
            "080-account-privacy-operations",
            "080-child-usability-review"
          ],
          "readFirst": [
            "AGENTS.md",
            "docs/AVA_MASTER_ROADMAP_FA.md",
            "docs/DEVICE_QA_FA.md"
          ],
          "allowedPaths": [
            "android/**",
            "cms/**",
            "design/**",
            "docs/**",
            "scripts/**",
            "harness/**"
          ],
          "acceptance": [
            "تمام blockerها با شاهد واقعی بسته یا صریحاً باز باشند.",
            "وابستگی، secret، permission، license، backup و rollback ممیزی شوند.",
            "نسخه release فقط با درخواست صریح مالک و signing خارج repository ساخته شود.",
            "هیچ درصد مهندسی به‌عنوان اثربخشی آموزشی یا آمادگی فروش معرفی نشود."
          ],
          "evidenceFiles": [
            "docs/PROGRESS_FA.md",
            "docs/NATIVE_VERIFICATION.json",
            "harness/WORKLOG.md"
          ],
          "gates": [
            {
              "cwd": ".",
              "command": [
                "python3",
                "scripts/audit-project.py"
              ]
            },
            {
              "cwd": "cms/payload",
              "command": [
                "pnpm",
                "typecheck"
              ]
            },
            {
              "cwd": "cms/payload",
              "command": [
                "pnpm",
                "test"
              ]
            },
            {
              "cwd": "android",
              "command": [
                "./gradlew",
                "testDebugUnitTest",
                "lintDebug",
                "--no-daemon"
              ]
            }
          ]
        },
        {
          "id": "080-child-usability-review",
          "titleFa": "بازبینی انسانی تجربه یادگیری با کودک و متخصص آموزش",
          "priority": "P0",
          "status": "human_gate",
          "automationAllowed": false,
          "dependsOn": [
            "062-responsive-accessibility",
            "061-educator-review"
          ],
          "readFirst": [
            "AGENTS.md",
            "docs/AVA_MASTER_SOURCE_FA.md",
            "docs/LEARNING_UX_SPEC_FA.md",
            "docs/EDUCATOR_REVIEW_PACK_FA.md",
            "docs/PROJECT_STATE.md"
          ],
          "allowedPaths": [
            "docs/**",
            "harness/**"
          ],
          "acceptance": [
            "دامنه سنی، هدف مشاهده، پروتکل، رضایت و نقش متخصص پیش از آزمون توسط مالک/متخصص تأیید شود.",
            "مشاهده کودک در محیط مناسب و با رضایت/پروتکل مناسب انجام شود؛ داده شخصی غیرضروری ثبت نشود.",
            "فهم prompt، تشخیص اقدام اصلی، خطا/تلاش مجدد، fallback صوت و جهت‌یابی مشاهده و ثبت شوند.",
            "نتیجه به‌صورت مشاهده و محدودیت نمونه گزارش شود؛ تعمیم اثربخشی یا mastery مجاز نیست.",
            "فقط بازبین انسانی می‌تواند این gate را ببندد؛ عامل کدنویسی حق بستن آن را ندارد."
          ],
          "evidenceFiles": [
            "docs/LEARNING_UX_SPEC_FA.md",
            "docs/UX_CONFORMANCE_FA.md",
            "docs/PROJECT_STATE.md",
            "harness/WORKLOG.md"
          ],
          "gates": [
            {
              "cwd": ".",
              "command": [
                "python3",
                "scripts/audit-project.py"
              ]
            },
            {
              "cwd": ".",
              "command": [
                "python3",
                "scripts/harness.py",
                "validate"
              ]
            }
          ]
        }
      ]
    }
  ]
}


## ۲۰۲۶-۱۲-۱۲ — اصلاح ارجاع هارنس پس از CI برنامه اجرایی

- CI run `48976363410` روی commit `5ec30e75d01e2cd41c4642459b9243abf536eaf2` در job Contracts/assets/repository hygiene شکست خورد.
- علت دقیق: task `080-child-usability-review` مسیر `docs/PROJECT_STATE.md` را به‌عنوان readFirst/evidence معرفی کرده بود، درحالی‌که فایل واقعی در ریشه با نام `PROJECT_STATE.md` قرار دارد.
- مسیر به `PROJECT_STATE.md` اصلاح شد؛ هیچ کد محصول یا محتوای canonical تغییر نکرد.
- این commit صرفاً اصلاح خطای مسیر است؛ نتیجهٔ نهایی CI جدید هنوز در زمان ثبت این خط سطر معلوم نیست.


## ۲۰۲۶-۱۲-۱۲ — آغاز task 062-home-learning-path

- Task: `062-home-learning-path`؛ وضعیت `in_progress`.
- Baseline: `302d764fbebcb27adf8470e3f3577cd87e197fe8` روی `main`.
- CI baseline برنامه اجرایی: run `48976436112` موفق؛ Harness ۳۲ task/۶ فاز، audit موفق، Native ۱۵۶ تست/۰ failure/۰ error/۰ skip، lint موفق، Web build موفق و CMS typecheck/tests/build موفق.
- ReadFirst: `AGENTS.md`، master source، learning UX spec، phase 062 playbook، Project Map، HomeScreen، Progression، Models و JourneyUiTest.
- Read-in-code: `AvaState.content` دارای `ContentSnapshot.levels` و hierarchy واقعی Level/Unit/Lesson است؛ `HomeScreen` فعلی lessonها را به‌صورت flat و offset یکی‌درمیان نشان می‌دهد؛ `pathNodes` منطق current/done/locked را از ترتیب flat lessons مشتق می‌کند.
- Seed فعلی فقط ۳ واحد و ۶ درس دارد؛ ۱۰ واحد/۴۴ درس برنامه توسعه‌اند و نباید به‌صورت محتوای ساختگی نمایش داده شوند. پیاده‌سازی باید با hierarchy موجود scale شود و تعداد فعلی را صادقانه نشان دهد.
- Planned: گروه‌بندی unit-based، باز بودن واحد جاری، جمع‌شدن واحدهای تکمیل‌شده با امکان بازکردن، و نمایش خلاصه/قفل برای واحدهای آینده؛ حفظ stable IDs، unlock/resume و progress.
- No product code changed yet; implementation and tests are in progress.


## ۲۰۲۶-۱۲-۱۲ — پیاده‌سازی مسیر یادگیری گروه‌بندی‌شده (در انتظار CI)

- Task `062-home-learning-path`: `in_progress`.
- Baseline: `46a556faf1854ffb2735aad3bb4c803e084da86f`.
- Changed: `HomeScreen.kt` اکنون Level/Unit/lesson را به گروه‌های واحدی تبدیل می‌کند؛ واحد جاری باز است، واحدهای کامل جمع می‌شوند و با لمس قابل بازشدن‌اند، واحدهای آینده فقط خلاصه قفل‌شده دارند؛ lessonهای داخل واحد جاری/بازشده با وضعیت current/done/locked نمایش داده می‌شوند.
- Added pure helper `unitPathNodes` در `Progression.kt` برای حفظ ترتیب hierarchy، شمارش درس‌های کامل و تعیین state واحد بر اساس اولین درس ناتمام.
- Added unit tests برای ترتیب hierarchy، current/locked/done، تکمیل خارج از ترتیب، شمارنده و ورودی خالی.
- Added Journey UI test برای گروه‌بندی سه واحد فعلی، جمع‌شدن واحد اول پس از تکمیل درس‌هایش و بازکردن دوباره آن.
- Scope preserved: هیچ lesson/task ID، content JSON، schema، unlock/resume reducer، artwork یا محتوای پیشنهادی تغییر نکرد.
- Seed فعلی همچنان ۳ واحد/۶ درس است؛ ۱۰ واحد/۴۴ درس تا زمان ورود محتوای canonical واقعی به‌صورت ساختگی نمایش داده نمی‌شود.
- Resource sync/audit/Gradle tests/lint برای این commit هنوز اجرا نشده‌اند؛ CI بعد از push معیار تأیید است.


## ۲۰۲۶-۱۲-۱۲ — اصلاح خطاهای CI در task 062-home-learning-path

- CI run `48977194538` روی commit `ee3b330da4759bf92e09f1fca1e125430e02b4e9` شکست خورد.
- Repository audit: `check-docs.py` اختلاف snapshot داشت؛ `PROJECT_STATE.md` عدد ۱۵۶ را ثبت کرده بود، اما سورس پس از افزودن ProgressionTest و JourneyUiTest دارای ۱۵۸ annotation بود.
- Native compile: `HomeScreen.kt:94` تابع Composable `txt()` داخل lambda غیر-Composable مربوط به `Modifier.semantics` فراخوانی شده بود.
- اصلاح: شمار سورس در `PROJECT_STATE.md` به ۱۵۸ به‌روزرسانی شد؛ state labelهای دسترس‌پذیری پیش از lambda محاسبه می‌شوند و فقط مقدار string داخل semantics قرار می‌گیرد.
- Native tests در run شکست‌خورده اجرا نشدند؛ هنوز هیچ pass برای ۱۵۸ تست ادعا نمی‌شود. اجرای مجدد CI لازم است.


## ۲۰۲۶-۱۲-۱۲ — اصلاح رندر درس‌های داخل واحد

- CI run `48977365029` روی commit `d82de9f1319ab4fe9969bef15598d11ddce4a114` compile موفق داشت؛ ۱۵۸ تست اجرا شد و فقط Journey تازه در خط ۸۴ شکست خورد، چون lesson row زیر header واحد پیدا نشد.
- علت رندر: children از grouping فهرست تخت `s.lessons` با `lesson.unitId` lookup می‌شدند؛ UI اکنون lessonهای همان `UnitNode.lessons` را با stable lesson ID به `PathNode` نگاشت می‌کند. ترتیب canonical واحد حفظ می‌شود و lookup به یکسان‌بودن کلید group متکی نیست.
- این اصلاح صرفاً presentation lookup است؛ hierarchy، unlock، progress و stable IDs دست‌نخورده‌اند.
- اجرای مجدد Journey/Native tests و audit در CI بعدی لازم است.


## ۲۰۲۶-۱۲-۱۲ — اصلاح semantics ردیف درس در Home

- CI run `48977566802` روی commit `bd4e2da17bff3c833ea0b404c301191f2f59f4d5` نشان داد pure unit tests و compile موفق‌اند، اما Journey UI test در line 84 همچنان عنوان درس را در semantics پیدا نمی‌کند.
- علت: `contentDescription` سفارشی روی parent با `mergeDescendants=true` متن فرزند را از text semantics قابل جست‌وجو/اعلان جایگزین می‌کرد.
- اصلاح: contentDescription سفارشی حذف شد؛ متن عنوان درس و status از Textهای واقعی خوانده می‌شوند و فقط `stateDescription` روی Surface افزوده می‌شود.
- CI مجدد لازم است؛ این task هنوز completed نیست.


## ۲۰۲۶-۱۲-۱۲ — تثبیت semantics و تست‌های مسیر Home

- CI run `48977761006` روی commit `8308062865784ec67c4cf34649e6d1d75dc874cd`:
  - audit/repository hygiene موفق.
  - Native: ۱۵۸ تست اجرا شد؛ دو شکست.
  - Journey شکست در line 84 به علت duplicate text: عنوان درس جاری هم در hero و هم در row مسیر نمایش داده می‌شود؛ تست به‌اشتباه `onNodeWithText` یکتا فرض کرده بود.
  - NativeUiTest شکست در line 55 چون حذف contentDescription سفارشی، semantics قفل‌شدهٔ قبلی را حذف کرده بود.
- اصلاح: label دسترس‌پذیری ردیف اکنون عنوان درس + وضعیت را اعلام می‌کند؛ NativeUiTest با label دقیق جدید هم‌راستا شد. Journey برای عنوان تکراری hero/row از `onAllNodesWithText` و count دقیق استفاده می‌کند.
- این تغییر semantics را حفظ و معنادارتر می‌کند؛ CI مجدد برای تأیید لازم است.


## ۲۰۲۶-۱۲-۱۲ — تکمیل task 062-home-learning-path

- Task `062-home-learning-path`: completed.
- Final implementation commit: `e2e78efe844d98363e3ab4a21cb733d394ba4365`.
- CI run `48978118187`: all 4 jobs success; Native ۱۵۸ tests, ۰ failures, ۰ errors, ۰ skipped; lintDebug success; resource sync/audit/Harness success; Web build and Payload CMS typecheck/tests/build success.
- `HomeScreen.kt`: unit-based path from `ContentSnapshot.levels`; current unit expanded; completed units collapsed but expandable; future units summarized/locked; lesson rows preserve current/done/locked states and accessibility labels.
- `Progression.kt`: added `unitPathNodes` with hierarchy order and unit progress.
- Tests: added unit-path progression test and end-to-end Home Journey covering current/future/completed unit behavior; total Native tests now ۱۵۸.
- No canonical content, IDs, schema, unlock/resume logic, reducer, artwork, permissions or network behavior changed.
- Current canonical seed remains ۳ units/۶ lessons/۱۷ activities; ۱۰ units/۴۴ lessons are not fabricated.
- Next task `062-lesson-details`: ready.
- Real-device/TalkBack QA and child usability review remain human gates.


## ۲۰۲۶-۱۲-۱۲ — آغاز task 062-lesson-details

- Task: `062-lesson-details`؛ وضعیت `in_progress`.
- Baseline: `f15c2ebf46e5b0e5f1adf0df00f8c13ed5691831` روی `main`.
- CI baseline: run `48978727628` روی commit `f15c2ebf46e5b0e5f1adf0df00f8c13ed5691831` موفق؛ ۱۵۸ Native tests، صفر failure/error/skip، lint و هر چهار job workflow موفق.
- ReadFirst: AGENTS، master source، learning UX spec، phase 062 playbook، lesson/activity specs، LessonScreens و Components.
- Finding: `LessonDetailsScreen` هم خلاصه تعداد/نوع فعالیت را نشان می‌دهد و هم target واقعی هر task را در کارت‌های preview تکرار می‌کند؛ این target preview پاسخ/محرک فعالیت را پیش از شروع آشکار و صفحه را در عرض کم شلوغ می‌کند.
- Scope: حذف preview targetهای task؛ حفظ عنوان، هدف درس، تعداد و تنوع فعالیت، وضعیت resume/replay و CTA اصلی. فقط layout محلی LessonDetails در width/height/fontScale compact تنظیم می‌شود.
- No lesson/task IDs, content JSON, schema, reducer, audio, route, artwork or authentication logic changes.
- Tests and CI gates pending.


## ۲۰۲۶-۱۲-۱۲ — پیاده‌سازی LessonDetails بدون target preview (در انتظار CI)

- Task `062-lesson-details`: `in_progress`.
- Baseline: `1c63788927a5964f2307084807c9b805aaf4e8c7`.
- `LessonDetailsScreen`: preview هدف هر task و ردیف کارت‌های target حذف شد؛ عنوان/هدف درس، تعداد فعالیت، خلاصهٔ دیدن/شنیدن/ساختن، وضعیت resume/replay و CTA اصلی باقی ماندند.
- Compact layout اکنون width<360dp، height<640dp یا fontScale>1.15 را لحاظ می‌کند.
- NativeUiTest نام regression را به «خلاصه فعالیت بدون افشای target» تغییر داد و برای همهٔ targetهای درس assertDoesNotExist اضافه کرد؛ viewport=320×560dp و fontScale=1.3.
- هیچ محتوا، شناسه، schema، reducer، artwork یا route تغییر نکرد.
- Resource sync، audit، Native tests و lint هنوز باید روی commit اجرا شوند.


## ۲۰۲۶-۱۲-۱۲ — تکمیل task 062-lesson-details

- Task `062-lesson-details`: completed.
- Commit: `e970a8758da26721caed810c3b75a23f37a495c4`.
- CI run `48979217568`: all 4 jobs success; Native ۱۵۸ tests, ۰ failures, ۰ errors, ۰ skipped; lintDebug success; resource sync/audit/Harness success; Web build and Payload CMS typecheck/tests/build success.
- `LessonDetailsScreen`: target preview row and preview heading removed; lesson title/goal, activity count/type summary, resume/replay state and primary CTA retained.
- Compact layout uses width<360dp, height<640dp or fontScale>1.15.
- NativeUiTest compact 320×560dp/fontScale=1.3 verifies all lesson task targets are absent before starting.
- No content/schema/ID/reducer/route/artwork/auth behavior changed.
- Next task `062-learning-shell`: ready.
- Real-device/TalkBack and child usability QA remain human gates.


## ۲۰۲۶-۱۲-۱۲ — آغاز task 062-learning-shell

- Task: `062-learning-shell`؛ وضعیت `in_progress`.
- Baseline: `d3540c2ee06514627d8af21bb5c7f32977038192` روی `main`.
- ReadFirst: AGENTS، master source، learning UX spec، phase 062 playbook، activity engine spec، LessonScreens، Components، AvaApp و Exercise.
- Read-in-code: Question screen already has a fixed footer (content-only scroll), header, textual progress + progress bar, polite live-region feedback, check/next/skip states; `AvaViewModel.back()` confirms before leaving an unfinished lesson and MainActivity wires system BackHandler. Existing ViewModel test covers confirm-and-resume.
- Gaps: Result compact breakpoint omits width; no explicit 320×560dp/fontScale=1.5 shell test; canceling ExitLesson confirmation has no direct regression test.
- Planned: include width in Result compact mode; add a compact large-text shell test and cancel-exit preservation test. Avoid unnecessary renderer/reducer refactor because the existing shell structure already meets the fixed-footer ordering.
- No reducer/session/back implementation change planned unless tests expose a defect.


## ۲۰۲۶-۱۲-۱۲ — سخت‌سازی پوسته درس (در انتظار CI)

- Task `062-learning-shell`: `in_progress`.
- `LessonResultScreen` اکنون compact breakpoint مشترک width<360dp، height<640dp یا fontScale>1.15 را لحاظ می‌کند.
- `WidthsUiTest` امکان fontScale واقعی را می‌پذیرد و regression در ۳۲۰×۵۶۰dp/fontScale=1.5 اضافه شد؛ عنوان، stimulus و CTA ثابتِ footer بررسی می‌شوند.
- `AvaViewModelTest` تست لغو ExitLesson را اضافه کرد؛ dialog بسته می‌شود و route، exercise index، task جاری و persisted activeIndex حفظ می‌شوند.
- سؤال فعلی از قبل content-only scroll، footer ثابت، progress متن/نوار، feedback polite live region، skip gate و system/header back confirmation داشت؛ reducer و session logic عمداً بازنویسی نشدند.
- Native tests/lint/audit برای commit جدید هنوز اجرا نشده‌اند.

## ۲۰۲۶-۱۲-۱۲ — خروج امن و واضح از تمرین آوا

- Task: `062-learning-shell` روی `main`؛ baseline: `d8f1c12`. وضعیت تا دریافت خروجی Native همچنان `in_progress`.
- در کد، دکمهٔ پررنگ «بله، ادامه بده» در عمل از درس خارج می‌کرد. اکنون دکمهٔ پررنگ ۷۲dp «ادامهٔ تمرین» است و بستن دیالوگ همان سؤال را نگه می‌دارد؛ خروج با دکمهٔ فرعی ۶۴dp «بازگشت به باغ» یا «مرور» انجام می‌شود. رفتار reset/logout و ذخیرهٔ جلسه تغییر نکرد.
- تصمیم طراحی: برگشت نباید کودک را بی‌دلیل از تمرین جدا کند. [Android Compose Semantics](https://developer.android.com/develop/ui/compose/accessibility/semantics) مبنای کنترل نام قابل خواندن کنش‌هاست؛ [چارچوب یادگیری در اپ‌های آموزشی](https://doi.org/10.1177/1529100615569721) پشتوانهٔ کاهش حواس‌پرتی در مسیر هدف آموزشی است، نه شاهد اثربخشی آوا.
- یک تست Compose فارسی RTL در عرض ۳۲۰dp و fontScale=1.3 هر دو مسیر را می‌سنجد. `harness.py validate/status/next`، بررسی sync، ممیزی مخزن و `git diff --check` اجرا شدند و موفق بودند.
- `harness.py run-gates 062-learning-shell`: sync و audit موفق؛ Gradle Wrapper پیش از اجرا با `Network is unreachable` در دانلود Gradle 9.7.0 متوقف شد. Native tests و lint محلی اجرا نشدند؛ نتیجهٔ CI همین تغییر جداگانه بررسی می‌شود.


## تکمیل پوستهٔ درس — ۲۰۲۶-۱۲-۱۳

- `062-learning-shell` بر پایهٔ [CI 49029390918](https://github.com/MehdiGhouryani/AVA/actions/runs/49029390918) روی `3122494` بسته شد: sync، audit/Harness، Native (۱۶۱ تست، صفر شکست/خطا/skip)، lint، build وب و گیت CMS موفق.
- آزمون‌های پوسته شامل فضای کوچک و متن بزرگ، ادامهٔ همان سؤال پس از لغو خروج، بازگشت صریح به باغ و مسیر معمول پاسخ/بازخورد هستند. این شواهد CI جای QA دستگاه/TalkBack یا مشاهدهٔ کودک نیستند.
- `062-visual-choice-renderers` پس از باز شدن وابستگی آماده است؛ هیچ گیت انسانی تغییر نکرد.

## ۲۰۲۶-۱۲-۱۳ — بازی دیداری تشخیص نشانه و نقطه

- Task `062-visual-choice-renderers` در `main`، baseline `9d88618`؛ بعد از CI همین برش بسته شود.
- DotFamily نمونه و سه انتخاب را با نویسهٔ واقعی فارسی و اندازهٔ یکسان ۴۸sp نشان می‌دهد؛ رنگ جواب را رمزگذاری نمی‌کند. در عرض کم یا متن بزرگ، کارت‌ها زیر هم می‌آیند. Recognize تک‌نویسه گزینهٔ بزرگ‌تر دارد؛ حداقل ارتفاع کارت‌های انتخاب ۶۴dp است.
- [آزمایش پردازش شباهت نویسه در فارسی](https://doi.org/10.1017/langcog.2026.10095) نشان داد شباهت در نقطه‌ها روی تشخیص واژه اثر کوچک اما قابل‌اتکا دارد. این شاهد مستقیماً دربارهٔ یادگیری کودکان ۴–۷ ساله نیست. [Compose accessibility](https://developer.android.com/develop/ui/compose/accessibility/api-defaults) مبنای انتخاب یک‌پارچهٔ کارت است. ترتیب آموزشی و distractorهای موجود عمداً تغییر نکردند و همچنان به بازبینی متخصص نیاز دارند.
- آزمون Compose از درس canonical «راز نقطه‌ها» در RTL، ۳۲۰×۵۶۰dp و fontScale=1.5: سه گزینهٔ مستقل، انتخاب قابل لمس، دو خطا، نمایش رد کردن، اصلاح پاسخ، بازخورد موفق و ادامه بدون صوت. هیچ دستکاری در محتوا، reducer، صدا یا مرحلهٔ منتشرشده انجام نشد.
- sync، audit/Harness و تست قرارداد activity (۷/۷) پاس شدند. Native و lint محلی به علت `Network is unreachable` در دانلود Gradle اجرا نشدند؛ منتظر CI همین کامیت.


## تأیید بازی دیداری نشانه‌ها و نقطه‌ها — ۲۰۲۶-۱۲-۱۳

- `062-visual-choice-renderers` با [CI 49074564592](https://github.com/MehdiGhouryani/AVA/actions/runs/49074564592) روی `a8183b7` بسته شد: هر ۴ job موفق، ۱۶۲ تست Native و lint سبز، ۰ خطا/شکست/skip.
- تست درس واقعی «راز نقطه‌ها»، رابط RTL و ۳۲۰×۵۶۰dp با متن ۱٫۵ را پوشش داد: انتخاب، دو پاسخ نادرست، پیشنهاد رد کردن، اصلاح پاسخ و ادامه بدون صوت.
- گیت متخصص برای محتوا، بازی‌های شنیداری و ساخت واژه تغییری نکرد. هیچ APK/AAB ساخته نشد و QA گوشی یا اثربخشی آموزشی ادعا نمی‌شود.

## ۲۰۲۶-۱۲-۱۳ — حذف شماره از وضعیت قابل بازیابی ورود

- Task `080-account-privacy-operations` روی `main`؛ مبنا `c53aa02`؛ این برش فقط حریم خصوصی ورود آزمایشی است. حساب/پیامک واقعی و تنظیمات شبکه هنوز فعال نشده‌اند.
- در کد، شمارهٔ ورودی در `SavedStateHandle` ثبت می‌شد. [راهنمای Android](https://developer.android.com/topic/libraries/architecture/saving-states) تفکیک می‌کند که ViewModel تغییر چیدمان را در حافظه تحمل می‌کند ولی saved state برای بازیابی پس از مرگ process است. شماره و کد نباید در مسیر بازیابی system state باشند. کلید قدیمی شماره پاک می‌شود؛ شماره فقط در جریان زندهٔ ورود برای «ویرایش شماره» حفظ می‌شود و با خروج از آن پاک می‌شود.
- کد موفق در mock یک‌بارمصرف است و بعد از پذیرش، شماره و challenge نگهداری‌شده در حافظهٔ شبیه‌ساز ورود پاک می‌شوند. DataStore یادگیری و رفتار موفقیت/Back دست‌نخورده‌اند.
- دو تست موجود گسترش یافتند: پاک‌سازی legacy، ثبت‌نشدن شماره/کد، حفظ ویرایش شماره و خالی‌شدن پس از ورود؛ استفادهٔ دوباره از challenge پذیرفته‌شده رد می‌شود.
- اعتبارسنجی هارنس و audit کامل محلی پاس شدند. گیت Native در دانلود Gradle 9.7.0 با `Network is unreachable` متوقف شد؛ Native/lint همین تغییر باید در CI تأیید شوند.

## ۲۰۲۶-۱۲-۱۳ — جلوگیری صریح از انتقال DataStore

- Task `080-account-privacy-operations`؛ CI قبلی [49079732091](https://github.com/MehdiGhouryani/AVA/actions/runs/49079732091) روی `da43cf8` ورود آزمایشی را با ۱۶۲ تست، صفر شکست/خطا/skip و lint موفق تأیید کرد.
- قاعدهٔ مستقل `file/datastore` کنار `root` به هر دو مسیر cloud-backup و device-transfer اضافه شد و audit حذف هرکدام یا تغییر تنظیم manifest را رد می‌کند. [راهنمای Android برای Auto Backup](https://developer.android.com/identity/data/autobackup) مبنای این تفکیک دامنه است.
- راهنمای نگهداری محلی، پاک‌کردن داده، عدم تضمین بازیابی و گزارش رخداد بدون دادهٔ کودک اضافه شد. محیط واقعی ورود/شبکه، QA گوشی و تصمیم دربارهٔ حساب باز می‌مانند.
- ممیزی کامل محلی موفق و آزمایش منفی انجام شد: حذف موقت استثنای DataStore از انتقال دستگاه خطای مورد انتظار را داد؛ فایل بازیابی‌شده بدون خطای diff است. Android Gradle محلی پیش از تست به‌دلیل شبکه متوقف شد؛ نتیجهٔ CI این برش و QA انتقال واقعی هنوز بازند.

## ۲۰۲۶-۱۲-۱۳ — ثبت CI حریم خصوصی و گیت‌های باز

- [CI 49082373923](https://github.com/MehdiGhouryani/AVA/actions/runs/49082373923) روی `ded6864` هر چهار job را گذراند؛ ۱۶۲ تست، صفر شکست/خطا/skip و lint موفق. این نتیجه فقط کد و ممیزی است و انتقال روی گوشی واقعی را تأیید نمی‌کند.
- بخش محلی `080-account-privacy-operations` تأیید شد؛ task کامل نیست و وضعیت آن تا تصمیم مالک دربارهٔ حساب واقعی و مجوز/طراحی جداگانه blocked می‌ماند. هیچ SMS، permission یا وابستگی جدیدی وارد نشد.
- گیت قابل اقدام برای UX: متخصص فارسی بستهٔ موجود را با ID، تصمیم و توضیح کامل کند. صدای انسانی، دسترس‌پذیری واقعی و مشاهدهٔ کودک همچنان مستقل‌اند. گیت آموزشی یا انتشار تغییر نکرد.
