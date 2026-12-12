# فاز ۰۶۰ — مبنای یکپارچه‌سازی، پژوهش آموزشی و طراحی AVA

## هدف
ساخت یک مسیر واحد و قابل اجرا برای تکمیل AVA: مرجع مادر، پژوهش سوادآموزی فارسی، مشخصات درس/فعالیت، UX آموزشی، پاک‌سازی کنترل‌شده و برنامه برش‌های پیاده‌سازی.

## ترتیب taskها
1. 060-master-source — سند مادر و هم‌ترازی منابع.
2. 060-curriculum-research — پژوهش اولیه و بازبینی طرح.
3. 060-curriculum-specs — مشخصات کامل درس و فعالیت.
4. 060-learning-ux — UX/UI و تعامل کودک.
5. 060-repository-hygiene — ممیزی مصرف/تولید و پاک‌سازی امن.
6. 060-implementation-plan — برش‌بندی پیاده‌سازی و gateها.

Roadmap ماشین‌خوان مرجع وضعیت و dependency است؛ این playbook وضعیت task را جایگزین نمی‌کند.

## قواعد مشترک
- قرارداد AGENTS.md مقدم است.
- در هر چرخه فقط یک task اجرا شود.
- فقط allowedPaths همان task تغییر کند.
- approvedForRelease=false تا تأیید انسانی حفظ شود.
- هر ادعای آموزشی باید به منبع اولیه با محدودیت‌هایش متصل شود یا design judgement برچسب بخورد.
- وجود یک activity kind یا طرح بصری، اثبات آمادگی renderer یا اثربخشی آموزشی نیست.
- هیچ ID پایدار، route، permission، dependency یا schema خارج scope تغییر نکند.
- حذف فایل نیازمند اثبات نبود مصرف‌کننده، نقش generator، نیاز تاریخی و اثر بر audit است.
- generated files فقط با generator رسمی تغییر کنند.
- تست اجرا‌نشده یا QA دستگاه انسانی به‌عنوان passed ثبت نشود.

## دستور task اول: 060-master-source
### محدوده
- ایجاد docs/AVA_MASTER_SOURCE_FA.md.
- ثبت baseline واقعی از main و لینک CI.
- تعریف سلسله‌مراتب منابع، شواهد، اصول آموزشی، UX، معماری، hygiene، task map و گیت‌های انسانی.
- افزودن ارجاع در docs/README.md.
- به‌روزرسانی snapshot در PROJECT_STATE.md.
- افزودن همین فاز و taskهای بعدی به harness/roadmap.json.
- ثبت فقط کار واقعی در harness/WORKLOG.md.

### خارج از محدوده
- تغییر design/content.fa.json یا شناسه‌های موجود.
- تغییر کد Native، CMS، schema یا generator.
- حذف یا جابه‌جایی فایل.
- اعلام تأیید آموزشی یا حقوق صوت.
- ساخت APK/AAB یا release.

### پذیرش
- سند مادر از وضعیت واقعی و commit مشخص استفاده کند.
- شواهد پژوهشی، proposal، design judgement و human gate جدا باشند.
- منابع تخصصی canonical حفظ و لینک شوند.
- taskها dependency، allowedPaths و gate معتبر داشته باشند.
- Harness و audit در CI یا محیط محلی اجرا و نتیجه واقعی ثبت شود.

## گیت‌ها
از ریشه مخزن: **python3 scripts/harness.py validate** و **python3 scripts/audit-project.py**.

تا زمان مشاهده نتیجه واقعی هر دو gate، task در in_progress می‌ماند.

## خروجی فاز
- یک مرجع مادر قابل نگهداری.
- پژوهش و برنامه آموزشی قابل بازبینی.
- مشخصات درس/فعالیت و UX قابل تبدیل به کد.
- مخزن منظم بدون حذف پرریسک.
- taskهای کوچک، مستقل، قابل تست و قابل ردیابی.
