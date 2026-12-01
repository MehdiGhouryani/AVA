undefined

## بروزرسانی ۲۰۲۶-۱۲-۰۱ — شمارش واقعی تست‌های Native در CI

- اجرای دوم workflow، [run 46613342984](https://github.com/MehdiGhouryani/AVA/actions/runs/46613342984)، روی commit `6239caaa03c549e6f3156f745bdf2319a0635888` با نتیجهٔ کلی **success** پایان یافت.
- JUnit XML گزارش داد: **۱۵۴ تست، ۰ failure، ۰ error و ۰ skipped**. این عدد اکنون شمار اجراشده است، نه شمار ایستای annotationهای سورس.
- `testDebugUnitTest` و `lintDebug` هر دو موفق شدند؛ audit، docs checker، Sync منابع، build وب و CMS typecheck/test/build نیز موفق شدند.
- خلاصه‌ساز JUnit در workflow از این پس همین شمار را در صفحهٔ اجرای GitHub Actions نمایش می‌دهد. APK/AAB ساخته نشد.
