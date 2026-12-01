undefined

## ۱۰. نتیجهٔ بازبینی اولیهٔ PRهای Dependabot — ۲۰۲۶-۱۲-۰۱

- به‌روزرسانی‌های مستقل، چند ناسازگاری وابسته به هم را آشکار کردند:
  - AGP 9.5.3 حداقل Gradle 9.6.0 می‌خواهد؛ wrapper فعلی 8.11.1 است.
  - Kotlin Android plugin 2.4.21 حداقل Gradle 8.14.4 می‌خواهد و DSL قدیمی `kotlinOptions.jvmTarget` را رد می‌کند؛ پروژه هنوز روی این DSL است.
  - TypeScript 7 واردات side-effect فایل `src/index.css` را بدون declaration رد می‌کند.
  - Next 16.4.6 با نسخهٔ pin شده در `scripts/validate-payload-prototype.py` تعارض دارد.
  - Vite 8 و `@vitejs/plugin-react` 6 باید به‌صورت هماهنگ ارتقا یابند؛ هرکدام به‌تنهایی با peer range نسخهٔ دیگر ناسازگار است.
- PRهای `actions/setup-node@v7`، `@types/node@26` و `@types/react@19.3.3` تا این snapshot CI سبز داشتند؛ ارتقاهای major/toolchain merge نشدند.
- پیکربندی Dependabot گروه‌بندی شد تا Vite/plugin، Android toolchain و CMS framework در PRهای سازگار با هم بررسی شوند؛ سقف PR باز برای هر ecosystem به ۳ کاهش یافت.
- هیچ dependency به‌صورت مستقیم روی `main` ارتقا داده نشد؛ نسخه‌های فعلی تا عبور کامل CI حفظ شدند.
