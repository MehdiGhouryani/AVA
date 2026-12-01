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
- هیچ‌یک از PRهای وابستگی merge نشدند؛ تغییرات عمده تا زمان migration مستقل و اجرای CI کامل متوقف‌اند.
