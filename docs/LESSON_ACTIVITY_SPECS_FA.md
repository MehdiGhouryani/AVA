# مشخصات آموزشی درس‌ها و فعالیت‌های AVA — نسخه ۰٫۱

**شناسه:** AVA-LESSON-ACTIVITY-SPECS  
**تاریخ:** ۲۰۲۶-۱۲-۱۲  
**baseline:** `9062c0ac85fafd278a70e7e6ca1168e8c2c109e9`  
**وضعیت:** draft برای بازبینی متخصص؛ هیچ فعالیت پیشنهادی وارد محتوای canonical نشده است.  
**canonical content:** `0.6.1-dev.1` · `approvedForRelease=false`

> ۶ درس/۱۷ فعالیت موجود و ۳۸ درس/۱۵۰ فعالیت پیشنهادی در این سند پوشش داده شده‌اند. شناسه‌های موجود ثابت‌اند؛ شناسه‌های جدید candidate هستند. این سند به‌تنهایی تأیید متخصص یا مجوز انتشار نیست.

## ۱. دامنه و قواعد پایه

- جمع کل روی کاغذ: ۴۴ درس و ۱۶۷ فعالیت.
- هدف صریح فعلی فقط ۶ نشانه است: آ، ب، م، پ، ت، ن. ا، د، و، ی فقط در گزینه/واژه دیده شده‌اند و آموخته‌شده نیستند.
- حضور نویسه در distractor، قصه یا واژهٔ شنیداری به معنی معرفی آموزشی نیست.
- واژهٔ رمزگشایی باید تمام نویسه‌ها و الگوهای واکه‌ای آموزش‌داده‌شده داشته باشد.
- واژهٔ محرک شفاهی می‌تواند حروف ناآموخته داشته باشد، اما کودک نباید آن را مستقل بخواند.
- skip پس از دو خطا تکمیل task است، نه mastery؛ سیستم فعلی mastery یا spaced repetition ندارد.
- سطح ۱ پیشنهادی ۱۲ حرف از الفبای ۳۲ حرفی را پوشش نمی‌دهد: ث، ح، ذ، ژ، ص، ض، ط، ظ، ع، غ، ف، ق. باید صریحاً سطح مقدماتی معرفی شود.

## ۲. قرارداد پروفایل فعالیت‌ها

| kind/profile | محرک و پاسخ | distractor | hint | feedback/retry | audio/fallback | asset/completion |
|---|---|---|---|---|---|---|
| `recognize`/P-REC | target از ابتدا در TargetCard آشکار؛ پاسخ یک گزینه از ۳. | دو distractor از مجموعهٔ قبلاً معرفی‌شده؛ حروف ناآموخته ممنوع. | hint جدا ندارد؛ نمونه آشکار است. | درست=app.correct؛ غلط=app.wrong؛ retry؛ skip پس از ۲ خطا. | audioRef لازم؛ fallback=target؛ صوت انتشار اختیاری. | تصویر لازم نیست؛ assetRefs فعلاً render نمی‌شود.؛ پایان=درست یا skip؛ mastery نیست. |
| `listen`/P-LSN | صوت target و انتخاب یک گزینه از ۳. | دو نشانهٔ قبلاً معرفی‌شده با تمایز آوایی روشن. | app.show_hint، fallback=target را آشکار می‌کند. | درست=app.correct؛ غلط=app.wrong_listen؛ replay؛ skip پس از ۲ خطا. | audioRef و ضبط انسانی برای انتشار لازم؛ fallback=target؛ نام حرف/واج گیت متخصص. | تصویر لازم نیست.؛ پایان=درست یا skip. |
| `dot_family`/P-DOT | target آشکار و انتخاب یک گزینه از ۳. | دو عضو همان اسکلت/اتصال؛ هر سه باید جداگانه معرفی شوند. | نمونه دیداری آشکار؛ hint اختصاصی ندارد. | درست=app.correct؛ غلط=app.wrong؛ retry؛ skip پس از ۲ خطا. | audioRef لازم؛ fallback=target؛ صوت انتشار اختیاری. | تصویر لازم نیست؛ نقطه‌ها محرک‌اند.؛ پایان=درست یا skip. |
| `initial_sound`/P-INI | صوت واژهٔ کامل؛ پاسخ نویسهٔ واج آغاز از ۳ گزینه. | دو نویسهٔ آموخته‌شده و واجی plausible. | fallback=واژهٔ محرک، نه پاسخ؛ replay. | درست=app.correct؛ غلط=app.wrong_listen؛ replay؛ skip پس از ۲ خطا. | audioRef و ضبط انسانی لازم؛ recordingText=fallback=واژه. | تصویر لازم نیست؛ ممکن است cue بسازد.؛ پایان=تشخیص واج آغاز، نه خواندن واژه. |
| `final_sound`/P-FIN | صوت واژهٔ کامل؛ پاسخ نویسهٔ واج پایان از ۳ گزینه. | دو نویسهٔ آموخته‌شده؛ همخوان/واکه روشن. | fallback=واژهٔ محرک، نه پاسخ. | درست=app.correct؛ غلط=app.wrong_listen؛ replay؛ skip پس از ۲ خطا. | audioRef و ضبط انسانی لازم؛ recordingText=fallback=واژه. | تصویر لازم نیست.؛ پایان=تشخیص واج پایان. |
| `blend`/P-BLD | TokenBuild؛ target آشکار؛ tokenها چیده می‌شوند. | distractor ندارد؛ tokens باید اجزای target باشند. | app.build_more_hint / app.build_ready_hint. | درست=app.correct؛ غلط=app.wrong_build؛ undo؛ skip پس از ۲ خطا. | audioRef=null؛ fallback=null. | تصویر لازم نیست.؛ پایان=رشتهٔ tokenها برابر target؛ blending واجی نیست. |
| `build_word`/P-BLD | TokenBuild؛ target آشکار؛ tokenها چیده می‌شوند. | distractor ندارد؛ tokens باید اجزای target باشند. | app.build_more_hint / app.build_ready_hint. | درست=app.correct؛ غلط=app.wrong_build؛ undo؛ skip پس از ۲ خطا. | audioRef=null؛ fallback=null. | تصویر لازم نیست.؛ پایان=بازسازی نوشتاری target، نه خواندن مستقل. |

### محدودیت‌های واقعی schema/renderer

1. `recognize` target را از ابتدا در TargetCard نشان می‌دهد؛ matching با مدل آشکار است، نه یادآوری مستقل.
2. `blend` و `build_word` هر دو TokenBuild و target آشکار دارند؛ بنابراین blending واجی نیستند و رفتار یکسان دارند.
3. `initial_sound/final_sound` از ListenCard مشترک استفاده می‌کنند؛ متن فعلی `listen_instruction` می‌گوید «صدای نشانه را بشنو»، درحالی‌که audio باید واژهٔ کامل باشد. کلیدهای مجزای prompt لازم‌اند.
4. schema فیلد مستقل prompt/hint/feedback/pronunciationIntent/stimulusType ندارد؛ `writtenFallback` هم متن ضبط و هم hint است.
5. تمام kindهای Choice به audioRef/inventory نیاز دارند؛ فقط listen/initial/final برای انتشار صوت انسانی اجباری‌اند.
6. `assetRefs` در schema هست اما renderer فعلی آن را نمایش نمی‌دهد؛ تصویر task-level تا پیاده‌سازی slot بی‌اثر است.
7. `match` در validator انتشار مسدود است؛ `segment` و `positional_form` renderer آموزشی اختصاصی ندارند؛ در این برنامه استفاده نمی‌شوند.
8. validator ساخت واژه multiset codepoint را بررسی می‌کند، نه grapheme cluster/اعراب/ZWNJ؛ تا ارتقا، tokenهای ساده و نرمال‌شده لازم‌اند.

### متن کودک پیشنهادی

| kind | prompt |
|---|---|
| recognize | «نمونه را ببین؛ همان نشانه/کلمه را پیدا کن.» |
| listen | «به نام/صدای تأییدشدهٔ نشانه گوش کن و آن را پیدا کن.»؛ نام حرف/واج نیازمند گیت متخصص |
| dot_family | «به نقطه‌ها نگاه کن؛ نشانهٔ هم‌خانواده را پیدا کن.»؛ کلید جدید لازم |
| initial_sound | «به واژه گوش کن؛ کدام نشانه صدای آغاز آن را نشان می‌دهد؟»؛ کلید جدید لازم |
| final_sound | «به واژه گوش کن؛ کدام نشانه صدای پایان آن را نشان می‌دهد؟»؛ کلید جدید لازم |
| blend/build_word | «به کلمهٔ نمونه نگاه کن؛ نشانه‌ها را به همان ترتیب بچین.»؛ target آشکار است |

## ۳. شش درس و هفده فعالیت موجود

| lesson | هدف/پیش‌نیاز | taskها | گیت پایان |
|---|---|---|---|
| `visual_shapes_01` — دوستی با نشانه‌ها | شکل و صدای چند نشانه را ببین و پیدا کن.؛ پیش‌نیاز فقط نشانه‌های معرفی‌شدهٔ قبلی | `shape_aa` (recognize:آ)؛ `sound_be` (listen:ب)؛ `shape_mim` (recognize:م) | همه taskها درست یا skip؛ mastery نیست |
| `dots_02` — راز نقطه‌ها | به نقطه‌ها دقت کن و صدای نشانه را هم بشنو.؛ پیش‌نیاز فقط نشانه‌های معرفی‌شدهٔ قبلی | `dots_pe` (dot_family:پ)؛ `sound_te` (listen:ت)؛ `dots_nun` (dot_family:ن) | همه taskها درست یا skip؛ mastery نیست |
| `edge_sounds_03` — اول و آخر واژه | صدای آغاز و پایان چند واژهٔ آشنا را پیدا کن.؛ پیش‌نیاز فقط نشانه‌های معرفی‌شدهٔ قبلی | `initial_baba` (initial_sound:ب)؛ `initial_madar` (initial_sound:م)؛ `final_ab` (final_sound:ب) | همه taskها درست یا skip؛ mastery نیست |
| `blend_words_04` — صداها کنار هم | نشانه‌ها را به ترتیب بچین و واژهٔ آشنا بساز.؛ پیش‌نیاز فقط نشانه‌های معرفی‌شدهٔ قبلی | `blend_ab` (blend:آب)؛ `blend_bad` (blend:باد) | همه taskها درست یا skip؛ mastery نیست |
| `words_03` — کلمه‌های کوچک | با نشانه‌ها کلمه بساز و کلمهٔ آشنا را پیدا کن.؛ پیش‌نیاز فقط نشانه‌های معرفی‌شدهٔ قبلی | `build_ab` (build_word:آب)؛ `word_baba` (recognize:بابا)؛ `build_bad` (build_word:باد) | همه taskها درست یا skip؛ mastery نیست |
| `garden_04` — جشن باغ نشانه‌ها | با دیدن، شنیدن و ساختن، آموخته‌ها را مرور کن.؛ پیش‌نیاز فقط نشانه‌های معرفی‌شدهٔ قبلی | `sound_mim` (listen:م)؛ `sound_pe` (listen:پ)؛ `build_ab_review` (build_word:آب) | همه taskها درست یا skip؛ mastery نیست |

### جزئیات taskهای موجود

| task ID | kind/target | choices/tokens | audioRef/fallback | asset | blocker/review |
|---|---|---|---|---|---|
| `shape_aa` | recognize/آ | choices=آ، ا، د | `task.shape_aa.prompt` / آ / required=no | none؛ renderer تصویر task را مصرف نمی‌کند | ا و د در distractor پیش از معرفی صریح؛ آ/ا خانواده الف |
| `sound_be` | listen/ب | choices=پ، ب، ت | `task.sound_be.prompt` / ب / required=yes | none؛ renderer تصویر task را مصرف نمی‌کند | audio ب نام حرف است یا واج /b/؟؛ پ/ت در distractor هنوز معرفی نشده |
| `shape_mim` | recognize/م | choices=ن، م، و | `task.shape_mim.prompt` / م / required=no | none؛ renderer تصویر task را مصرف نمی‌کند | ن و و در distractor پیش از معرفی صریح |
| `dots_pe` | dot_family/پ | choices=ب، پ، ت | `task.dots_pe.prompt` / پ / required=no | none؛ renderer تصویر task را مصرف نمی‌کند | ت در distractor پیش از معرفی صریح |
| `sound_te` | listen/ت | choices=ن، ب، ت | `task.sound_te.prompt` / ت / required=yes | none؛ renderer تصویر task را مصرف نمی‌کند | ن در distractor پیش از معرفی صریح |
| `dots_nun` | dot_family/ن | choices=ن، ی، ب | `task.dots_nun.prompt` / ن / required=no | none؛ renderer تصویر task را مصرف نمی‌کند | ی در distractor پیش از معرفی نقش |
| `initial_baba` | initial_sound/ب | choices=ب، م، ن | `task.initial_baba.prompt` / بابا / required=yes | none؛ renderer تصویر task را مصرف نمی‌کند | بازبینی متخصص |
| `initial_madar` | initial_sound/م | choices=ن، م، ب | `task.initial_madar.prompt` / مادر / required=yes | none؛ renderer تصویر task را مصرف نمی‌کند | مادر فقط محرک شفاهی باشد؛ رمزگشایی چاپی د/ر مطالبه نشود |
| `final_ab` | final_sound/ب | choices=ب، د، م | `task.final_ab.prompt` / آب / required=yes | none؛ renderer تصویر task را مصرف نمی‌کند | د در distractor هنوز معرفی نشده |
| `blend_ab` | blend/آب | tokens=ب، آ | null | none؛ renderer تصویر task را مصرف نمی‌کند | با build_ab و build_ab_review رفتار TokenBuild یکسان دارد؛ هدف متفاوت لازم است |
| `blend_bad` | blend/باد | tokens=د، ب، ا | null | none؛ renderer تصویر task را مصرف نمی‌کند | باد از د و ا استفاده می‌کند؛ پیش‌نیاز صریح ندارد |
| `build_ab` | build_word/آب | tokens=ب، آ | null | none؛ renderer تصویر task را مصرف نمی‌کند | با blend_ab و build_ab_review رفتار TokenBuild یکسان دارد؛ هدف متفاوت لازم است |
| `word_baba` | recognize/بابا | choices=باد، آب، بابا | `task.word_baba.prompt` / بابا / required=no | none؛ renderer تصویر task را مصرف نمی‌کند | TargetCard بابا را آشکار می‌کند؛ matching است نه خواندن مستقل؛ distractor باد از د/ا استفاده می‌کند |
| `build_bad` | build_word/باد | tokens=د، ب، ا | null | none؛ renderer تصویر task را مصرف نمی‌کند | باد از د و ا استفاده می‌کند؛ پیش‌نیاز صریح ندارد |
| `sound_mim` | listen/م | choices=م، ن، و | `task.sound_mim.prompt` / م / required=yes | none؛ renderer تصویر task را مصرف نمی‌کند | و در distractor پیش از معرفی نقش آمده |
| `sound_pe` | listen/پ | choices=ب، ت، پ | `task.sound_pe.prompt` / پ / required=yes | none؛ renderer تصویر task را مصرف نمی‌کند | بازبینی متخصص |
| `build_ab_review` | build_word/آب | tokens=آ، ب | null | none؛ renderer تصویر task را مصرف نمی‌کند | مرور تجمعی است، نه spaced repetition |

## ۴. سی‌وهشت درس پیشنهادی

| unit | lesson ID/title | هدف | پیش‌نیاز | activity count | معیار پایان / blocker |
|---|---|---|---|---:|---|
| واحد ۴ — کشیده‌ها: ا و ی | `unit_04_signs` — نشانه‌های تازه | معرفی/تمایز دیداری و شنیداری نشانه‌های هدف؛ نقش آوایی پیش از واژه‌سازی روشن شود | آ، ب، م، پ، ت، ن؛ سپس ا/و/ی با نقش آوایی تأییدشده | 6 | همه resolve؛ نقش واجی/نویسه‌ای نیازمند متخصص |
| واحد ۴ — کشیده‌ها: ا و ی | `unit_04_edges` — اول و آخر واژه | تشخیص واج آغاز/پایان در واژه شفاهی آشنا و نگاشت به نویسهٔ آموخته‌شده | آ، ب، م، پ، ت، ن؛ سپس ا/و/ی با نقش آوایی تأییدشده | 3 | همه resolve؛ بازبینی واژه/تلفظ/دشواری |
| واحد ۴ — کشیده‌ها: ا و ی | `unit_04_blend` — صداها کنار هم | بازسازی ترتیب نویسه با مدل نوشتاری آشکار؛ blending واجی نیست | آ، ب، م، پ، ت، ن؛ سپس ا/و/ی با نقش آوایی تأییدشده | 3 | همه resolve؛ د در سطح ۱ صریحاً معرفی نشده |
| واحد ۴ — کشیده‌ها: ا و ی | `unit_04_words` — واژه‌های تازه | بازشناسی/ساخت واژه با نویسه‌ها و الگوهای واکه‌ای تأییدشده | آ، ب، م، پ، ت، ن؛ سپس ا/و/ی با نقش آوایی تأییدشده | 4 | همه resolve؛ د در سطح ۱ صریحاً معرفی نشده |
| واحد ۴ — کشیده‌ها: ا و ی | `unit_04_party` — جشن مرور | بازیابی تجمعی محتوای قبلی؛ بدون ادعای mastery یا spaced repetition | آ، ب، م، پ، ت، ن؛ سپس ا/و/ی با نقش آوایی تأییدشده | 5 | همه resolve؛ نقش واجی/نویسه‌ای نیازمند متخصص |
| واحد ۵ — ر و ز | `unit_05_signs` — نشانه‌های تازه | معرفی/تمایز دیداری و شنیداری نشانه‌های هدف؛ نقش آوایی پیش از واژه‌سازی روشن شود | واحد ۴ و معرفی جداگانه ر/ز | 4 | همه resolve؛ بازبینی واژه/تلفظ/دشواری |
| واحد ۵ — ر و ز | `unit_05_family` — هم‌خانواده‌ها | مقایسه اسکلت و نقطهٔ نشانه‌هایی که جداگانه معرفی شده‌اند | واحد ۴ و معرفی جداگانه ر/ز | 3 | همه resolve؛ بازبینی واژه/تلفظ/دشواری |
| واحد ۵ — ر و ز | `unit_05_edges` — اول و آخر واژه | تشخیص واج آغاز/پایان در واژه شفاهی آشنا و نگاشت به نویسهٔ آموخته‌شده | واحد ۴ و معرفی جداگانه ر/ز | 3 | همه resolve؛ د در سطح ۱ صریحاً معرفی نشده |
| واحد ۵ — ر و ز | `unit_05_blend` — صداها کنار هم | بازسازی ترتیب نویسه با مدل نوشتاری آشکار؛ blending واجی نیست | واحد ۴ و معرفی جداگانه ر/ز | 3 | همه resolve؛ د در سطح ۱ صریحاً معرفی نشده |
| واحد ۵ — ر و ز | `unit_05_words` — واژه‌های تازه | بازشناسی/ساخت واژه با نویسه‌ها و الگوهای واکه‌ای تأییدشده | واحد ۴ و معرفی جداگانه ر/ز | 4 | همه resolve؛ مصوت کوتاه/هجابندی نیازمند بازبینی |
| واحد ۵ — ر و ز | `unit_05_party` — جشن مرور | بازیابی تجمعی محتوای قبلی؛ بدون ادعای mastery یا spaced repetition | واحد ۴ و معرفی جداگانه ر/ز | 5 | همه resolve؛ بازبینی واژه/تلفظ/دشواری |
| واحد ۶ — س و ش | `unit_06_signs` — نشانه‌های تازه | معرفی/تمایز دیداری و شنیداری نشانه‌های هدف؛ نقش آوایی پیش از واژه‌سازی روشن شود | واحدهای ۴–۵ و معرفی جداگانه س/ش | 4 | همه resolve؛ بازبینی واژه/تلفظ/دشواری |
| واحد ۶ — س و ش | `unit_06_family` — هم‌خانواده‌ها | مقایسه اسکلت و نقطهٔ نشانه‌هایی که جداگانه معرفی شده‌اند | واحدهای ۴–۵ و معرفی جداگانه س/ش | 3 | همه resolve؛ بازبینی واژه/تلفظ/دشواری |
| واحد ۶ — س و ش | `unit_06_edges` — اول و آخر واژه | تشخیص واج آغاز/پایان در واژه شفاهی آشنا و نگاشت به نویسهٔ آموخته‌شده | واحدهای ۴–۵ و معرفی جداگانه س/ش | 3 | همه resolve؛ مصوت کوتاه/هجابندی نیازمند بازبینی |
| واحد ۶ — س و ش | `unit_06_blend` — صداها کنار هم | بازسازی ترتیب نویسه با مدل نوشتاری آشکار؛ blending واجی نیست | واحدهای ۴–۵ و معرفی جداگانه س/ش | 3 | همه resolve؛ مصوت کوتاه/هجابندی نیازمند بازبینی |
| واحد ۶ — س و ش | `unit_06_words` — واژه‌های تازه | بازشناسی/ساخت واژه با نویسه‌ها و الگوهای واکه‌ای تأییدشده | واحدهای ۴–۵ و معرفی جداگانه س/ش | 4 | همه resolve؛ د در سطح ۱ صریحاً معرفی نشده؛ ابهام واژگانی/تلفظ |
| واحد ۶ — س و ش | `unit_06_party` — جشن مرور | بازیابی تجمعی محتوای قبلی؛ بدون ادعای mastery یا spaced repetition | واحدهای ۴–۵ و معرفی جداگانه س/ش | 5 | همه resolve؛ د در سطح ۱ صریحاً معرفی نشده |
| واحد ۷ — ه و ک | `unit_07_signs` — نشانه‌های تازه | معرفی/تمایز دیداری و شنیداری نشانه‌های هدف؛ نقش آوایی پیش از واژه‌سازی روشن شود | واحدهای ۴–۶ و معرفی ه/ک؛ نقش ه پایانی باز | 4 | همه resolve؛ بازبینی واژه/تلفظ/دشواری |
| واحد ۷ — ه و ک | `unit_07_edges` — اول و آخر واژه | تشخیص واج آغاز/پایان در واژه شفاهی آشنا و نگاشت به نویسهٔ آموخته‌شده | واحدهای ۴–۶ و معرفی ه/ک؛ نقش ه پایانی باز | 3 | همه resolve؛ بازبینی واژه/تلفظ/دشواری |
| واحد ۷ — ه و ک | `unit_07_blend` — صداها کنار هم | بازسازی ترتیب نویسه با مدل نوشتاری آشکار؛ blending واجی نیست | واحدهای ۴–۶ و معرفی ه/ک؛ نقش ه پایانی باز | 3 | همه resolve؛ بازبینی واژه/تلفظ/دشواری |
| واحد ۷ — ه و ک | `unit_07_words` — واژه‌های تازه | بازشناسی/ساخت واژه با نویسه‌ها و الگوهای واکه‌ای تأییدشده | واحدهای ۴–۶ و معرفی ه/ک؛ نقش ه پایانی باز | 4 | همه resolve؛ مصوت کوتاه/هجابندی نیازمند بازبینی؛ ه پایانی غیرملفوظ؛ نقشه رسمی آن را پایه دوم می‌آورد |
| واحد ۷ — ه و ک | `unit_07_party` — جشن مرور | بازیابی تجمعی محتوای قبلی؛ بدون ادعای mastery یا spaced repetition | واحدهای ۴–۶ و معرفی ه/ک؛ نقش ه پایانی باز | 5 | همه resolve؛ بازبینی واژه/تلفظ/دشواری |
| واحد ۸ — گ و ل | `unit_08_signs` — نشانه‌های تازه | معرفی/تمایز دیداری و شنیداری نشانه‌های هدف؛ نقش آوایی پیش از واژه‌سازی روشن شود | واحدهای ۴–۷ و معرفی گ/ل؛ مقایسه گ/ک پس از معرفی هر دو | 4 | همه resolve؛ بازبینی واژه/تلفظ/دشواری |
| واحد ۸ — گ و ل | `unit_08_family` — هم‌خانواده‌ها | مقایسه اسکلت و نقطهٔ نشانه‌هایی که جداگانه معرفی شده‌اند | واحدهای ۴–۷ و معرفی گ/ل؛ مقایسه گ/ک پس از معرفی هر دو | 3 | همه resolve؛ بازبینی واژه/تلفظ/دشواری |
| واحد ۸ — گ و ل | `unit_08_edges` — اول و آخر واژه | تشخیص واج آغاز/پایان در واژه شفاهی آشنا و نگاشت به نویسهٔ آموخته‌شده | واحدهای ۴–۷ و معرفی گ/ل؛ مقایسه گ/ک پس از معرفی هر دو | 3 | همه resolve؛ مصوت کوتاه/هجابندی نیازمند بازبینی؛ ابهام واژگانی/تلفظ |
| واحد ۸ — گ و ل | `unit_08_blend` — صداها کنار هم | بازسازی ترتیب نویسه با مدل نوشتاری آشکار؛ blending واجی نیست | واحدهای ۴–۷ و معرفی گ/ل؛ مقایسه گ/ک پس از معرفی هر دو | 3 | همه resolve؛ مصوت کوتاه/هجابندی نیازمند بازبینی؛ ابهام واژگانی/تلفظ |
| واحد ۸ — گ و ل | `unit_08_words` — واژه‌های تازه | بازشناسی/ساخت واژه با نویسه‌ها و الگوهای واکه‌ای تأییدشده | واحدهای ۴–۷ و معرفی گ/ل؛ مقایسه گ/ک پس از معرفی هر دو | 4 | همه resolve؛ ه پایانی غیرملفوظ؛ نقشه رسمی آن را پایه دوم می‌آورد؛ مصوت کوتاه/هجابندی نیازمند بازبینی |
| واحد ۸ — گ و ل | `unit_08_party` — جشن مرور | بازیابی تجمعی محتوای قبلی؛ بدون ادعای mastery یا spaced repetition | واحدهای ۴–۷ و معرفی گ/ل؛ مقایسه گ/ک پس از معرفی هر دو | 5 | همه resolve؛ مصوت کوتاه/هجابندی نیازمند بازبینی؛ ابهام واژگانی/تلفظ |
| واحد ۹ — ج چ خ | `unit_09_signs` — نشانه‌های تازه | معرفی/تمایز دیداری و شنیداری نشانه‌های هدف؛ نقش آوایی پیش از واژه‌سازی روشن شود | واحدهای ۴–۸ و معرفی جداگانه ج/چ/خ | 6 | همه resolve؛ سه نشانه نزدیک در یک درس؛ بار دیداری باید آزموده شود |
| واحد ۹ — ج چ خ | `unit_09_family` — هم‌خانواده‌ها | مقایسه اسکلت و نقطهٔ نشانه‌هایی که جداگانه معرفی شده‌اند | واحدهای ۴–۸ و معرفی جداگانه ج/چ/خ | 3 | همه resolve؛ بازبینی واژه/تلفظ/دشواری |
| واحد ۹ — ج چ خ | `unit_09_edges` — اول و آخر واژه | تشخیص واج آغاز/پایان در واژه شفاهی آشنا و نگاشت به نویسهٔ آموخته‌شده | واحدهای ۴–۸ و معرفی جداگانه ج/چ/خ | 3 | همه resolve؛ ه پایانی غیرملفوظ؛ نقشه رسمی آن را پایه دوم می‌آورد؛ مصوت کوتاه/هجابندی نیازمند بازبینی |
| واحد ۹ — ج چ خ | `unit_09_blend` — صداها کنار هم | بازسازی ترتیب نویسه با مدل نوشتاری آشکار؛ blending واجی نیست | واحدهای ۴–۸ و معرفی جداگانه ج/چ/خ | 3 | همه resolve؛ مصوت کوتاه/هجابندی نیازمند بازبینی |
| واحد ۹ — ج چ خ | `unit_09_words` — واژه‌های تازه | بازشناسی/ساخت واژه با نویسه‌ها و الگوهای واکه‌ای تأییدشده | واحدهای ۴–۸ و معرفی جداگانه ج/چ/خ | 4 | همه resolve؛ ه پایانی غیرملفوظ؛ نقشه رسمی آن را پایه دوم می‌آورد؛ مصوت کوتاه/هجابندی نیازمند بازبینی؛ د در سطح ۱ صریحاً معرفی نشده |
| واحد ۹ — ج چ خ | `unit_09_party` — جشن مرور | بازیابی تجمعی محتوای قبلی؛ بدون ادعای mastery یا spaced repetition | واحدهای ۴–۸ و معرفی جداگانه ج/چ/خ | 5 | همه resolve؛ مصوت کوتاه/هجابندی نیازمند بازبینی |
| واحد ۱۰ — جشن خواندن | `unit_10_hear` — مرور شنیدن | بازیابی تجمعی محتوای قبلی؛ بدون ادعای mastery یا spaced repetition | فقط نویسه‌ها/الگوهای تأییدشدهٔ واحدهای قبلی؛ محتوای تازه وارد نشود | 5 | همه resolve؛ بازبینی واژه/تلفظ/دشواری |
| واحد ۱۰ — جشن خواندن | `unit_10_shapes` — مرور شکل‌ها | بازیابی تجمعی محتوای قبلی؛ بدون ادعای mastery یا spaced repetition | فقط نویسه‌ها/الگوهای تأییدشدهٔ واحدهای قبلی؛ محتوای تازه وارد نشود | 5 | همه resolve؛ بازبینی واژه/تلفظ/دشواری |
| واحد ۱۰ — جشن خواندن | `unit_10_build` — مرور ساختن | بازیابی تجمعی محتوای قبلی؛ بدون ادعای mastery یا spaced repetition | فقط نویسه‌ها/الگوهای تأییدشدهٔ واحدهای قبلی؛ محتوای تازه وارد نشود | 5 | همه resolve؛ مصوت کوتاه/هجابندی نیازمند بازبینی؛ ابهام واژگانی/تلفظ |
| واحد ۱۰ — جشن خواندن | `unit_10_edges` — مرور اول و آخر | تشخیص واج آغاز/پایان در واژه شفاهی آشنا و نگاشت به نویسهٔ آموخته‌شده | فقط نویسه‌ها/الگوهای تأییدشدهٔ واحدهای قبلی؛ محتوای تازه وارد نشود | 5 | همه resolve؛ د در سطح ۱ صریحاً معرفی نشده؛ ه پایانی غیرملفوظ؛ نقشه رسمی آن را پایه دوم می‌آورد؛ مصوت کوتاه/هجابندی نیازمند بازبینی |

## ۵. صد و پنجاه فعالیت پیشنهادی — ردیف به ردیف

Candidate IDها canonical نیستند. پروفایل بخش ۲ پاسخ، distractor، hint، feedback، retry، asset و completion هر ردیف را تعریف می‌کند.

| candidate ID | lesson | kind/profile | target | stimulus | prompt key | audioRef/fallback | blocker/status |
|---|---|---|---|---|---|---|---|
| `unit_04_signs_a01` | `unit_04_signs` | recognize/P-REC | ا | نمونهٔ target آشکار | app.choose/app.word_choose | task.unit_04_signs_a01.prompt/ا | بازبینی متخصص |
| `unit_04_signs_a02` | `unit_04_signs` | listen/P-LSN | ا | نمونهٔ target آشکار | app.listen_instruction؛ نام/واج باز | task.unit_04_signs_a02.prompt/ا | نقش واجی/نویسه‌ای نیازمند متخصص |
| `unit_04_signs_a03` | `unit_04_signs` | recognize/P-REC | و | نمونهٔ target آشکار | app.choose/app.word_choose | task.unit_04_signs_a03.prompt/و | بازبینی متخصص |
| `unit_04_signs_a04` | `unit_04_signs` | listen/P-LSN | و | نمونهٔ target آشکار | app.listen_instruction؛ نام/واج باز | task.unit_04_signs_a04.prompt/و | نقش واجی/نویسه‌ای نیازمند متخصص |
| `unit_04_signs_a05` | `unit_04_signs` | recognize/P-REC | ی | نمونهٔ target آشکار | app.choose/app.word_choose | task.unit_04_signs_a05.prompt/ی | بازبینی متخصص |
| `unit_04_signs_a06` | `unit_04_signs` | listen/P-LSN | ی | نمونهٔ target آشکار | app.listen_instruction؛ نام/واج باز | task.unit_04_signs_a06.prompt/ی | نقش واجی/نویسه‌ای نیازمند متخصص |
| `unit_04_edges_a01` | `unit_04_edges` | initial_sound/P-INI | پ | پا | initial_sound_instruction؛ جدید | task.unit_04_edges_a01.prompt/پا | بازبینی متخصص |
| `unit_04_edges_a02` | `unit_04_edges` | initial_sound/P-INI | ت | تو | initial_sound_instruction؛ جدید | task.unit_04_edges_a02.prompt/تو | بازبینی متخصص |
| `unit_04_edges_a03` | `unit_04_edges` | final_sound/P-FIN | ی | نی | final_sound_instruction؛ جدید | task.unit_04_edges_a03.prompt/نی | بازبینی متخصص |
| `unit_04_blend_a01` | `unit_04_blend` | blend/P-BLD | پا | نمونهٔ target آشکار | app.build_word؛ target آشکار | null/null | بازبینی متخصص |
| `unit_04_blend_a02` | `unit_04_blend` | blend/P-BLD | تو | نمونهٔ target آشکار | app.build_word؛ target آشکار | null/null | بازبینی متخصص |
| `unit_04_blend_a03` | `unit_04_blend` | blend/P-BLD | دو | نمونهٔ target آشکار | app.build_word؛ target آشکار | null/null | د در سطح ۱ صریحاً معرفی نشده |
| `unit_04_words_a01` | `unit_04_words` | build_word/P-BLD | تاب | نمونهٔ target آشکار | app.build_word؛ target آشکار | null/null | بازبینی متخصص |
| `unit_04_words_a02` | `unit_04_words` | build_word/P-BLD | نان | نمونهٔ target آشکار | app.build_word؛ target آشکار | null/null | بازبینی متخصص |
| `unit_04_words_a03` | `unit_04_words` | recognize/P-REC | بود | نمونهٔ target آشکار | app.choose/app.word_choose | task.unit_04_words_a03.prompt/بود | د در سطح ۱ صریحاً معرفی نشده |
| `unit_04_words_a04` | `unit_04_words` | recognize/P-REC | دود | نمونهٔ target آشکار | app.choose/app.word_choose | task.unit_04_words_a04.prompt/دود | د در سطح ۱ صریحاً معرفی نشده |
| `unit_04_party_a01` | `unit_04_party` | listen/P-LSN | و | نمونهٔ target آشکار | app.listen_instruction؛ نام/واج باز | task.unit_04_party_a01.prompt/و | نقش واجی/نویسه‌ای نیازمند متخصص |
| `unit_04_party_a02` | `unit_04_party` | listen/P-LSN | ی | نمونهٔ target آشکار | app.listen_instruction؛ نام/واج باز | task.unit_04_party_a02.prompt/ی | نقش واجی/نویسه‌ای نیازمند متخصص |
| `unit_04_party_a03` | `unit_04_party` | recognize/P-REC | ب | نمونهٔ target آشکار | app.choose/app.word_choose | task.unit_04_party_a03.prompt/ب | بازبینی متخصص |
| `unit_04_party_a04` | `unit_04_party` | build_word/P-BLD | نان | نمونهٔ target آشکار | app.build_word؛ target آشکار | null/null | بازبینی متخصص |
| `unit_04_party_a05` | `unit_04_party` | build_word/P-BLD | تاب | نمونهٔ target آشکار | app.build_word؛ target آشکار | null/null | بازبینی متخصص |
| `unit_05_signs_a01` | `unit_05_signs` | recognize/P-REC | ر | نمونهٔ target آشکار | app.choose/app.word_choose | task.unit_05_signs_a01.prompt/ر | بازبینی متخصص |
| `unit_05_signs_a02` | `unit_05_signs` | listen/P-LSN | ر | نمونهٔ target آشکار | app.listen_instruction؛ نام/واج باز | task.unit_05_signs_a02.prompt/ر | بازبینی متخصص |
| `unit_05_signs_a03` | `unit_05_signs` | recognize/P-REC | ز | نمونهٔ target آشکار | app.choose/app.word_choose | task.unit_05_signs_a03.prompt/ز | بازبینی متخصص |
| `unit_05_signs_a04` | `unit_05_signs` | listen/P-LSN | ز | نمونهٔ target آشکار | app.listen_instruction؛ نام/واج باز | task.unit_05_signs_a04.prompt/ز | بازبینی متخصص |
| `unit_05_family_a01` | `unit_05_family` | dot_family/P-DOT | ر | نمونهٔ target آشکار | dot_family_instruction؛ جدید | task.unit_05_family_a01.prompt/ر | بازبینی متخصص |
| `unit_05_family_a02` | `unit_05_family` | dot_family/P-DOT | ز | نمونهٔ target آشکار | dot_family_instruction؛ جدید | task.unit_05_family_a02.prompt/ز | بازبینی متخصص |
| `unit_05_family_a03` | `unit_05_family` | listen/P-LSN | ر | نمونهٔ target آشکار | app.listen_instruction؛ نام/واج باز | task.unit_05_family_a03.prompt/ر | بازبینی متخصص |
| `unit_05_edges_a01` | `unit_05_edges` | initial_sound/P-INI | ز | زیر | initial_sound_instruction؛ جدید | task.unit_05_edges_a01.prompt/زیر | بازبینی متخصص |
| `unit_05_edges_a02` | `unit_05_edges` | initial_sound/P-INI | د | دور | initial_sound_instruction؛ جدید | task.unit_05_edges_a02.prompt/دور | د در سطح ۱ صریحاً معرفی نشده |
| `unit_05_edges_a03` | `unit_05_edges` | final_sound/P-FIN | ر | بار | final_sound_instruction؛ جدید | task.unit_05_edges_a03.prompt/بار | بازبینی متخصص |
| `unit_05_blend_a01` | `unit_05_blend` | blend/P-BLD | بار | نمونهٔ target آشکار | app.build_word؛ target آشکار | null/null | بازبینی متخصص |
| `unit_05_blend_a02` | `unit_05_blend` | blend/P-BLD | دور | نمونهٔ target آشکار | app.build_word؛ target آشکار | null/null | د در سطح ۱ صریحاً معرفی نشده |
| `unit_05_blend_a03` | `unit_05_blend` | blend/P-BLD | زیر | نمونهٔ target آشکار | app.build_word؛ target آشکار | null/null | بازبینی متخصص |
| `unit_05_words_a01` | `unit_05_words` | build_word/P-BLD | باز | نمونهٔ target آشکار | app.build_word؛ target آشکار | null/null | بازبینی متخصص |
| `unit_05_words_a02` | `unit_05_words` | build_word/P-BLD | نور | نمونهٔ target آشکار | app.build_word؛ target آشکار | null/null | بازبینی متخصص |
| `unit_05_words_a03` | `unit_05_words` | recognize/P-REC | ابر | نمونهٔ target آشکار | app.choose/app.word_choose | task.unit_05_words_a03.prompt/ابر | مصوت کوتاه/هجابندی نیازمند بازبینی |
| `unit_05_words_a04` | `unit_05_words` | recognize/P-REC | ریز | نمونهٔ target آشکار | app.choose/app.word_choose | task.unit_05_words_a04.prompt/ریز | بازبینی متخصص |
| `unit_05_party_a01` | `unit_05_party` | listen/P-LSN | ر | نمونهٔ target آشکار | app.listen_instruction؛ نام/واج باز | task.unit_05_party_a01.prompt/ر | بازبینی متخصص |
| `unit_05_party_a02` | `unit_05_party` | listen/P-LSN | ز | نمونهٔ target آشکار | app.listen_instruction؛ نام/واج باز | task.unit_05_party_a02.prompt/ز | بازبینی متخصص |
| `unit_05_party_a03` | `unit_05_party` | recognize/P-REC | و | نمونهٔ target آشکار | app.choose/app.word_choose | task.unit_05_party_a03.prompt/و | بازبینی متخصص |
| `unit_05_party_a04` | `unit_05_party` | build_word/P-BLD | بار | نمونهٔ target آشکار | app.build_word؛ target آشکار | null/null | بازبینی متخصص |
| `unit_05_party_a05` | `unit_05_party` | build_word/P-BLD | باز | نمونهٔ target آشکار | app.build_word؛ target آشکار | null/null | بازبینی متخصص |
| `unit_06_signs_a01` | `unit_06_signs` | recognize/P-REC | س | نمونهٔ target آشکار | app.choose/app.word_choose | task.unit_06_signs_a01.prompt/س | بازبینی متخصص |
| `unit_06_signs_a02` | `unit_06_signs` | listen/P-LSN | س | نمونهٔ target آشکار | app.listen_instruction؛ نام/واج باز | task.unit_06_signs_a02.prompt/س | بازبینی متخصص |
| `unit_06_signs_a03` | `unit_06_signs` | recognize/P-REC | ش | نمونهٔ target آشکار | app.choose/app.word_choose | task.unit_06_signs_a03.prompt/ش | بازبینی متخصص |
| `unit_06_signs_a04` | `unit_06_signs` | listen/P-LSN | ش | نمونهٔ target آشکار | app.listen_instruction؛ نام/واج باز | task.unit_06_signs_a04.prompt/ش | بازبینی متخصص |
| `unit_06_family_a01` | `unit_06_family` | dot_family/P-DOT | س | نمونهٔ target آشکار | dot_family_instruction؛ جدید | task.unit_06_family_a01.prompt/س | بازبینی متخصص |
| `unit_06_family_a02` | `unit_06_family` | dot_family/P-DOT | ش | نمونهٔ target آشکار | dot_family_instruction؛ جدید | task.unit_06_family_a02.prompt/ش | بازبینی متخصص |
| `unit_06_family_a03` | `unit_06_family` | listen/P-LSN | س | نمونهٔ target آشکار | app.listen_instruction؛ نام/واج باز | task.unit_06_family_a03.prompt/س | بازبینی متخصص |
| `unit_06_edges_a01` | `unit_06_edges` | initial_sound/P-INI | س | سیب | initial_sound_instruction؛ جدید | task.unit_06_edges_a01.prompt/سیب | بازبینی متخصص |
| `unit_06_edges_a02` | `unit_06_edges` | initial_sound/P-INI | ش | شیر | initial_sound_instruction؛ جدید | task.unit_06_edges_a02.prompt/شیر | بازبینی متخصص |
| `unit_06_edges_a03` | `unit_06_edges` | final_sound/P-FIN | ب | شب | final_sound_instruction؛ جدید | task.unit_06_edges_a03.prompt/شب | مصوت کوتاه/هجابندی نیازمند بازبینی |
| `unit_06_blend_a01` | `unit_06_blend` | blend/P-BLD | سر | نمونهٔ target آشکار | app.build_word؛ target آشکار | null/null | مصوت کوتاه/هجابندی نیازمند بازبینی |
| `unit_06_blend_a02` | `unit_06_blend` | blend/P-BLD | شب | نمونهٔ target آشکار | app.build_word؛ target آشکار | null/null | مصوت کوتاه/هجابندی نیازمند بازبینی |
| `unit_06_blend_a03` | `unit_06_blend` | blend/P-BLD | ساز | نمونهٔ target آشکار | app.build_word؛ target آشکار | null/null | بازبینی متخصص |
| `unit_06_words_a01` | `unit_06_words` | build_word/P-BLD | سیب | نمونهٔ target آشکار | app.build_word؛ target آشکار | null/null | بازبینی متخصص |
| `unit_06_words_a02` | `unit_06_words` | build_word/P-BLD | شیر | نمونهٔ target آشکار | app.build_word؛ target آشکار | null/null | بازبینی متخصص |
| `unit_06_words_a03` | `unit_06_words` | recognize/P-REC | شاد | نمونهٔ target آشکار | app.choose/app.word_choose | task.unit_06_words_a03.prompt/شاد | د در سطح ۱ صریحاً معرفی نشده |
| `unit_06_words_a04` | `unit_06_words` | recognize/P-REC | سیر | نمونهٔ target آشکار | app.choose/app.word_choose | task.unit_06_words_a04.prompt/سیر | ابهام واژگانی/تلفظ |
| `unit_06_party_a01` | `unit_06_party` | listen/P-LSN | س | نمونهٔ target آشکار | app.listen_instruction؛ نام/واج باز | task.unit_06_party_a01.prompt/س | بازبینی متخصص |
| `unit_06_party_a02` | `unit_06_party` | listen/P-LSN | ش | نمونهٔ target آشکار | app.listen_instruction؛ نام/واج باز | task.unit_06_party_a02.prompt/ش | بازبینی متخصص |
| `unit_06_party_a03` | `unit_06_party` | recognize/P-REC | ز | نمونهٔ target آشکار | app.choose/app.word_choose | task.unit_06_party_a03.prompt/ز | بازبینی متخصص |
| `unit_06_party_a04` | `unit_06_party` | build_word/P-BLD | سیب | نمونهٔ target آشکار | app.build_word؛ target آشکار | null/null | بازبینی متخصص |
| `unit_06_party_a05` | `unit_06_party` | build_word/P-BLD | شاد | نمونهٔ target آشکار | app.build_word؛ target آشکار | null/null | د در سطح ۱ صریحاً معرفی نشده |
| `unit_07_signs_a01` | `unit_07_signs` | recognize/P-REC | ه | نمونهٔ target آشکار | app.choose/app.word_choose | task.unit_07_signs_a01.prompt/ه | بازبینی متخصص |
| `unit_07_signs_a02` | `unit_07_signs` | listen/P-LSN | ه | نمونهٔ target آشکار | app.listen_instruction؛ نام/واج باز | task.unit_07_signs_a02.prompt/ه | بازبینی متخصص |
| `unit_07_signs_a03` | `unit_07_signs` | recognize/P-REC | ک | نمونهٔ target آشکار | app.choose/app.word_choose | task.unit_07_signs_a03.prompt/ک | بازبینی متخصص |
| `unit_07_signs_a04` | `unit_07_signs` | listen/P-LSN | ک | نمونهٔ target آشکار | app.listen_instruction؛ نام/واج باز | task.unit_07_signs_a04.prompt/ک | بازبینی متخصص |
| `unit_07_edges_a01` | `unit_07_edges` | initial_sound/P-INI | ک | کار | initial_sound_instruction؛ جدید | task.unit_07_edges_a01.prompt/کار | بازبینی متخصص |
| `unit_07_edges_a02` | `unit_07_edges` | initial_sound/P-INI | ک | کوه | initial_sound_instruction؛ جدید | task.unit_07_edges_a02.prompt/کوه | بازبینی متخصص |
| `unit_07_edges_a03` | `unit_07_edges` | final_sound/P-FIN | ه | ماه | final_sound_instruction؛ جدید | task.unit_07_edges_a03.prompt/ماه | بازبینی متخصص |
| `unit_07_blend_a01` | `unit_07_blend` | blend/P-BLD | ماه | نمونهٔ target آشکار | app.build_word؛ target آشکار | null/null | بازبینی متخصص |
| `unit_07_blend_a02` | `unit_07_blend` | blend/P-BLD | راه | نمونهٔ target آشکار | app.build_word؛ target آشکار | null/null | بازبینی متخصص |
| `unit_07_blend_a03` | `unit_07_blend` | blend/P-BLD | کار | نمونهٔ target آشکار | app.build_word؛ target آشکار | null/null | بازبینی متخصص |
| `unit_07_words_a01` | `unit_07_words` | build_word/P-BLD | کتاب | نمونهٔ target آشکار | app.build_word؛ target آشکار | null/null | مصوت کوتاه/هجابندی نیازمند بازبینی |
| `unit_07_words_a02` | `unit_07_words` | build_word/P-BLD | کوه | نمونهٔ target آشکار | app.build_word؛ target آشکار | null/null | بازبینی متخصص |
| `unit_07_words_a03` | `unit_07_words` | recognize/P-REC | سه | نمونهٔ target آشکار | app.choose/app.word_choose | task.unit_07_words_a03.prompt/سه | ه پایانی غیرملفوظ؛ نقشه رسمی آن را پایه دوم می‌آورد؛ مصوت کوتاه/هجابندی نیازمند بازبینی |
| `unit_07_words_a04` | `unit_07_words` | recognize/P-REC | تک | نمونهٔ target آشکار | app.choose/app.word_choose | task.unit_07_words_a04.prompt/تک | مصوت کوتاه/هجابندی نیازمند بازبینی |
| `unit_07_party_a01` | `unit_07_party` | listen/P-LSN | ه | نمونهٔ target آشکار | app.listen_instruction؛ نام/واج باز | task.unit_07_party_a01.prompt/ه | بازبینی متخصص |
| `unit_07_party_a02` | `unit_07_party` | listen/P-LSN | ک | نمونهٔ target آشکار | app.listen_instruction؛ نام/واج باز | task.unit_07_party_a02.prompt/ک | بازبینی متخصص |
| `unit_07_party_a03` | `unit_07_party` | recognize/P-REC | ش | نمونهٔ target آشکار | app.choose/app.word_choose | task.unit_07_party_a03.prompt/ش | بازبینی متخصص |
| `unit_07_party_a04` | `unit_07_party` | build_word/P-BLD | ماه | نمونهٔ target آشکار | app.build_word؛ target آشکار | null/null | بازبینی متخصص |
| `unit_07_party_a05` | `unit_07_party` | build_word/P-BLD | کار | نمونهٔ target آشکار | app.build_word؛ target آشکار | null/null | بازبینی متخصص |
| `unit_08_signs_a01` | `unit_08_signs` | recognize/P-REC | گ | نمونهٔ target آشکار | app.choose/app.word_choose | task.unit_08_signs_a01.prompt/گ | بازبینی متخصص |
| `unit_08_signs_a02` | `unit_08_signs` | listen/P-LSN | گ | نمونهٔ target آشکار | app.listen_instruction؛ نام/واج باز | task.unit_08_signs_a02.prompt/گ | بازبینی متخصص |
| `unit_08_signs_a03` | `unit_08_signs` | recognize/P-REC | ل | نمونهٔ target آشکار | app.choose/app.word_choose | task.unit_08_signs_a03.prompt/ل | بازبینی متخصص |
| `unit_08_signs_a04` | `unit_08_signs` | listen/P-LSN | ل | نمونهٔ target آشکار | app.listen_instruction؛ نام/واج باز | task.unit_08_signs_a04.prompt/ل | بازبینی متخصص |
| `unit_08_family_a01` | `unit_08_family` | dot_family/P-DOT | گ | نمونهٔ target آشکار | dot_family_instruction؛ جدید | task.unit_08_family_a01.prompt/گ | بازبینی متخصص |
| `unit_08_family_a02` | `unit_08_family` | dot_family/P-DOT | ک | نمونهٔ target آشکار | dot_family_instruction؛ جدید | task.unit_08_family_a02.prompt/ک | بازبینی متخصص |
| `unit_08_family_a03` | `unit_08_family` | listen/P-LSN | گ | نمونهٔ target آشکار | app.listen_instruction؛ نام/واج باز | task.unit_08_family_a03.prompt/گ | بازبینی متخصص |
| `unit_08_edges_a01` | `unit_08_edges` | initial_sound/P-INI | گ | گاو | initial_sound_instruction؛ جدید | task.unit_08_edges_a01.prompt/گاو | بازبینی متخصص |
| `unit_08_edges_a02` | `unit_08_edges` | initial_sound/P-INI | ل | لیمو | initial_sound_instruction؛ جدید | task.unit_08_edges_a02.prompt/لیمو | بازبینی متخصص |
| `unit_08_edges_a03` | `unit_08_edges` | final_sound/P-FIN | ل | گل | final_sound_instruction؛ جدید | task.unit_08_edges_a03.prompt/گل | مصوت کوتاه/هجابندی نیازمند بازبینی؛ ابهام واژگانی/تلفظ |
| `unit_08_blend_a01` | `unit_08_blend` | blend/P-BLD | گل | نمونهٔ target آشکار | app.build_word؛ target آشکار | null/null | مصوت کوتاه/هجابندی نیازمند بازبینی؛ ابهام واژگانی/تلفظ |
| `unit_08_blend_a02` | `unit_08_blend` | blend/P-BLD | لب | نمونهٔ target آشکار | app.build_word؛ target آشکار | null/null | مصوت کوتاه/هجابندی نیازمند بازبینی |
| `unit_08_blend_a03` | `unit_08_blend` | blend/P-BLD | گاو | نمونهٔ target آشکار | app.build_word؛ target آشکار | null/null | بازبینی متخصص |
| `unit_08_words_a01` | `unit_08_words` | build_word/P-BLD | لیمو | نمونهٔ target آشکار | app.build_word؛ target آشکار | null/null | بازبینی متخصص |
| `unit_08_words_a02` | `unit_08_words` | build_word/P-BLD | گربه | نمونهٔ target آشکار | app.build_word؛ target آشکار | null/null | ه پایانی غیرملفوظ؛ نقشه رسمی آن را پایه دوم می‌آورد؛ مصوت کوتاه/هجابندی نیازمند بازبینی |
| `unit_08_words_a03` | `unit_08_words` | recognize/P-REC | ماهی | نمونهٔ target آشکار | app.choose/app.word_choose | task.unit_08_words_a03.prompt/ماهی | بازبینی متخصص |
| `unit_08_words_a04` | `unit_08_words` | recognize/P-REC | پل | نمونهٔ target آشکار | app.choose/app.word_choose | task.unit_08_words_a04.prompt/پل | مصوت کوتاه/هجابندی نیازمند بازبینی |
| `unit_08_party_a01` | `unit_08_party` | listen/P-LSN | گ | نمونهٔ target آشکار | app.listen_instruction؛ نام/واج باز | task.unit_08_party_a01.prompt/گ | بازبینی متخصص |
| `unit_08_party_a02` | `unit_08_party` | listen/P-LSN | ل | نمونهٔ target آشکار | app.listen_instruction؛ نام/واج باز | task.unit_08_party_a02.prompt/ل | بازبینی متخصص |
| `unit_08_party_a03` | `unit_08_party` | recognize/P-REC | ک | نمونهٔ target آشکار | app.choose/app.word_choose | task.unit_08_party_a03.prompt/ک | بازبینی متخصص |
| `unit_08_party_a04` | `unit_08_party` | build_word/P-BLD | گل | نمونهٔ target آشکار | app.build_word؛ target آشکار | null/null | مصوت کوتاه/هجابندی نیازمند بازبینی؛ ابهام واژگانی/تلفظ |
| `unit_08_party_a05` | `unit_08_party` | build_word/P-BLD | گاو | نمونهٔ target آشکار | app.build_word؛ target آشکار | null/null | بازبینی متخصص |
| `unit_09_signs_a01` | `unit_09_signs` | recognize/P-REC | ج | نمونهٔ target آشکار | app.choose/app.word_choose | task.unit_09_signs_a01.prompt/ج | سه نشانه نزدیک در یک درس؛ بار دیداری باید آزموده شود |
| `unit_09_signs_a02` | `unit_09_signs` | listen/P-LSN | ج | نمونهٔ target آشکار | app.listen_instruction؛ نام/واج باز | task.unit_09_signs_a02.prompt/ج | سه نشانه نزدیک در یک درس؛ بار دیداری باید آزموده شود |
| `unit_09_signs_a03` | `unit_09_signs` | recognize/P-REC | چ | نمونهٔ target آشکار | app.choose/app.word_choose | task.unit_09_signs_a03.prompt/چ | سه نشانه نزدیک در یک درس؛ بار دیداری باید آزموده شود |
| `unit_09_signs_a04` | `unit_09_signs` | listen/P-LSN | چ | نمونهٔ target آشکار | app.listen_instruction؛ نام/واج باز | task.unit_09_signs_a04.prompt/چ | سه نشانه نزدیک در یک درس؛ بار دیداری باید آزموده شود |
| `unit_09_signs_a05` | `unit_09_signs` | recognize/P-REC | خ | نمونهٔ target آشکار | app.choose/app.word_choose | task.unit_09_signs_a05.prompt/خ | سه نشانه نزدیک در یک درس؛ بار دیداری باید آزموده شود |
| `unit_09_signs_a06` | `unit_09_signs` | listen/P-LSN | خ | نمونهٔ target آشکار | app.listen_instruction؛ نام/واج باز | task.unit_09_signs_a06.prompt/خ | سه نشانه نزدیک در یک درس؛ بار دیداری باید آزموده شود |
| `unit_09_family_a01` | `unit_09_family` | dot_family/P-DOT | ج | نمونهٔ target آشکار | dot_family_instruction؛ جدید | task.unit_09_family_a01.prompt/ج | بازبینی متخصص |
| `unit_09_family_a02` | `unit_09_family` | dot_family/P-DOT | چ | نمونهٔ target آشکار | dot_family_instruction؛ جدید | task.unit_09_family_a02.prompt/چ | بازبینی متخصص |
| `unit_09_family_a03` | `unit_09_family` | dot_family/P-DOT | خ | نمونهٔ target آشکار | dot_family_instruction؛ جدید | task.unit_09_family_a03.prompt/خ | بازبینی متخصص |
| `unit_09_edges_a01` | `unit_09_edges` | initial_sound/P-INI | ج | جوجه | initial_sound_instruction؛ جدید | task.unit_09_edges_a01.prompt/جوجه | ه پایانی غیرملفوظ؛ نقشه رسمی آن را پایه دوم می‌آورد؛ مصوت کوتاه/هجابندی نیازمند بازبینی |
| `unit_09_edges_a02` | `unit_09_edges` | initial_sound/P-INI | چ | چای | initial_sound_instruction؛ جدید | task.unit_09_edges_a02.prompt/چای | بازبینی متخصص |
| `unit_09_edges_a03` | `unit_09_edges` | final_sound/P-FIN | م | چشم | final_sound_instruction؛ جدید | task.unit_09_edges_a03.prompt/چشم | مصوت کوتاه/هجابندی نیازمند بازبینی |
| `unit_09_blend_a01` | `unit_09_blend` | blend/P-BLD | جا | نمونهٔ target آشکار | app.build_word؛ target آشکار | null/null | بازبینی متخصص |
| `unit_09_blend_a02` | `unit_09_blend` | blend/P-BLD | چای | نمونهٔ target آشکار | app.build_word؛ target آشکار | null/null | بازبینی متخصص |
| `unit_09_blend_a03` | `unit_09_blend` | blend/P-BLD | خرس | نمونهٔ target آشکار | app.build_word؛ target آشکار | null/null | مصوت کوتاه/هجابندی نیازمند بازبینی |
| `unit_09_words_a01` | `unit_09_words` | build_word/P-BLD | خانه | نمونهٔ target آشکار | app.build_word؛ target آشکار | null/null | ه پایانی غیرملفوظ؛ نقشه رسمی آن را پایه دوم می‌آورد؛ مصوت کوتاه/هجابندی نیازمند بازبینی |
| `unit_09_words_a02` | `unit_09_words` | build_word/P-BLD | جاده | نمونهٔ target آشکار | app.build_word؛ target آشکار | null/null | د در سطح ۱ صریحاً معرفی نشده؛ ه پایانی غیرملفوظ؛ نقشه رسمی آن را پایه دوم می‌آورد؛ مصوت کوتاه/هجابندی نیازمند بازبینی |
| `unit_09_words_a03` | `unit_09_words` | recognize/P-REC | خوب | نمونهٔ target آشکار | app.choose/app.word_choose | task.unit_09_words_a03.prompt/خوب | بازبینی متخصص |
| `unit_09_words_a04` | `unit_09_words` | recognize/P-REC | چشم | نمونهٔ target آشکار | app.choose/app.word_choose | task.unit_09_words_a04.prompt/چشم | مصوت کوتاه/هجابندی نیازمند بازبینی |
| `unit_09_party_a01` | `unit_09_party` | listen/P-LSN | ج | نمونهٔ target آشکار | app.listen_instruction؛ نام/واج باز | task.unit_09_party_a01.prompt/ج | بازبینی متخصص |
| `unit_09_party_a02` | `unit_09_party` | listen/P-LSN | خ | نمونهٔ target آشکار | app.listen_instruction؛ نام/واج باز | task.unit_09_party_a02.prompt/خ | بازبینی متخصص |
| `unit_09_party_a03` | `unit_09_party` | recognize/P-REC | چ | نمونهٔ target آشکار | app.choose/app.word_choose | task.unit_09_party_a03.prompt/چ | بازبینی متخصص |
| `unit_09_party_a04` | `unit_09_party` | build_word/P-BLD | خرس | نمونهٔ target آشکار | app.build_word؛ target آشکار | null/null | مصوت کوتاه/هجابندی نیازمند بازبینی |
| `unit_09_party_a05` | `unit_09_party` | build_word/P-BLD | جا | نمونهٔ target آشکار | app.build_word؛ target آشکار | null/null | بازبینی متخصص |
| `unit_10_hear_a01` | `unit_10_hear` | listen/P-LSN | ب | نمونهٔ target آشکار | app.listen_instruction؛ نام/واج باز | task.unit_10_hear_a01.prompt/ب | بازبینی متخصص |
| `unit_10_hear_a02` | `unit_10_hear` | listen/P-LSN | م | نمونهٔ target آشکار | app.listen_instruction؛ نام/واج باز | task.unit_10_hear_a02.prompt/م | بازبینی متخصص |
| `unit_10_hear_a03` | `unit_10_hear` | listen/P-LSN | پ | نمونهٔ target آشکار | app.listen_instruction؛ نام/واج باز | task.unit_10_hear_a03.prompt/پ | بازبینی متخصص |
| `unit_10_hear_a04` | `unit_10_hear` | listen/P-LSN | ت | نمونهٔ target آشکار | app.listen_instruction؛ نام/واج باز | task.unit_10_hear_a04.prompt/ت | بازبینی متخصص |
| `unit_10_hear_a05` | `unit_10_hear` | listen/P-LSN | س | نمونهٔ target آشکار | app.listen_instruction؛ نام/واج باز | task.unit_10_hear_a05.prompt/س | بازبینی متخصص |
| `unit_10_shapes_a01` | `unit_10_shapes` | recognize/P-REC | ش | نمونهٔ target آشکار | app.choose/app.word_choose | task.unit_10_shapes_a01.prompt/ش | بازبینی متخصص |
| `unit_10_shapes_a02` | `unit_10_shapes` | recognize/P-REC | گ | نمونهٔ target آشکار | app.choose/app.word_choose | task.unit_10_shapes_a02.prompt/گ | بازبینی متخصص |
| `unit_10_shapes_a03` | `unit_10_shapes` | recognize/P-REC | چ | نمونهٔ target آشکار | app.choose/app.word_choose | task.unit_10_shapes_a03.prompt/چ | بازبینی متخصص |
| `unit_10_shapes_a04` | `unit_10_shapes` | dot_family/P-DOT | خ | نمونهٔ target آشکار | dot_family_instruction؛ جدید | task.unit_10_shapes_a04.prompt/خ | بازبینی متخصص |
| `unit_10_shapes_a05` | `unit_10_shapes` | dot_family/P-DOT | ز | نمونهٔ target آشکار | dot_family_instruction؛ جدید | task.unit_10_shapes_a05.prompt/ز | بازبینی متخصص |
| `unit_10_build_a01` | `unit_10_build` | build_word/P-BLD | گل | نمونهٔ target آشکار | app.build_word؛ target آشکار | null/null | مصوت کوتاه/هجابندی نیازمند بازبینی؛ ابهام واژگانی/تلفظ |
| `unit_10_build_a02` | `unit_10_build` | build_word/P-BLD | سیب | نمونهٔ target آشکار | app.build_word؛ target آشکار | null/null | بازبینی متخصص |
| `unit_10_build_a03` | `unit_10_build` | build_word/P-BLD | ماه | نمونهٔ target آشکار | app.build_word؛ target آشکار | null/null | بازبینی متخصص |
| `unit_10_build_a04` | `unit_10_build` | build_word/P-BLD | چای | نمونهٔ target آشکار | app.build_word؛ target آشکار | null/null | بازبینی متخصص |
| `unit_10_build_a05` | `unit_10_build` | build_word/P-BLD | کتاب | نمونهٔ target آشکار | app.build_word؛ target آشکار | null/null | مصوت کوتاه/هجابندی نیازمند بازبینی |
| `unit_10_edges_a01` | `unit_10_edges` | initial_sound/P-INI | ک | کوه | initial_sound_instruction؛ جدید | task.unit_10_edges_a01.prompt/کوه | بازبینی متخصص |
| `unit_10_edges_a02` | `unit_10_edges` | initial_sound/P-INI | ش | شیر | initial_sound_instruction؛ جدید | task.unit_10_edges_a02.prompt/شیر | بازبینی متخصص |
| `unit_10_edges_a03` | `unit_10_edges` | final_sound/P-FIN | ی | ماهی | final_sound_instruction؛ جدید | task.unit_10_edges_a03.prompt/ماهی | بازبینی متخصص |
| `unit_10_edges_a04` | `unit_10_edges` | final_sound/P-FIN | ر | بار | final_sound_instruction؛ جدید | task.unit_10_edges_a04.prompt/بار | بازبینی متخصص |
| `unit_10_edges_a05` | `unit_10_edges` | initial_sound/P-INI | ج | جاده | initial_sound_instruction؛ جدید | task.unit_10_edges_a05.prompt/جاده | د در سطح ۱ صریحاً معرفی نشده؛ ه پایانی غیرملفوظ؛ نقشه رسمی آن را پایه دوم می‌آورد؛ مصوت کوتاه/هجابندی نیازمند بازبینی |

## ۶. واژه‌های دارای blocker

| واژه | مشکل | تصمیم |
|---|---|---|
| دو، بود، دود، دور، در، خورشید، جاده | حرف د در سطح ۱ هدف مستقل آموزش ندارد | تا معرفی د، از ساخت/رمزگشایی مستقل خارج یا جایگزین شود |
| سه، نه، به، گربه، جوجه، جاده، خانه | ه پایانی غیرملفوظ؛ نقشه رسمی ۱۴۰۱–۰۲ این تمایز را پایه دوم می‌آورد | در صورت هم‌راستایی با پایه اول سنتی، فقط واژه آشنا/قصه‌شنوی یا انتقال به سطح بعد |
| ابر، در، پر، سر، پس، شب، تک، کتاب، گل، لب، دل، پل، گربه، جوجه، چشم، جاده، خانه، خرس، خورشید | مصوت کوتاه/ترکیب هجایی | هجابندی و واکه هر هجا ثبت شود؛ وجود یک حرف کشیده کافی نیست |
| پر، گل، سیر | ابهام معنایی/چندتلفظی | بافت، معنا و تلفظ هدف مشخص شود |
| خورشید | تلفظ /xoršid/؛ و در این واژه مثل /uː/ در خوب نیست | تا بازبینی واژه‌شناختی، از بانک رمزگشایی ساده خارج |

هر واژهٔ رمزگشایی باید wordId، صورت نرمال‌شده، تلفظ تأییدشده، هجابندی، توالی واجی/نویسه، واکه کوتاه/بلند هر هجا، requiredGraphemes، الگوهای خاص، بسامد/آشنایی، چندمعنایی، imageability، asset/audioRef و reviewStatus داشته باشد.

## ۷. صوت، تصویر و قصه

- listen: recordingText=writtenFallback=target؛ گیت متخصص برای نام حرف/واج.
- initial/final: recordingText=writtenFallback=واژه محرک، نه جواب.
- recognize/dot_family: audioRef و inventory لازم؛ صوت برای انتشار اختیاری.
- blend/build_word: audioRef و fallback باید null.
- task-level assetRefs در renderer فعلی نمایش داده نمی‌شوند؛ ۱۶ asset موجود عمدتاً شخصیت/پس‌زمینه‌اند، نه تصویر واژه.
- تصویر برای حرف لازم نیست؛ برای آگاهی واجی ممکن است پاسخ را لو دهد؛ برای آموزش معنی واژه فقط با renderer و asset slot واقعی استفاده شود.
- دو قصهٔ فعلی و ۹ صفحه به‌عنوان قصه‌شنوی/خواندن مشترک و درک شفاهی طبقه‌بندی شوند، نه متن decodable مستقل؛ متن کنترل‌شده باید جداگانه طراحی شود.

## ۸. گیت‌های انسانی و فنی

- EDU-01 تا EDU-14 در `docs/PERSIAN_LITERACY_RESEARCH_FA.md` باز هستند.
- prompt برای Initial/Final باید جدا شود؛ `listen_instruction` فعلی با واژه محرک سازگار نیست.
- Blend/BuildWord رفتار یکسان دارند؛ برای blending واجی renderer جدید لازم است.
- Match تا QA دستگاه و Segment/PositionalForm تا تعریف renderer آموزشی نباید در محتوا استفاده شوند.
- schema فعلی prompt/hint/feedback اختصاصی ندارد؛ هر تغییر schema به نسخه/مهاجرت/تست جدا نیاز دارد.
- validator فعلی tokenها را با codepoint می‌سنجد؛ اعراب/ZWNJ/grapheme cluster نیازمند ارتقای validator است.
- پایان lesson به معنی mastery نیست؛ هیچ آمار تسلط یا spaced repetition ادعا نشود.

## ۹. تصمیم این task

این سند draft برای ۴۴ درس/۱۶۷ فعالیت است؛ ۶ درس/۱۷ فعالیت موجود با شناسه ثابت و ۳۸ درس/۱۵۰ فعالیت پیشنهادی با candidate ID پوشش داده شده‌اند. هیچ canonical JSON، schema، generator، renderer، asset، audio inventory یا ID موجود تغییر نکرده است. `approvedForRelease=false` باقی می‌ماند.


## ۱۰. پیش‌نیازهای دقیق شش درس موجود

| ترتیب | lesson ID | هدف و پیش‌نیاز دقیق | ترتیب taskها | گیت/اصلاح لازم |
|---:|---|---|---|---|
| ۱ | `visual_shapes_01` — دوستی با نشانه‌ها | پیش‌نیاز حرفی ندارد؛ توجه دیداری/شنیداری و زبان شفاهی کافی است. این درس نخستین معرفی صریح آ، ب، م است. | `shape_aa` → `sound_be` → `shape_mim` | distractorهای ا، د، پ، ت، ن و و نباید به‌عنوان دانسته فرض شوند. audio «ب» باید مشخص کند نام حرف است یا واج /b/. |
| ۲ | `dots_02` — راز نقطه‌ها | آ، ب، م از درس ۱ معرفی شده‌اند. پ، ت، ن در همین درس به ترتیب معرفی می‌شوند؛ عضو خانواده فقط پس از معرفی خودش قابل استفاده در distractor است. | `dots_pe` → `sound_te` → `dots_nun` | ت در گزینه‌های task اول، ن در گزینه‌های task دوم و ی در task سوم پیش از معرفی صریح دیده می‌شوند؛ ترتیب گزینه‌ها باید اصلاح شود. |
| ۳ | `edge_sounds_03` — اول و آخر واژه | آ، ب، م، پ، ت، ن معرفی شده‌اند؛ «بابا» و «مادر» باید واژگان شفاهی آشنا باشند. هیچ‌یک از دو واژه نباید در این task به‌عنوان متن قابل رمزگشایی مستقل ارائه شوند. | `initial_baba` → `initial_madar` → `final_ab` | «مادر» محرک شنیداری است؛ fallback نوشتاری فقط کمک اختیاری است. گزینهٔ د در `final_ab` پیش‌نیاز ندارد و باید جایگزین شود. |
| ۴ | `blend_words_04` — صداها کنار هم | برای «آب» آ و ب معرفی شده‌اند. برای «باد» علاوه بر ب، ا و د لازم است؛ ا و د در این نقطه هدف آموزش نیستند. | `blend_ab` → `blend_bad` | `blend_ab` بازسازی نوشتاری با مدل آشکار است؛ `blend_bad` تا معرفی ا/د و تأیید واکه/هجا blocked است. |
| ۵ | `words_03` — کلمه‌های کوچک | برای ساخت «آب» آ/ب کافی است. «بابا» در renderer به‌صورت نمونهٔ آشکار است؛ پس matching واژه است نه خواندن مستقل. «باد» همان پیش‌نیازهای حل‌نشدهٔ ا/د را دارد. | `build_ab` → `word_baba` → `build_bad` | `word_baba` باید به‌عنوان matching برچسب بخورد، نه decoding. `build_bad` تا معرفی ا/د وارد مسیر آموزشی نشود. |
| ۶ | `garden_04` — جشن باغ نشانه‌ها | مرور آ، ب، م، پ، ت، ن و فعالیت‌های قبلی؛ این درس نباید نویسهٔ جدید را از distractor معرفی کند. | `sound_mim` → `sound_pe` → `build_ab_review` | گزینهٔ و در `sound_mim` هنوز معرفی نشده است. `build_ab_review` مرور تجمعی فوری است، نه مرور فاصله‌دار. |

### ۱۰.۱ ledger معرفی صریح در پایان هر درس

| پس از درس | نویسه‌های معرفی‌شده | نویسه‌های هنوز معرفی‌نشده |
|---|---|---|
| `visual_shapes_01` | آ، ب، م | ا، پ، ت، ن، د، و، ی و سایر حروف |
| `dots_02` | آ، ب، م، پ، ت، ن | ا، د، و، ی و سایر حروف |
| `edge_sounds_03` | بدون نویسه جدید؛ تمرین واج آغاز/پایان ب و م | ا، د، و، ی و سایر حروف |
| `blend_words_04` | بدون نویسه جدید | ا و د همچنان معرفی‌نشده‌اند؛ «باد» نباید decodable تلقی شود |
| `words_03` | بدون نویسه جدید | ا و د همچنان معرفی‌نشده‌اند؛ «بابا» فقط matching با مدل آشکار |
| `garden_04` | بدون نویسه جدید | و و ی و د همچنان معرفی‌نشده‌اند |

**قاعده مهم:** واژه‌ای که در prompt صوتی گفته می‌شود می‌تواند نویسه‌های خارج از ledger داشته باشد؛ اما باید در metadata نویسندگی `oral_only` باشد. اگر همان واژه در صفحه چاپ شود، کودک نباید ناخواسته به خواندن مستقل آن سنجیده شود.

