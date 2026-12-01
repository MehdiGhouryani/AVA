undefined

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
