# راهنمای توسعه AVA
از [وضعیت واقعی](PROGRESS_FA.md)، سپس [نقشه راه](AVA_MASTER_ROADMAP_FA.md) و [راهنمای ساخت](../android/README.md) شروع کنید.

| سند | کاربرد |
|---|---|
| AVA_MASTER_SOURCE_FA.md | مرجع مادر محصول، پژوهش، curriculum، UX/UI، معماری، hygiene و اجرای صفر تا صد |
| PERSIAN_LITERACY_RESEARCH_FA.md | پژوهش سوادآموزی فارسی، منابع اولیه و ممیزی علمی/آموزشی طرح ۱۰ واحدی |
| LESSON_ACTIVITY_SPECS_FA.md | مشخصات هدف، پیش‌نیاز، تعامل، distractor، صوت، fallback و معیار پایان برای ۴۴ درس/۱۶۷ فعالیت |
| LEARNING_UX_SPEC_FA.md | UX/UI مسیر یادگیری، wireframe صفحه‌ها، stateها و تعامل کودک |
| IMPLEMENTATION_EXECUTION_PLAN_FA.md | برش‌های اجرایی، dependency، acceptance، gateها و human review از UX تا QA |
| ../README.md | معرفی مخزن، معماری و راه‌اندازی سریع |
| AVA_MASTER_ROADMAP_FA.md | دامنه، فازها و دروازه‌های تکمیل |
| PAGE_DESIGN_PLAN_FA.md | ممیزی تصاویر، مشخصات صفحه‌به‌صفحه و ترتیب تکمیل |
| SCREEN_MATRIX_FA.md | تمام مقصدها، رفتار و مرجع ظاهر |
| RESEARCH_FA.md | پژوهش اولیه و تصمیم‌های اجرایی |
| SKILLS.md | منابع pinned، روش استفاده و تقدم قواعد AVA |
| PROJECT_MAP_FA.md | ساختار منابع، داده، ذخیره، state و UI |
| REPOSITORY_HYGIENE_AUDIT_FA.md | ممیزی ساختار مخزن، موارد قابل حفظ و برنامهٔ پاک‌سازی مرحله‌ای |
| NATIVE_VERIFICATION.json | نتایج واقعی همین بازسازی، هش و وضعیت آزمون دستگاه |
| DEVICE_QA_FA.md | چک‌لیست باز دستگاه و انتشار |
| TEST_STRATEGY_FA.md | لایه‌های آزمون، ماتریس UI و قواعد شواهد |
| REBUILD_CONTEXT_FA.md | تصمیم‌های بازیابی‌شده از گفت‌وگو و مرز بازسازی |
| AUDIO_INVENTORY_FA.md | پوشش صوت فعلی، سیاست fallback و گیت ضبط/تأیید |
| CONTENT_CONTRACT_FA.md | content v3، release manifest، migration و TaskProgress |
| LOCAL_CONTENT_RUNTIME_FA.md | bundle محلی، staging، activation، rollback و منبع UI |
| ACTIVITY_ENGINE_FA.md | registry نه‌نوعی، reducer/session snapshot و قرارداد صوت تزریق‌پذیر |
| LEVEL1_SEQUENCE_FA.md | ترتیب آموزشی سطح ۱، برش تازه و گیت بازبینی متخصص |
| CMS_SPIKE_FA.md | مقایسه CMS، قرارداد export و وضعیت prototype |
| adr/0001-content-platform-boundary-fa.md | مرز CMS خصوصی، release و منبع محلی اپ |
| adr/0002-audio-policy-and-workflow-fa.md | سیاست صوت انسانی و workflow آینده ادمین |
| adr/0003-cms-technology-spike-fa.md | انتخاب مشروط Payload برای prototype و معیار production |
| adr/0004-content-delivery-v1-bundled-fa.md | پیشنهاد تحویل bundle محتوا و صوت در نسخهٔ ۱؛ منتظر تأیید مالک |
| ../ZCODE.md | نقطه ورود coding agentها و هارنس ادامه پروژه |
| ../harness/roadmap.json | ترتیب ماشین‌خوان taskها، dependency، scope و gate |
| ../harness/phases/062_ENTRY_AUTH_UI_FA.md | معیارهای اجرایی مستقل بازطراحی Onboarding، Phone و OTP |
| ../harness/ZCODE_SYSTEM_PROMPT_FA.md | دستور ثابت و محدودیت‌های عامل خودکار |
| READINESS_REVIEW_FA.md | بازبینی تا این مرحله: یافته‌ها، ماتریس شواهد، ریسک‌ها و چک‌لیست ادامه |
| COMPLETION_PLAN_FA.md | برنامهٔ تکمیل: فهرست صفحه‌ها، زیرساخت محتوا و ترتیب (اول صفحه‌ها، بعد محتوا) |
| EXECUTION_PHASES_FA.md | فازبندی اجرایی با قدم، گیت و ریسک؛ ترتیب کار از پایه تا انتشار |
| V1_PHASING_FA.md | فازبندی دقیق نسخهٔ پایدار v1 داخل فازهای موجود؛ گام‌های v1-1 تا v1-8، مسیر بحرانی و تنها ویرایش ساختاری |
| UX_CONFORMANCE_FA.md | ماتریس انطباق UX کودک (P2.1): ۱۴ قاعده، شکاف‌ها و برش‌بندی اصلاح |
| EDUCATOR_REVIEW_PACK_FA.md | فرم بازبینی برای متخصص آموزش: همهٔ فعالیت‌ها، قصه‌ها و صوت‌های فعلی (تولیدشده با `scripts/export-educator-pack.py`) |
| CURRICULUM_BLUEPRINT_FA.md | پیش‌نویس طرح سطح ۱ (۱۰ واحد)، تأییدنشده و در انتظار متخصص |
| ../PROJECT_STATE.md | وضعیت و تصمیم‌های جاری برای عامل‌های کدنویسی |
| ../CLAUDE.md | نقطه ورود Claude؛ اشاره به AGENTS.md و هارنس |
| FINAL_DELIVERY_FA.md | مسیر canonical سورس و فرمان رسمی build/verify APK |
| design/AVA_UX_DISCOVERY.md | سند Discovery فاز ۰۶۲: ممیزی صفحه‌به‌صفحه، الگوبرداری، توکن‌های پیشنهادی و نقشه راه بازطراحی |
| design/AVA_DESIGN_SYSTEM.md | دیزاین‌سیستم R01: توکن‌های رنگ/تایپ/فاصله/شکل/حرکت، کاتالوگ کامپوننت پایه و راهنمای مهاجرت |
| design/UI_UX_BACKLOG_NON_LESSON_FA.md | inventory صد‌موردی رابط پیرامونی، artwork و وضعیت هر خروجی UI/UX |

`docs/history/web-prototype/` آرشیو README، Design Brief و prompt اولیهٔ Google AI Studio/React است؛ صرفاً برای تاریخچه حفظ شده و مبنای توسعهٔ جاری نیست. `reference/` فقط برای مقایسه است و داخل UI رندر نمی‌شود. محصول Native در `android/` است.
