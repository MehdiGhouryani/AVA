undefined

---

## بازبینی مجدد روی main — ۲۰۲۶-۱۲-۱۲

**Baseline:** `c9bf3f4f6789305e4fe63fa34bee84d980d65668`؛ روش: read-in-code از HomeScreen.kt، LessonScreens.kt، PracticeScreen.kt، AvaApp.kt، AvaTheme.kt، AvaViewModel.kt، Progression.kt و Models.kt. هیچ Compose build یا QA دستگاه در این بازبینی اجرا نشده است.

| موضوع | مشاهده از سورس فعلی | نتیجه |
|---|---|---|
| یک اقدام اصلی | LessonDetails و Lesson footer بین start/check/next جابه‌جا می‌شوند | در کد رعایت شده؛ visual QA لازم |
| مسیر یادگیری | node جاری ۷۲dp، done/locked حدود ۴۸dp؛ همهٔ درس‌ها به node تبدیل می‌شوند | برای ۶ درس فعلی قابل فهم؛ برای ۴۴ درس باید به واحدها گروه‌بندی شود |
| lesson preview | LessonDetails target هر فعالیت را در ردیف کارت‌ها نشان می‌دهد | در عرض کم فشرده و پاسخ‌نما؛ خلاصه نوع فعالیت جایگزین شود |
| activity feedback | feedback متنی، آیکون/رنگ و live region دارد | ساختار پایه مناسب؛ TalkBack/device test لازم |
| Listen | replay و writtenFallback وجود دارد | fallback مثبت؛ prompt عمومی با Initial/Final سازگار نیست |
| Blend/BuildWord | هر دو TargetCard آشکار و TokenBuild دارند | چینش نوشتاری است، نه blending واجی |
| Practice planner | حداکثر ۵ task؛ ابتدا تا ۲ mistake و سپس یک مورد از هر خانواده و تکمیل با taskهای قبلی | مرور کوتاه است؛ spaced repetition/mastery نیست |
| Learned review | learnedTaskKeys همه taskهای lessonهای completed را می‌آورد و ممکن است skip را هم شامل کند | label «آموخته‌ها» بیش از شواهد ادعا می‌کند |
| Completion | skip پس از دو خطا task را جلو می‌برد؛ progress model وضعیت skipped جدا ندارد | متن نتیجه نباید mastery یا حل مستقل همه فعالیت‌ها را ادعا کند |
| artwork | assetRefs در Task renderer مصرف نمی‌شود | task-level image فعلاً بی‌اثر است |
| responsive | Home عمدتاً width/fontScale؛ Details/Practice/Result height/fontScale؛ LessonQuestion هر سه | breakpointها یکپارچه نیستند |
| reduced motion | system animator scale و setting درون‌برنامه در کد وجود دارد | read-in-code؛ نیازمند آزمون دستگاه |
| RTL/accessibility | LayoutDirection و semantics در اجزای اصلی دیده می‌شود | TalkBack/focus order و fontScale نیازمند آزمون واقعی |
| Match | validator انتشار را مسدود می‌کند | تا QA واقعی استفاده نشود |
| Find/Bubble | Find tile متنی است؛ Bubble حرکت bob دارد و reduced motion دارد | فقط با هدف آموزشی مشخص استفاده شوند؛ scene art در renderer نیست |

### موارد نیازمند اصلاح

1. مسیر Home برای ۴۴ درس باید واحدمحور و جمع‌شونده باشد.
2. targetهای هر task از preview LessonDetails حذف یا به summary نوع فعالیت تبدیل شوند.
3. promptهای InitialSound/FinalSound جداگانه طراحی شوند.
4. «آموخته‌ها» در Practice به «بازی‌های مرحله‌های قبلی» تغییر کند.
5. summary نتیجه، completed و skipped را یکی فرض نکند؛ در صورت نیاز مدل progress توسعه یابد.
6. breakpoint واحد در Home، Details، Practice، Result و Lesson اعمال شود.
7. assetRefs تا پیاده‌سازی renderer، در content جدید استفاده نشوند.
8. Match/Segment/PositionalForm تا تکمیل renderer و QA از release خارج بمانند.

**وضعیت شواهد:** تمام ردیف‌های بالا read-in-code هستند؛ هیچ‌کدام به‌تنهایی اثبات رفتار روی دستگاه یا usability کودک نیستند.
