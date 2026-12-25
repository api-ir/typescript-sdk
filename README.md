<div dir="rtl">

# کیت توسعه‌ی رسمی TypeScript برای api.ir

با این SDK وب‌سرویس‌های api.ir را در هر پروژه‌ی سمت سرور Node.js، مثل Express، NestJS یا Next.js، فراخوانی کنید. این SDK فقط سمت سرور اجرا می‌شود.

نسخه‌ی `1.0.0`

**فهرست مطالب**

1. [معرفی api.ir](#۱-معرفی-apiir)
2. [ثبت‌نام و دریافت کلید](#۲-ثبتنام-و-دریافت-کلید)
3. [شروع سریع](#۳-شروع-سریع)
4. [قرارداد خروجی](#۴-قرارداد-خروجی)
5. [فهرست کامل وب‌سرویس‌ها](#۵-فهرست-کامل-وبسرویسها)
6. [راهنمای هر سرویس](#۶-راهنمای-هر-سرویس)
7. [سناریوهای پرکاربرد](#۷-سناریوهای-پرکاربرد)
8. [بررسی اتصال و کلید](#۸-بررسی-اتصال-و-کلید)
9. [مدیریت خطا](#۹-مدیریت-خطا)
10. [نکات امنیتی و عملیاتی](#۱۰-نکات-امنیتی-و-عملیاتی)
11. [پشتیبانی و منابع](#۱۱-پشتیبانی-و-منابع)

---

## ۱. معرفی api.ir

پلتفرم ابری **api.ir** وب‌سرویس‌های **احراز هویت، استعلام هویتی و بانکی، کد تایید (OTP) و پیامک** را یکجا و با **یک کلید یکپارچه** در اختیار کسب‌وکار شما می‌گذارد. همه‌ی سرویس‌ها **ساختار RESTful یکسان** دارند؛ یک بار متصل می‌شوید و هر قابلیت تازه را با چند خط کد به نرم‌افزارتان اضافه می‌کنید. با **پایداری بالای ۹۹.۹٪**، زیرساختی مطمئن برای رشد کسب‌وکارتان دارید. همین امروز بدون هزینه‌ی اولیه شروع کنید و فقط به اندازه‌ی مصرف بپردازید.

### ویژگی‌های کلیدی

- **پرداخت به‌ازای مصرف (PayAsYouGo)** که به‌ازای هر فراخوانی کسر می‌شود، و **نداشتن هزینه‌ی اولیه**
- **فعال‌سازی آنی و لحظه‌ای** پس از ساخت کلید در `https://p.api.ir`
- **سرویس‌های مدیریت‌شده با مدیریت لاگ** همه‌ی فراخوانی‌ها در پنل کاربری
- سرویس **Sandbox Echo** روی `https://s.api.ir/api/sandbox/echo` برای تست و پیاده‌سازی آسان
- **نمونه‌کدهای آماده برای تمامی زبان‌های برنامه‌نویسی و اکثر کتابخانه‌ها** از طریق `https://s.api.ir/code`
- ارائه‌ی **پروتکل OpenAPI به‌روز** به آدرس `https://s.api.ir/json` (همان ورودی ساخت این SDK)
- **مستندات تخصصی و حرفه‌ای** و **مستندات Postman** به آدرس `https://documenter.getpostman.com/view/40733477/2sAYJ7gJsi`
- ساخت **۵ کلید برای هر حساب کاربری به‌صورت رایگان** و اتصال **۵ نرم‌افزار یا پلتفرم**
- امکان **مدیریت IP و محدودیت برای هر کلید**
- استاندارد **Bearer Token** و ویژگی‌های بسیار دیگر که پیاده‌سازی و توسعه‌ی برنامه‌هایتان را جلو می‌اندازد
- **استاندارد پایداری بالای ۹۹.۹٪** با شفافیت — اطمینان از استفاده از یک **پلتفرم رده‌اول ایران**؛ در هر لحظه می‌توانید اپتایم سرویس‌ها را در `https://status.api.ir/status/api-ir` مشاهده نمایید

---

## ۲. ثبت‌نام و دریافت کلید

1. **ثبت‌نام:** در پنل کاربری `https://p.api.ir` حساب رایگان بسازید؛ هزینه‌ی اولیه ندارد.
2. **ساخت کلید:** در همان پنل یک کلید API بسازید. هر حساب **۵ کلید رایگان** دارد، کلید **آنی** فعال می‌شود و برای هر کلید می‌توانید **محدودیت IP** تعیین کنید.
3. **قرار دادن کلید در SDK:** کلید را کپی کنید و در متغیر محیطی `APIIR_TOKEN` سمت سرور قرار دهید، سپس به بخش ۳ بروید. اعتبار حساب و لاگ همه‌ی فراخوانی‌ها در همان پنل دیده می‌شود.

> برای هر نرم‌افزار یک کلید مجزا بسازید و پس از تحویل پروژه کلید را حذف کنید.

---

## ۳. شروع سریع

**پیش‌نیاز:** Node.js نسخه‌ی 22.19 به بالا

1. مخزن را دریافت کنید و بسازید:

</div>

```bash
git clone https://github.com/api-ir/typescript-sdk.git apiir
cd apiir
npm install
npm run build
```

<div dir="rtl">

2. کلید را در متغیر محیطی `APIIR_TOKEN` قرار دهید. سه تنظیم SDK کنار هم در فایل `src/config.ts` است و `token` و `timeout` از کد هم قابل تغییرند:

</div>

```ts
import { config } from "./src/index.js";

config.token = "YOUR_API_TOKEN";
config.timeout = 90;
```

<div dir="rtl">

3. نمونه‌ی زیر را در ریشه‌ی همان پوشه اجرا کنید.

> **هشدار:** این SDK را در کد سمت مرورگر به کار نبرید؛ کلید شما برای همه قابل دیدن می‌شود.

### نمونه کد شروع سریع

این نمونه بررسی می‌کند که کد ملی و شماره موبایل متعلق به یک نفر باشند:

</div>

```ts
import { shahkar } from "./src/index.js";

const result = await shahkar("0010007700", "09120000000", false);

if (!result.success) {
  console.log(result.message);
} else {
  console.log(result.data ? "تطابق دارد" : "تطابق ندارد");
}
```

<div dir="rtl">

### احراز هویت

کلید را در پنل `https://p.api.ir` بسازید و در متغیر محیطی `APIIR_TOKEN` یا مقدار `token` فایل `config.ts` قرار دهید؛ همیشه سمت سرور. SDK آن را در هدر `Authorization` همه‌ی درخواست‌ها می‌فرستد و هیچ سرویسی پارامتر کلید ندارد. کلید تنظیم‌نشده یا نامعتبر، خروجی ناموفق با کد `401` می‌دهد. کلید را فقط سمت سرور نگه دارید.

### تنظیم Timeout

مقدار سراسری **۹۰ ثانیه** است و با مقدار `timeout` در `config.ts` تغییر می‌کند. برای تغییر آن در یک فراخوانی، آرگومان آخر یا فیلد `timeout` ورودی را بر حسب ثانیه بدهید:

</div>

```ts
import { shahkar } from "./src/index.js";

const result = await shahkar("0010007700", "09120000000", false, 20);
```

<div dir="rtl">

با پایان این زمان، خروجی ناموفق است و دلیل آن در `message` می‌آید؛ هیچ استثنایی پرتاب نمی‌شود.

### اعتبارسنجی SSL

مقدار `sslVerify` در `config.ts` پیش‌فرض فعال است و برای همه‌ی سرویس‌ها یکسان اعمال می‌شود. این مقدار باید در خود فایل و پیش از اولین import تنظیم شود. راه‌حل درست خطای گواهی، به‌روزرسانی Node.js یا گواهی‌های ریشه‌ی سرور است.

> **هشدار:** خاموش کردن اعتبارسنجی SSL کلید و داده‌های شما را در معرض شنود قرار می‌دهد. فقط به‌صورت موقت و برای عیب‌یابی از آن استفاده کنید.

---

## ۴. قرارداد خروجی

همه‌ی سرویس‌ها در هر شرایطی یک `Promise` از `ApiResult` با این چهار عضو برمی‌گردانند:

| عضو | نوع | معنا |
|---|---|---|
| `success` | `boolean` | فقط وقتی `true` است که سرویس موفق اعلام کرده باشد |
| `code` | `number` | کد سرویس؛ پیش از دریافت پاسخ `0` |
| `message` | `string` یا `null` | پیام سرویس یا دلیل خطا؛ اگر سرویس پیامی نفرستد خالی است |
| `data` | نوع همان سرویس یا `null` | نتیجه‌ی سرویس؛ در حالت خطا معمولاً خالی |

> **همیشه اول `success` را بررسی کنید، سپس در صورت `null` نبودن `data`، مقدار آن را بخوانید.**

الگوی استاندارد استفاده:

</div>

```ts
import { shahkar } from "./src/index.js";

const result = await shahkar("0010007700", "09120000000", false);

if (!result.success) {
  console.log(result.message);
} else {
  const data = result.data;
  console.log(data);
}
```

<div dir="rtl">

موفق بودن یعنی درخواست پردازش شده است، نه مثبت بودن نتیجه. در سرویس‌های تطبیق، `success` برابر `true` و `data` برابر `false` یعنی «تطابق ندارد».

---

## ۵. فهرست کامل وب‌سرویس‌ها

همه‌ی ۷۲ سرویس به ترتیب مستندات رسمی:

| سرویس | نام فارسی | شرح مختصر | پیاده‌سازی |
|---|---|---|---|
| `Echo` | Echo | تست و پیاده‌سازی رایگان با ساختاری یکسان با سایر وب‌سرویس‌ها | [echo.ts](src/services/echo.ts) |
| `Shahkar` | احراز هویت شاهکار | تطبیق کد ملی با شماره موبایل؛ استعلام رمزشده، پشتیبانی از اشخاص حقوقی | [shahkar.ts](src/services/shahkar.ts) |
| `ShahkarLite` | احراز هویت شاهکار Lite | نسخه Lite شاهکار؛ تطبیق کد ملی با موبایل، مناسب کسب‌وکارهای کوچک | [shahkar-lite.ts](src/services/shahkar-lite.ts) |
| `ShahkarPro` | احراز هویت شاهکار Pro | نسخه Pro شاهکار با پایداری بالاتر، مناسب سازمان‌ها و کسب‌وکارهای بزرگ | [shahkar-pro.ts](src/services/shahkar-pro.ts) |
| `PersonInfo` | استعلام مشخصات هویتی | استعلام مشخصات هویتی و زنده بودن فرد با کد ملی و تاریخ تولد | [person-info.ts](src/services/person-info.ts) |
| `PersonData` | استعلام مشخصات هویتی 2 | استعلام مشخصات هویتی و زنده بودن به‌همراه عکس کارت ملی | [person-data.ts](src/services/person-data.ts) |
| `CardMatch` | تطبیق کد ملی با کارت بانکی | اطمینان از تعلق کارت بانکی به کد ملی مشتری | [card-match.ts](src/services/card-match.ts) |
| `CardMobileMatch` | تطبیق کارت بانکی با موبایل | اطمینان از تعلق کارت بانکی به شماره موبایل مشتری | [card-mobile-match.ts](src/services/card-mobile-match.ts) |
| `IbanMatch` | تطبیق کد ملی با شبا | اطمینان از تعلق شماره شبا به کد ملی مشتری | [iban-match.ts](src/services/iban-match.ts) |
| `IbanMatchPro` | تطبیق کد ملی با شبا پرو (سیاح) | تطبیق شبا با کد ملی بدون تاریخ تولد (سیاح) | [iban-match-pro.ts](src/services/iban-match-pro.ts) |
| `Call` | وب سرویس تماس تلفنی | برقراری تماس تلفنی و پخش پیام صوتی برای فهرستی از شماره‌ها | [call.ts](src/services/call.ts) |
| `CallOTP` | وب سرویس OTP تلفنی | اعلام کد یک‌بارمصرف از طریق تماس تلفنی، پشتیبان پیامک | [call-otp.ts](src/services/call-otp.ts) |
| `CallOTPalt` | وب سرویس OTP تلفنی alt | اعلام کد یک‌بارمصرف با تماس تلفنی روی شبکه‌ی مجزا، پشتیبان CallOTP | [call-otp-alt.ts](src/services/call-otp-alt.ts) |
| `SmsOTP` | وب سرویس OTP پیامکی | ارسال کد یا رمز یک‌بارمصرف پیامکی به تمامی شماره‌ها | [sms-otp.ts](src/services/sms-otp.ts) |
| `SendSms` | ارسال پیامک خدماتی | ارسال انواع پیامک با خط اختصاصی و خدماتی به فهرستی از شماره‌ها | [send-sms.ts](src/services/send-sms.ts) |
| `VideoVerify` | احراز ویدئویی بایومتریک | احراز هویت بایومتریک ویدئویی با تطبیق چهره، زنده‌سنجی و گفتار | [video-verify.ts](src/services/video-verify.ts) |
| `Enamad` | استعلام دارنده اینماد | استعلام وضعیت نماد اعتماد الکترونیکی یک وب‌سایت | [enamad.ts](src/services/enamad.ts) |
| `EducationalExemption` | استعلام معافیت تحصیلی | استعلام وضعیت معافیت تحصیلی و تاریخ شروع و پایان آن | [educational-exemption.ts](src/services/educational-exemption.ts) |
| `IsHoliday` | استعلام تعطیلی امروز | تعیین تعطیل بودن امروز برای اجرا یا توقف سرویس‌ها | [is-holiday.ts](src/services/is-holiday.ts) |
| `VehicleInfoOtp` | سرویس رمز OTP دریافت مشخصات و مدل خودرو | ارسال کد یک‌بارمصرف به مالک خودرو، پیش‌نیاز `VehicleInfo` | [vehicle-info-otp.ts](src/services/vehicle-info-otp.ts) |
| `VehicleInfo` | احراز مالکیت و مشخصات و مدل خودرو | استعلام مدل، سیستم، کاربری و رنگ خودرو با کد یک‌بارمصرف مالک | [vehicle-info.ts](src/services/vehicle-info.ts) |
| `Wallpaper` | وب سرویس بگراند پویا برنامه | دریافت روزانه‌ی تصویر پس‌زمینه‌ی جدید برای نرم‌افزار یا سایت | [wallpaper.ts](src/services/wallpaper.ts) |
| `IPLocation` | وب سرویس تشخیص موقعیت IP | دریافت موقعیت جغرافیایی یک IP | [ip-location.ts](src/services/ip-location.ts) |
| `CheckEmail` | اعتبار سنجی ایمیل | استعلام صحت آدرس و فعال بودن یک ایمیل | [check-email.ts](src/services/check-email.ts) |
| `IPIsIran` | وب سرویس تشخیص IP ایرانی | تشخیص ایرانی بودن IP کاربر | [ip-is-iran.ts](src/services/ip-is-iran.ts) |
| `MyIP` | وب سرویس دریافت IP برنامه (کلاینت) | دریافت IP برنامه برای بررسی اتصال و تنظیم محدودیت IP کلیدها | [my-ip.ts](src/services/my-ip.ts) |
| `BankAccountInfo` | استعلام شبا با شماره حساب | استعلام شماره شبای متعلق به یک شماره حساب بانکی | [bank-account-info.ts](src/services/bank-account-info.ts) |
| `BankCardInfo` | استعلام مشخصات کارت بانکی | استعلام نام دارنده، شماره شبا و شماره حساب از شماره کارت | [bank-card-info.ts](src/services/bank-card-info.ts) |
| `CardInfo` | استعلام نام مالک کارت بانکی | استعلام نام صاحب یک کارت بانکی | [card-info.ts](src/services/card-info.ts) |
| `CardToIban` | سرویس تبدیل کارت به شبا | دریافت مشخصات شبای یک کارت بانکی | [card-to-iban.ts](src/services/card-to-iban.ts) |
| `IbanInfo` | استعلام نام دارنده شبا | استعلام نام شخص، نام بانک و فعال بودن شبا | [iban-info.ts](src/services/iban-info.ts) |
| `CompanyInfo` | استعلام شخص حقوقی | استعلام اطلاعات ثبتی شخص حقوقی با شناسه ملی | [company-info.ts](src/services/company-info.ts) |
| `CompanyMembers` | استعلام اعضای هیئت مدیره | فهرست اعضای هیئت مدیره و سهامداران شرکت با سمت‌ها | [company-members.ts](src/services/company-members.ts) |
| `CompanyNewspapers` | استعلام اگهی های روزنامه رسمی | استعلام آگهی‌های منتشرشده‌ی شرکت در روزنامه‌های رسمی | [company-newspapers.ts](src/services/company-newspapers.ts) |
| `CompanySignatories` | استعلام صاحبین حق امضا شرکت‌ها | فهرست صاحبان حق امضای شرکت طبق روزنامه رسمی | [company-signatories.ts](src/services/company-signatories.ts) |
| `TaxRecords` | استعلام پرونده ها مالیاتی | استعلام پرونده‌های مالیاتی و وضعیت ثبت‌نام اشخاص حقیقی و حقوقی | [tax-records.ts](src/services/tax-records.ts) |
| `GeoToAddress` | تبدیل لوکیشن به آدرس | تبدیل مختصات جغرافیایی به استان، شهر و آدرس | [geo-to-address.ts](src/services/geo-to-address.ts) |
| `PostalCodeInfo` | سرویس استعلام کدپستی | استعلام آدرس دقیق یک کد پستی از پست | [postal-code-info.ts](src/services/postal-code-info.ts) |
| `PostalCodePro` | سرویس استعلام کدپستی نسخه Pro | استعلام آدرس دقیق کد پستی به‌همراه موقعیت جغرافیایی | [postal-code-pro.ts](src/services/postal-code-pro.ts) |
| `PostalTracking` | سرویس رهیگیری بسته پستی | پیگیری وضعیت و رویدادهای مرسوله‌ی پستی با کد رهگیری | [postal-tracking.ts](src/services/postal-tracking.ts) |
| `PostalCodeLocation` | سرویس دریافت لوکیشن با کدپستی | دریافت موقعیت جغرافیایی یک کد پستی | [postal-code-location.ts](src/services/postal-code-location.ts) |
| `ChatGPT` | وب سرویس Chat GPT | دسترسی به GPT نسخه ۴ برای پردازش متن | [chat-gpt.ts](src/services/chat-gpt.ts) |
| `TextToSpeech` | تبدیل متن به صوت با هوش مصنوعی بومی | تبدیل متن کوتاه به صوت با هوش مصنوعی بومی | [text-to-speech.ts](src/services/text-to-speech.ts) |
| `Sana` | استعلام سامانه ثنا | استعلام داشتن یا نداشتن شماره ثنا برای شخص حقیقی یا حقوقی | [sana.ts](src/services/sana.ts) |
| `UnpaidCheque` | استعلام تعداد چک برگشتی | استعلام تعداد و مبلغ چک‌های برگشتی (سطح ۲) | [unpaid-cheque.ts](src/services/unpaid-cheque.ts) |
| `UnpaidChequeLite` | استعلام تعداد چک برگشتی Lite | استعلام فقط تعداد چک‌های برگشتی فرد | [unpaid-cheque-lite.ts](src/services/unpaid-cheque-lite.ts) |
| `UnpaidChequePro` | استعلام تعداد چک برگشتی پرو | استعلام تعداد، مبلغ و فهرست چک‌های برگشتی با شعبه | [unpaid-cheque-pro.ts](src/services/unpaid-cheque-pro.ts) |
| `ChequeColor` | استعلام رنگ چک صیادی | استعلام رنگ چک صیادی برای سنجش ریسک معامله | [cheque-color.ts](src/services/cheque-color.ts) |
| `ChequeInfo` | استعلام مشخصات چک صیادی | استعلام مشخصات کامل چک صیادی با شناسه چک | [cheque-info.ts](src/services/cheque-info.ts) |
| `License` | استعلام اعتبار مجوز شغلی | استعلام اعتبار مجوز شغلی (پروانه کسب) با کد پیگیری | [license.ts](src/services/license.ts) |
| `MedicalLicense` | استعلام اعتبار پروانه پزشکی | استعلام اعتبار پروانه پزشکی | [medical-license.ts](src/services/medical-license.ts) |
| `ActiveLoans` | استعلام تسهیلات فعال بانکی | استعلام تسهیلات و وام‌های فعال، مانده بدهی و معوقات | [active-loans.ts](src/services/active-loans.ts) |
| `PassportStatus` | استعلام وضعیت پاسپورت | استعلام اعتبار و وضعیت گذرنامه‌ی فرد | [passport-status.ts](src/services/passport-status.ts) |
| `DrivingScore` | استعلام نمره منفی گواهینامه | استعلام نمره منفی گواهینامه و اجازه‌ی رانندگی | [driving-score.ts](src/services/driving-score.ts) |
| `DrivingLicense` | استعلام گواهینامه رانندگی جدید | استعلام اعتبار گواهینامه رانندگی (نسخه جدید) | [driving-license.ts](src/services/driving-license.ts) |
| `MilitaryStatus` | استعلام خدمت سربازی | استعلام وضعیت نظام وظیفه با کد ملی و تاریخ تولد | [military-status.ts](src/services/military-status.ts) |
| `ActivePlatesPro` | استعلام پلاک های فعال پرو | فهرست پلاک‌های فعال فرد فقط با کد ملی، همراه با محل شماره‌گذاری | [active-plates-pro.ts](src/services/active-plates-pro.ts) |
| `ActivePlates` | استعلام پلاک های فعال | فهرست پلاک‌های فعال فرد با وضعیت فک و تاریخ | [active-plates.ts](src/services/active-plates.ts) |
| `PlateHistory` | استعلام تاریخچه پلاک | تاریخچه‌ی پلاک، مدل خودرو و تاریخ نصب و فک | [plate-history.ts](src/services/plate-history.ts) |
| `VehicleDocument` | استعلام کارت و سند خودرو | استعلام وضعیت کارت خودرو و سند مالکیت | [vehicle-document.ts](src/services/vehicle-document.ts) |
| `TechnicalInspection` | وب سرویس معاینه فنی خودرو | استعلام معاینه فنی خودرو یا موتورسیکلت و تاریخ انقضای آن | [technical-inspection.ts](src/services/technical-inspection.ts) |
| `VehicleViolationSummary` | وب سرویس استعلام جمعی خلافی خودرو | استعلام جمع خلافی‌های خودرو با شناسه قبض و پرداخت | [vehicle-violation-summary.ts](src/services/vehicle-violation-summary.ts) |
| `VehicleViolation` | وب سرویس استعلام خلافی خودرو | استعلام خلافی‌های خودرو با جزئیات هر تخلف | [vehicle-violation.ts](src/services/vehicle-violation.ts) |
| `NationalityStatus` | استعلام وضعیت اتباع | استعلام اعتبار کارت اتباع از مراجع انتظامی | [nationality-status.ts](src/services/nationality-status.ts) |
| `WatterBill` | وب سرویس قبض آب | بررسی وضعیت پرداخت و بدهی قبض آب | [watter-bill.ts](src/services/watter-bill.ts) |
| `WatterBillInfo` | وب سرویس قبض آب با جزئیات | وضعیت پرداخت قبض آب به‌همراه مشخصات مشترک | [watter-bill-info.ts](src/services/watter-bill-info.ts) |
| `GasBill` | وب سرویس قبض گاز | بررسی وضعیت پرداخت و بدهی قبض گاز | [gas-bill.ts](src/services/gas-bill.ts) |
| `GasBillInfo` | وب سرویس قبض گاز با جزئیات | وضعیت پرداخت قبض گاز به‌همراه مشخصات اشتراک | [gas-bill-info.ts](src/services/gas-bill-info.ts) |
| `PowerBill` | وب سرویس قبض برق | بررسی وضعیت پرداخت و بدهی قبض برق | [power-bill.ts](src/services/power-bill.ts) |
| `PowerBillInfo` | وب سرویس قبض برق با جزئیات | وضعیت پرداخت قبض برق به‌همراه مشخصات مشترک | [power-bill-info.ts](src/services/power-bill-info.ts) |
| `MobileBill` | وب سرویس قبض موبایل | بررسی وضعیت پرداخت و بدهی قبض موبایل | [mobile-bill.ts](src/services/mobile-bill.ts) |
| `TelBill` | وب سرویس قبض تلفن ثابت | بررسی وضعیت پرداخت و بدهی قبض تلفن ثابت | [tel-bill.ts](src/services/tel-bill.ts) |

---

## ۶. راهنمای هر سرویس

همه‌ی سرویس‌ها به‌جز `Echo` از اعتبار حساب مصرف می‌کنند. همه‌ی توابع و تایپ‌ها از `index.ts` وارد می‌شوند.

### Echo — Echo

تست و پیاده‌سازی رایگان با ساختاری یکسان با سایر وب‌سرویس‌ها.

| پارامتر | نوع | اجباری | توضیح | نمونه‌مقدار |
|---|---|---|---|---|
| `name` | رشته | بله | نام شما | `علی` |

</div>

```ts
import { echo } from "./src/index.js";

const result = await echo("علی");

if (!result.success) {
  console.log(result.message);
} else {
  console.log(result.data?.greeting);
}
```

<div dir="rtl">

نمونه‌ی `data`:

</div>

```json
{
  "greeting": "سلام علی",
  "job": "Developer",
  "quirks": [
    "..."
  ],
  "tokenStatus": false
}
```

<div dir="rtl">

**نکته:** این سرویس رایگان است و برای بررسی اتصال و کلید پیش از پیاده‌سازی مناسب است (بخش ۸).

### احراز هویت شاهکار — Shahkar

تطبیق کد ملی با شماره موبایل؛ استعلام رمزشده، پشتیبانی از اشخاص حقوقی.

| پارامتر | نوع | اجباری | توضیح | نمونه‌مقدار |
|---|---|---|---|---|
| `nationalCode` | رشته | بله | کد ملی یا شناسه ملی | `0010007700` |
| `mobile` | رشته | بله | شماره موبایل با قالب 09120001111 | `09120000000` |
| `isCompany` | بولی | بله | شخص حقوقی `true` و شخص حقیقی `false` | `false` |

</div>

```ts
import { shahkar } from "./src/index.js";

const result = await shahkar("0010007700", "09120000000", false);

if (!result.success) {
  console.log(result.message);
} else {
  console.log(result.data ? "تطابق دارد" : "تطابق ندارد");
}
```

<div dir="rtl">

نمونه‌ی `data`:

</div>

```json
true
```

<div dir="rtl">

**نکته:** برای شخص حقوقی، شناسه ملی را در `nationalCode` و `true` را در `isCompany` بدهید.

### احراز هویت شاهکار Lite — ShahkarLite

نسخه Lite شاهکار؛ تطبیق کد ملی با موبایل، مناسب کسب‌وکارهای کوچک.

| پارامتر | نوع | اجباری | توضیح | نمونه‌مقدار |
|---|---|---|---|---|
| `nationalCode` | رشته | بله | کد ملی | `0010007700` |
| `mobile` | رشته | بله | شماره موبایل با قالب 09120001111 | `09120000000` |

</div>

```ts
import { shahkarLite } from "./src/index.js";

const result = await shahkarLite("0010007700", "09120000000");

if (!result.success) {
  console.log(result.message);
} else {
  console.log(result.data ? "تطابق دارد" : "تطابق ندارد");
}
```

<div dir="rtl">

نمونه‌ی `data`:

</div>

```json
true
```

<div dir="rtl">

### احراز هویت شاهکار Pro — ShahkarPro

نسخه Pro شاهکار با پایداری بالاتر، مناسب سازمان‌ها و کسب‌وکارهای بزرگ.

| پارامتر | نوع | اجباری | توضیح | نمونه‌مقدار |
|---|---|---|---|---|
| `nationalCode` | رشته | بله | کد ملی یا شناسه ملی | `0010007700` |
| `mobile` | رشته | بله | شماره موبایل با قالب 09120001111 | `09120000000` |
| `isCompany` | بولی | بله | شخص حقوقی `true` و شخص حقیقی `false` | `false` |

</div>

```ts
import { shahkarPro } from "./src/index.js";

const result = await shahkarPro("0010007700", "09120000000", false);

if (!result.success) {
  console.log(result.message);
} else {
  console.log(result.data ? "تطابق دارد" : "تطابق ندارد");
}
```

<div dir="rtl">

نمونه‌ی `data`:

</div>

```json
true
```

<div dir="rtl">

**نکته:** برای شخص حقوقی، شناسه ملی را در `nationalCode` و `true` را در `isCompany` بدهید.

### استعلام مشخصات هویتی — PersonInfo

استعلام مشخصات هویتی و زنده بودن فرد با کد ملی و تاریخ تولد.

| پارامتر | نوع | اجباری | توضیح | نمونه‌مقدار |
|---|---|---|---|---|
| `nationalCode` | رشته | بله | کد ملی | `0010007700` |
| `birthDate` | رشته | بله | تاریخ تولد شمسی با قالب 1370/1/1 | `1371/1/1` |

</div>

```ts
import { personInfo } from "./src/index.js";

const result = await personInfo("0010007700", "1371/1/1");

if (!result.success) {
  console.log(result.message);
} else {
  console.log(result.data?.firstName, result.data?.lastName);
}
```

<div dir="rtl">

نمونه‌ی `data`:

</div>

```json
{
  "nationalCode": "0010007700",
  "firstName": "محسن",
  "lastName": "اکبری",
  "fatherName": "علی",
  "gender": 1,
  "alive": true
}
```

<div dir="rtl">

**نکته:** استفاده از این سرویس به سطح مجوز trust level نیاز دارد.

### استعلام مشخصات هویتی 2 — PersonData

استعلام مشخصات هویتی و زنده بودن به‌همراه عکس کارت ملی.

| پارامتر | نوع | اجباری | توضیح | نمونه‌مقدار |
|---|---|---|---|---|
| `nationalCode` | رشته | بله | کد ملی | `0010007700` |
| `birthDate` | رشته | بله | تاریخ تولد شمسی با قالب 1370/1/1 | `1371/1/1` |

</div>

```ts
import { personData } from "./src/index.js";

const result = await personData("0010007700", "1371/1/1");

if (!result.success) {
  console.log(result.message);
} else {
  console.log(result.data?.firstName, result.data?.lastName);
}
```

<div dir="rtl">

نمونه‌ی `data`:

</div>

```json
{
  "nationalCode": "0010007700",
  "firstName": "علی",
  "lastName": "رضایی",
  "fatherName": "محمد",
  "gender": 1,
  "alive": true,
  "imageBase64": "iVBORw0KGgoAAAANSUhEUgAA..."
}
```

<div dir="rtl">

**نکته:** این سرویس با مجوز به سازمان‌ها و شرکت‌ها ارائه می‌شود. فیلد `imageBase64` فقط در صورت وجود تصویر مقدار دارد.

### تطبیق کد ملی با کارت بانکی — CardMatch

اطمینان از تعلق کارت بانکی به کد ملی مشتری.

| پارامتر | نوع | اجباری | توضیح | نمونه‌مقدار |
|---|---|---|---|---|
| `nationalCode` | رشته | بله | کد ملی | `0010007700` |
| `birthDate` | رشته | بله | تاریخ تولد شمسی با قالب 1370/1/1 | `1371/1/1` |
| `cardNumber` | رشته | بله | شماره کارت بانکی ۱۶ رقمی | `6037990000000000` |

</div>

```ts
import { cardMatch } from "./src/index.js";

const result = await cardMatch("0010007700", "1371/1/1", "6037990000000000");

if (!result.success) {
  console.log(result.message);
} else {
  console.log(result.data ? "تطابق دارد" : "تطابق ندارد");
}
```

<div dir="rtl">

نمونه‌ی `data`:

</div>

```json
true
```

<div dir="rtl">

**نکته:** شماره کارت را بدون فاصله بفرستید.

### تطبیق کارت بانکی با موبایل — CardMobileMatch

اطمینان از تعلق کارت بانکی به شماره موبایل مشتری.

| پارامتر | نوع | اجباری | توضیح | نمونه‌مقدار |
|---|---|---|---|---|
| `mobile` | رشته | بله | شماره موبایل با قالب 09120001111 | `09120000000` |
| `cardNumber` | رشته | بله | شماره کارت بانکی ۱۶ رقمی | `6037990000000000` |

</div>

```ts
import { cardMobileMatch } from "./src/index.js";

const result = await cardMobileMatch("09120000000", "6037990000000000");

if (!result.success) {
  console.log(result.message);
} else {
  console.log(result.data ? "تطابق دارد" : "تطابق ندارد");
}
```

<div dir="rtl">

نمونه‌ی `data`:

</div>

```json
true
```

<div dir="rtl">

**نکته:** شماره کارت را بدون فاصله بفرستید.

### تطبیق کد ملی با شبا — IbanMatch

اطمینان از تعلق شماره شبا به کد ملی مشتری.

| پارامتر | نوع | اجباری | توضیح | نمونه‌مقدار |
|---|---|---|---|---|
| `nationalCode` | رشته | بله | کد ملی | `0010007700` |
| `birthDate` | رشته | بله | تاریخ تولد شمسی با قالب 1370/1/1 | `1371/1/1` |
| `iban` | رشته | بله | شماره شبا ۲۶ نویسه‌ای با پیشوند IR | `IR820540102680020817909002` |

</div>

```ts
import { ibanMatch } from "./src/index.js";

const result = await ibanMatch("0010007700", "1371/1/1", "IR820540102680020817909002");

if (!result.success) {
  console.log(result.message);
} else {
  console.log(result.data ? "تطابق دارد" : "تطابق ندارد");
}
```

<div dir="rtl">

نمونه‌ی `data`:

</div>

```json
true
```

<div dir="rtl">

### تطبیق کد ملی با شبا پرو (سیاح) — IbanMatchPro

تطبیق شبا با کد ملی بدون تاریخ تولد (سیاح).

| پارامتر | نوع | اجباری | توضیح | نمونه‌مقدار |
|---|---|---|---|---|
| `nationalCode` | رشته | بله | کد ملی | `0010007700` |
| `iban` | رشته | بله | شماره شبا ۲۶ نویسه‌ای با پیشوند IR | `IR820540102680020817909002` |

</div>

```ts
import { ibanMatchPro } from "./src/index.js";

const result = await ibanMatchPro("0010007700", "IR820540102680020817909002");

if (!result.success) {
  console.log(result.message);
} else {
  console.log(result.data ? "تطابق دارد" : "تطابق ندارد");
}
```

<div dir="rtl">

نمونه‌ی `data`:

</div>

```json
true
```

<div dir="rtl">

### وب سرویس تماس تلفنی — Call

برقراری تماس تلفنی و پخش پیام صوتی برای فهرستی از شماره‌ها.

| پارامتر | نوع | اجباری | توضیح | نمونه‌مقدار |
|---|---|---|---|---|
| `voiceID` | رشته | بله | شناسه فایل صوتی | `397FB7F7-38A5-4748-A72B-352FF36B0D71` |
| `numbers` | فهرست رشته‌ها | بله | فهرست شماره‌های موبایل یا تلفن ثابت | <code dir="ltr">["09120000000", "02112345678"]</code> |

</div>

```ts
import { call } from "./src/index.js";

const result = await call("397FB7F7-38A5-4748-A72B-352FF36B0D71", ["09120000000", "02112345678"]);

if (!result.success) {
  console.log(result.message);
} else {
  console.log(result.data ? "تماس ثبت شد" : "تماس ثبت نشد");
}
```

<div dir="rtl">

نمونه‌ی `data`:

</div>

```json
true
```

<div dir="rtl">

**نکته:** این سرویس تماس واقعی برقرار می‌کند.

### وب سرویس OTP تلفنی — CallOTP

اعلام کد یک‌بارمصرف از طریق تماس تلفنی، پشتیبان پیامک.

| پارامتر | نوع | اجباری | توضیح | نمونه‌مقدار |
|---|---|---|---|---|
| `code` | رشته | بله | کد یک‌بارمصرف | `12345` |
| `number` | رشته | بله | شماره موبایل یا تلفن ثابت | `09121112222` |

</div>

```ts
import { callOtp } from "./src/index.js";

const result = await callOtp("12345", "09121112222");

if (!result.success) {
  console.log(result.message);
} else {
  console.log(result.data ? "تماس ثبت شد" : "تماس ثبت نشد");
}
```

<div dir="rtl">

نمونه‌ی `data`:

</div>

```json
true
```

<div dir="rtl">

**نکته:** این سرویس تماس واقعی برقرار می‌کند. قالب شماره: موبایل `09121112222` یا تلفن ثابت `02122228888`.

### وب سرویس OTP تلفنی alt — CallOTPalt

اعلام کد یک‌بارمصرف با تماس تلفنی روی شبکه‌ی مجزا، پشتیبان CallOTP.

| پارامتر | نوع | اجباری | توضیح | نمونه‌مقدار |
|---|---|---|---|---|
| `code` | رشته | بله | کد یک‌بارمصرف | `1234` |
| `number` | رشته | بله | شماره موبایل یا تلفن ثابت | `09121112222` |

</div>

```ts
import { callOtpAlt } from "./src/index.js";

const result = await callOtpAlt("1234", "09121112222");

if (!result.success) {
  console.log(result.message);
} else {
  console.log(result.data ? "تماس ثبت شد" : "تماس ثبت نشد");
}
```

<div dir="rtl">

نمونه‌ی `data`:

</div>

```json
true
```

<div dir="rtl">

**نکته:** این سرویس تماس واقعی برقرار می‌کند. شبکه‌ی آن از `CallOTP` مجزا است.

### وب سرویس OTP پیامکی — SmsOTP

ارسال کد یا رمز یک‌بارمصرف پیامکی به تمامی شماره‌ها.

| پارامتر | نوع | اجباری | توضیح | نمونه‌مقدار |
|---|---|---|---|---|
| `code` | رشته | بله | کد یا رمز | `123456` |
| `mobile` | رشته | بله | شماره موبایل با قالب 09120001111 | `09120000000` |
| `template` | عدد صحیح | خیر | قالب پیامک؛ مقدارها در نکته آمده است | `1` |

</div>

```ts
import { smsOtp } from "./src/index.js";

const result = await smsOtp("123456", "09120000000");

if (!result.success) {
  console.log(result.message);
} else {
  console.log(result.data ? "ارسال شد" : "ارسال نشد");
}
```

<div dir="rtl">

نمونه‌ی `data`:

</div>

```json
true
```

<div dir="rtl">

**نکته:** این سرویس پیامک واقعی ارسال می‌کند. مقدارهای `template`: کد = ۰، کد ورود = ۱، کد تایید = ۲، رمز = ۳ و رمز ورود = ۴. برای افزودن خودکار نام کسب‌وکار به پایان پیامک، احراز سطح ۱ را با اینماد انجام دهید یا تیکت پشتیبانی ثبت کنید.

### ارسال پیامک خدماتی — SendSms

ارسال انواع پیامک با خط اختصاصی و خدماتی به فهرستی از شماره‌ها.

| پارامتر | نوع | اجباری | توضیح | نمونه‌مقدار |
|---|---|---|---|---|
| `message` | رشته | بله | متن پیامک | `بسته شما ارسال شد` |
| `mobiles` | فهرست رشته‌ها | بله | فهرست شماره‌های موبایل | <code dir="ltr">["09120001111", "09120002222"]</code> |

</div>

```ts
import { sendSms } from "./src/index.js";

const result = await sendSms("بسته شما ارسال شد", ["09120001111", "09120002222"]);

if (!result.success) {
  console.log(result.message);
} else {
  console.log(result.data);
}
```

<div dir="rtl">

نمونه‌ی `data`:

</div>

```json
1
```

<div dir="rtl">

**نکته:** این سرویس پیامک واقعی ارسال می‌کند. متن فارسی بدون تغییر ارسال می‌شود.

### احراز ویدئویی بایومتریک — VideoVerify

احراز هویت بایومتریک ویدئویی با تطبیق چهره، زنده‌سنجی و گفتار.

| پارامتر | نوع | اجباری | توضیح | نمونه‌مقدار |
|---|---|---|---|---|
| `nationalCode` | رشته | بله | کد ملی | `0010007700` |
| `birthDate` | رشته | بله | تاریخ تولد شمسی با قالب 1370/1/1 | `1371/1/1` |
| `serialNumber` | رشته | بله | سریال پشت کارت ملی یا کد رهگیری رسید آن؛ دست‌کم ۵ نویسه | `i1R8389398` |
| `videoBase64` | رشته | بله | ویدئوی سلفی با قالب Base64، حداکثر ۵ مگابایت | `Base64` |
| `speechText` | رشته | بله | متنی که کاربر هنگام ضبط ویدئو می‌خواند؛ دست‌کم ۱۰ نویسه | `بهار فصل شگوفه هاست` |
| `matchingThreshold` | عدد صحیح | خیر | حد آستانه‌ی تطبیق چهره | `80` |
| `livenessThreshold` | عدد صحیح | خیر | حد آستانه‌ی زنده‌سنجی | `80` |
| `speechThreshold` | عدد صحیح | خیر | حد آستانه‌ی تطبیق گفتار | `50` |

</div>

```ts
import { readFileSync } from "node:fs";
import { videoVerify } from "./src/index.js";

const videoBase64 = readFileSync("selfie.mp4").toString("base64");
const result = await videoVerify({ nationalCode: "0010007700", birthDate: "1371/1/1", serialNumber: "i1R8389398", videoBase64, speechText: "بهار فصل شگوفه هاست" });

if (!result.success) {
  console.log(result.message);
} else {
  console.log(result.data?.isPassed);
}
```

<div dir="rtl">

نمونه‌ی `data`:

</div>

```json
{
  "matchingScore": 95,
  "isMatch": true,
  "livenessScore": 85,
  "isLiveness": true,
  "speechScore": 55,
  "isSpeechMatched": true,
  "isPassed": true
}
```

<div dir="rtl">

**نکته:** سه حد آستانه اختیاری‌اند و بدون مقدار ارسال نمی‌شوند.

### استعلام دارنده اینماد — Enamad

استعلام وضعیت نماد اعتماد الکترونیکی یک وب‌سایت.

| پارامتر | نوع | اجباری | توضیح | نمونه‌مقدار |
|---|---|---|---|---|
| `domain` | رشته | بله | نام دامنه | `mci.ir` |

</div>

```ts
import { enamad } from "./src/index.js";

const result = await enamad("mci.ir");

if (!result.success) {
  console.log(result.message);
} else {
  console.log(result.data?.title, result.data?.expDate);
}
```

<div dir="rtl">

نمونه‌ی `data`:

</div>

```json
{
  "domain": "...",
  "title": "...",
  "province": "...",
  "city": "...",
  "star": 0,
  "addDate": "...",
  "expDate": "..."
}
```

<div dir="rtl">

**نکته:** نام دامنه را بدون <code dir="ltr">http://</code> و `www` بنویسید.

### استعلام معافیت تحصیلی — EducationalExemption

استعلام وضعیت معافیت تحصیلی و تاریخ شروع و پایان آن.

| پارامتر | نوع | اجباری | توضیح | نمونه‌مقدار |
|---|---|---|---|---|
| `nationalCode` | رشته | بله | کد ملی | `0010007700` |

</div>

```ts
import { educationalExemption } from "./src/index.js";

const result = await educationalExemption("0010007700");

if (!result.success) {
  console.log(result.message);
} else {
  console.log(result.data?.requestStatusDescription, result.data?.exemptionEndDate);
}
```

<div dir="rtl">

نمونه‌ی `data`:

</div>

```json
{
  "requestStatusCode": "1",
  "requestStatusDescription": "دارای معافیت تحصیلی",
  "educationStartDate": "1400/07/01",
  "exemptionEndDate": "1404/06/31",
  "graduationEndDate": "1404/04/31"
}
```

<div dir="rtl">

### استعلام تعطیلی امروز — IsHoliday

تعیین تعطیل بودن امروز برای اجرا یا توقف سرویس‌ها.

| پارامتر | نوع | اجباری | توضیح | نمونه‌مقدار |
|---|---|---|---|---|
| `weekend` | بولی | خیر | تعطیلات آخر هفته هم در نظر گرفته شود | `true` |

</div>

```ts
import { isHoliday } from "./src/index.js";

const result = await isHoliday();

if (!result.success) {
  console.log(result.message);
} else {
  console.log(result.data ? "امروز تعطیل است" : "امروز تعطیل نیست");
}
```

<div dir="rtl">

نمونه‌ی `data`:

</div>

```json
true
```

<div dir="rtl">

### سرویس رمز OTP دریافت مشخصات و مدل خودرو — VehicleInfoOtp

ارسال کد یک‌بارمصرف به مالک خودرو، پیش‌نیاز `VehicleInfo`.

| پارامتر | نوع | اجباری | توضیح | نمونه‌مقدار |
|---|---|---|---|---|
| `nationalCode` | رشته | بله | کد ملی مالک خودرو | `0012345678` |
| `cardNumber` | رشته | بله | شماره بارکد پشت کارت خودرو | `123456789` |
| `documentNumber` | رشته | بله | شماره سند خودرو | `متن خالی` |

</div>

```ts
import { vehicleInfoOtp } from "./src/index.js";

const result = await vehicleInfoOtp("0012345678", "123456789", "");

if (!result.success) {
  console.log(result.message);
} else {
  console.log("کد برای مالک خودرو ارسال شد");
}
```

<div dir="rtl">

نمونه‌ی `data`:

</div>

```json
{}
```

<div dir="rtl">

**نکته:** کد یک‌بارمصرف واقعی برای مالک خودرو ارسال می‌شود. یکی از دو مقدار شماره کارت یا شماره سند کافی است؛ برای دیگری متن خالی بفرستید. سپس کد را در `VehicleInfo` به کار ببرید.

### احراز مالکیت و مشخصات و مدل خودرو — VehicleInfo

استعلام مدل، سیستم، کاربری و رنگ خودرو با کد یک‌بارمصرف مالک.

| پارامتر | نوع | اجباری | توضیح | نمونه‌مقدار |
|---|---|---|---|---|
| `nationalCode` | رشته | بله | کد ملی | `0010007700` |
| `otpCode` | رشته | بله | کد یک‌بارمصرفی که `VehicleInfoOtp` برای مالک فرستاده است | `12345` |

</div>

```ts
import { vehicleInfo } from "./src/index.js";

const result = await vehicleInfo("0010007700", "12345");

if (!result.success) {
  console.log(result.message);
} else {
  console.log(result.data?.model);
}
```

<div dir="rtl">

نمونه‌ی `data`:

</div>

```json
{
  "model": "1400",
  "tip": {
    "code": "101",
    "description": "TU5"
  },
  "system": {
    "code": "12",
    "description": "پژو"
  },
  "usage": {
    "code": "1",
    "description": "شخصی"
  },
  "subUsage": {
    "code": "1",
    "description": "سواری"
  },
  "color": {
    "code": "1",
    "description": "سفید"
  }
}
```

<div dir="rtl">

**نکته:** ابتدا `VehicleInfoOtp` را فراخوانی کنید تا کد برای مالک خودرو ارسال شود.

### وب سرویس بگراند پویا برنامه — Wallpaper

دریافت روزانه‌ی تصویر پس‌زمینه‌ی جدید برای نرم‌افزار یا سایت.

این سرویس ورودی ندارد.

</div>

```ts
import { wallpaper } from "./src/index.js";

const result = await wallpaper();

if (!result.success) {
  console.log(result.message);
} else {
  console.log(result.data);
}
```

<div dir="rtl">

نمونه‌ی `data`:

</div>

```json
"..."
```

<div dir="rtl">

### وب سرویس تشخیص موقعیت IP — IPLocation

دریافت موقعیت جغرافیایی یک IP.

| پارامتر | نوع | اجباری | توضیح | نمونه‌مقدار |
|---|---|---|---|---|
| `ip` | رشته | بله | نشانی IP نسخه‌ی ۴ | `5.212.154.19` |

</div>

```ts
import { ipLocation } from "./src/index.js";

const result = await ipLocation("5.212.154.19");

if (!result.success) {
  console.log(result.message);
} else {
  console.log(result.data?.country, result.data?.city);
}
```

<div dir="rtl">

نمونه‌ی `data`:

</div>

```json
{
  "query": "5.212.154.19",
  "status": "success",
  "country": "Iran",
  "countryCode": "IR",
  "region": "30",
  "regionName": "Tehran Province",
  "city": "Tehran",
  "zip": "13243676865",
  "lat": 35.1327,
  "lon": 50.2916,
  "timezone": "Asia/Tehran",
  "isp": "Mobile Communication Company of Iran",
  "org": "Mobile Communication Company",
  "as": "AS197207 Mobile Communication Company of Iran PLC"
}
```

<div dir="rtl">

### اعتبار سنجی ایمیل — CheckEmail

استعلام صحت آدرس و فعال بودن یک ایمیل.

| پارامتر | نوع | اجباری | توضیح | نمونه‌مقدار |
|---|---|---|---|---|
| `email` | رشته | بله | نشانی ایمیل | `info@api.ir` |

</div>

```ts
import { checkEmail } from "./src/index.js";

const result = await checkEmail("info@api.ir");

if (!result.success) {
  console.log(result.message);
} else {
  console.log(result.data ? "ایمیل معتبر است" : "ایمیل معتبر نیست");
}
```

<div dir="rtl">

نمونه‌ی `data`:

</div>

```json
true
```

<div dir="rtl">

### وب سرویس تشخیص IP ایرانی — IPIsIran

تشخیص ایرانی بودن IP کاربر.

| پارامتر | نوع | اجباری | توضیح | نمونه‌مقدار |
|---|---|---|---|---|
| `ip` | رشته | بله | نشانی IP نسخه‌ی ۴ | `192.168.1.1` |

</div>

```ts
import { ipIsIran } from "./src/index.js";

const result = await ipIsIran("192.168.1.1");

if (!result.success) {
  console.log(result.message);
} else {
  console.log(result.data ? "آی‌پی ایرانی است" : "آی‌پی ایرانی نیست");
}
```

<div dir="rtl">

نمونه‌ی `data`:

</div>

```json
true
```

<div dir="rtl">

### وب سرویس دریافت IP برنامه (کلاینت) — MyIP

دریافت IP برنامه برای بررسی اتصال و تنظیم محدودیت IP کلیدها.

این سرویس ورودی ندارد.

</div>

```ts
import { myIp } from "./src/index.js";

const result = await myIp();

if (!result.success) {
  console.log(result.message);
} else {
  console.log(result.data);
}
```

<div dir="rtl">

نمونه‌ی `data`:

</div>

```json
"5.212.154.19"
```

<div dir="rtl">

**نکته:** از این مقدار برای تنظیم «محدودیت IP» کلید در پنل استفاده کنید.

### استعلام شبا با شماره حساب — BankAccountInfo

استعلام شماره شبای متعلق به یک شماره حساب بانکی.

| پارامتر | نوع | اجباری | توضیح | نمونه‌مقدار |
|---|---|---|---|---|
| `accountNumber` | رشته | بله | شماره حساب بانکی | `3022.100.18878774.1` |
| `bankCode` | رشته | خیر | کد سه‌رقمی بانک؛ فهرست کدها در نکته آمده است | `012` |

</div>

```ts
import { bankAccountInfo } from "./src/index.js";

const result = await bankAccountInfo("3022.100.18878774.1");

if (!result.success) {
  console.log(result.message);
} else {
  console.log(result.data?.iban);
}
```

<div dir="rtl">

نمونه‌ی `data`:

</div>

```json
{
  "iban": "IR820540102680020817909002",
  "active": true,
  "owners": [
    "..."
  ]
}
```

<div dir="rtl">

**نکته:** کد بانک‌ها: مرکزی 010، صنعت و معدن 011، ملت 012، رفاه 013، مسکن 014، سپه 015، کشاورزی 016، ملی 017، تجارت 018، صادرات 019، توسعه صادرات 020، پست بانک 021، توسعه تعاون 022، کارآفرین 053، پارسیان 054، اقتصاد نوین 055، سامان 056، پاسارگاد 057، سرمایه 058، سینا 059، مهر ایران 060، شهر 061، آینده 062، گردشگری 064، دی 066، ایران زمین 069، رسالت 070، ملل 075 و خاورمیانه 080.

### استعلام مشخصات کارت بانکی — BankCardInfo

استعلام نام دارنده، شماره شبا و شماره حساب از شماره کارت.

| پارامتر | نوع | اجباری | توضیح | نمونه‌مقدار |
|---|---|---|---|---|
| `cardNumber` | رشته | بله | شماره کارت بانکی ۱۶ رقمی | `6037990000000000` |

</div>

```ts
import { bankCardInfo } from "./src/index.js";

const result = await bankCardInfo("6037990000000000");

if (!result.success) {
  console.log(result.message);
} else {
  console.log(result.data?.name, result.data?.iban);
}
```

<div dir="rtl">

نمونه‌ی `data`:

</div>

```json
{
  "name": "امیر تبریزی",
  "iban": "IR820540102680020817909002",
  "accountNumber": "122.344.1234567890.1"
}
```

<div dir="rtl">

**نکته:** شماره کارت را بدون فاصله بفرستید.

### استعلام نام مالک کارت بانکی — CardInfo

استعلام نام صاحب یک کارت بانکی.

| پارامتر | نوع | اجباری | توضیح | نمونه‌مقدار |
|---|---|---|---|---|
| `cardNumber` | رشته | بله | شماره کارت بانکی ۱۶ رقمی | `6037990000000000` |

</div>

```ts
import { cardInfo } from "./src/index.js";

const result = await cardInfo("6037990000000000");

if (!result.success) {
  console.log(result.message);
} else {
  console.log(result.data?.name);
}
```

<div dir="rtl">

نمونه‌ی `data`:

</div>

```json
{
  "name": "بانک ملت"
}
```

<div dir="rtl">

**نکته:** شماره کارت را بدون فاصله بفرستید.

### سرویس تبدیل کارت به شبا — CardToIban

دریافت مشخصات شبای یک کارت بانکی.

| پارامتر | نوع | اجباری | توضیح | نمونه‌مقدار |
|---|---|---|---|---|
| `cardNumber` | رشته | بله | شماره کارت بانکی ۱۶ رقمی | `6037990000000000` |

</div>

```ts
import { cardToIban } from "./src/index.js";

const result = await cardToIban("6037990000000000");

if (!result.success) {
  console.log(result.message);
} else {
  console.log(result.data?.iban, result.data?.bankName);
}
```

<div dir="rtl">

نمونه‌ی `data`:

</div>

```json
{
  "name": "علی رضایی",
  "iban": "IR820540102680020817909002",
  "bankName": "بانک ملت"
}
```

<div dir="rtl">

**نکته:** شماره کارت را بدون فاصله بفرستید.

### استعلام نام دارنده شبا — IbanInfo

استعلام نام شخص، نام بانک و فعال بودن شبا.

| پارامتر | نوع | اجباری | توضیح | نمونه‌مقدار |
|---|---|---|---|---|
| `iban` | رشته | بله | شماره شبا ۲۶ نویسه‌ای با پیشوند IR | `IR820540102680020817909002` |

</div>

```ts
import { ibanInfo } from "./src/index.js";

const result = await ibanInfo("IR820540102680020817909002");

if (!result.success) {
  console.log(result.message);
} else {
  console.log(result.data?.name, result.data?.bankName);
}
```

<div dir="rtl">

نمونه‌ی `data`:

</div>

```json
{
  "name": "علی رضایی",
  "bankName": "بانک ملت",
  "active": true
}
```

<div dir="rtl">

### استعلام شخص حقوقی — CompanyInfo

استعلام اطلاعات ثبتی شخص حقوقی با شناسه ملی.

| پارامتر | نوع | اجباری | توضیح | نمونه‌مقدار |
|---|---|---|---|---|
| `nationalID` | رشته | بله | شناسه ملی شرکت | `14007650912` |

</div>

```ts
import { companyInfo } from "./src/index.js";

const result = await companyInfo("14007650912");

if (!result.success) {
  console.log(result.message);
} else {
  console.log(result.data?.name, result.data?.registerDate);
}
```

<div dir="rtl">

نمونه‌ی `data`:

</div>

```json
{
  "companyType": "شرکت سهامی خاص",
  "name": "شرکت نمونه",
  "nationalID": 14000567890,
  "registerNumber": 12345,
  "registerDate": "1400/01/01",
  "active": true,
  "address": "تهران، خیابان انقلاب، پلاک 12",
  "postalCode": "1234567890",
  "province": "تهران",
  "city": "تهران",
  "endDate": "..."
}
```

<div dir="rtl">

### استعلام اعضای هیئت مدیره — CompanyMembers

فهرست اعضای هیئت مدیره و سهامداران شرکت با سمت‌ها.

| پارامتر | نوع | اجباری | توضیح | نمونه‌مقدار |
|---|---|---|---|---|
| `nationalID` | رشته | بله | شناسه ملی شرکت | `14007650912` |

</div>

```ts
import { companyMembers } from "./src/index.js";

const result = await companyMembers("14007650912");

if (!result.success) {
  console.log(result.message);
} else {
  for (const item of result.data?.boardMembers ?? []) console.log(item.roleName);
}
```

<div dir="rtl">

نمونه‌ی `data`:

</div>

```json
{
  "boardMembers": [
    {
      "nationalID": "0010007700",
      "firstName": "علی",
      "lastName": "رضایی",
      "roleCode": 1,
      "roleName": "مدیرعامل"
    }
  ],
  "shareHolders": [
    {
      "nationalID": "0010007700",
      "firstName": "علی",
      "lastName": "رضایی",
      "percentage": 0.1
    }
  ]
}
```

<div dir="rtl">

### استعلام اگهی های روزنامه رسمی — CompanyNewspapers

استعلام آگهی‌های منتشرشده‌ی شرکت در روزنامه‌های رسمی.

| پارامتر | نوع | اجباری | توضیح | نمونه‌مقدار |
|---|---|---|---|---|
| `nationalID` | رشته | بله | شناسه ملی شرکت | `14007650912` |

</div>

```ts
import { companyNewspapers } from "./src/index.js";

const result = await companyNewspapers("14007650912");

if (!result.success) {
  console.log(result.message);
} else {
  for (const item of result.data ?? []) console.log(item.title);
}
```

<div dir="rtl">

نمونه‌ی `data`:

</div>

```json
[
  {
    "newsID": 127530479,
    "title": "14007650912",
    "nationalID": "14007650912",
    "description": "به استناد صورتجلسه هییت مدیره مورخ 1400/9/9 تصمیمات ذیل اتخاذ شد...",
    "capital": 500000000,
    "publicationDate": "1404/01/01",
    "number": "12345",
    "city": "تهران",
    "page": 24,
    "letterDate": "1404/01/02",
    "letterNumber": "140330919101129712"
  }
]
```

<div dir="rtl">

**نکته:** فهرست ممکن است خالی باشد.

### استعلام صاحبین حق امضا شرکت‌ها — CompanySignatories

فهرست صاحبان حق امضای شرکت طبق روزنامه رسمی.

| پارامتر | نوع | اجباری | توضیح | نمونه‌مقدار |
|---|---|---|---|---|
| `nationalID` | رشته | بله | شناسه ملی شرکت | `14000567890` |

</div>

```ts
import { companySignatories } from "./src/index.js";

const result = await companySignatories("14000567890");

if (!result.success) {
  console.log(result.message);
} else {
  console.log(result.data?.title);
}
```

<div dir="rtl">

نمونه‌ی `data`:

</div>

```json
{
  "allowedTopics": "کلیه اوراق اسناد بهادار تعهد آور شرکت ...",
  "signholders": {
    "obligatorySignature": [
      {
        "name": "علی رضایی",
        "title": "مدیرعامل",
        "obligatoryStatus": true,
        "personID": "0010007700"
      }
    ],
    "normalSignature": [
      {
        "name": "مریم حسینی",
        "title": "مدیر مالی",
        "normalStatus": true,
        "personID": "0010007701"
      }
    ],
    "obligatoryAndNormalSignature": [
      {
        "name": "حسن کاظمی",
        "title": "عضو هیئت مدیره",
        "personID": "0010007702"
      }
    ]
  },
  "signatureFullText": "کلیه اوراق اسناد بهادار تعهد آور شرکت از قبیل چک سفته بروات قراردادها عقود اسلامی همچنین کلیه نامه‌های عادی اداری با امضا ...",
  "newspaperDate": "2025-01-01T00:00:00",
  "newsletterDate": "2025-01-02T00:00:00",
  "title": "دیجی یکالا",
  "boardMembers": [
    {
      "startDate": "2025-01-01T00:00:00",
      "endDate": "2025-12-31T00:00:00",
      "byNewsID": 3001,
      "person": {
        "title": "علی رضایی",
        "nationalCode": "0055454333"
      },
      "position": {
        "title": "مدیر عامل و عضو هییت مدیره",
        "firstRole": "عضو هیئت مدیره",
        "secondRole": "مدیرعامل"
      }
    }
  ]
}
```

<div dir="rtl">

### استعلام پرونده ها مالیاتی — TaxRecords

استعلام پرونده‌های مالیاتی و وضعیت ثبت‌نام اشخاص حقیقی و حقوقی.

| پارامتر | نوع | اجباری | توضیح | نمونه‌مقدار |
|---|---|---|---|---|
| `inquiryCode` | رشته | بله | شماره ملی، شناسه ملی، شماره فراگیر، شماره رهگیری یا شماره اقتصادی | `14007650912` |

</div>

```ts
import { taxRecords } from "./src/index.js";

const result = await taxRecords("14007650912");

if (!result.success) {
  console.log(result.message);
} else {
  for (const item of result.data?.records ?? []) console.log(item.name);
}
```

<div dir="rtl">

نمونه‌ی `data`:

</div>

```json
{
  "records": [
    {
      "name": "شرکت سهامی پتروپارس",
      "economicCode": "14000567890",
      "registrationStatus": "فعال",
      "registrationStep": "گام 4"
    }
  ]
}
```

<div dir="rtl">

### تبدیل لوکیشن به آدرس — GeoToAddress

تبدیل مختصات جغرافیایی به استان، شهر و آدرس.

| پارامتر | نوع | اجباری | توضیح | نمونه‌مقدار |
|---|---|---|---|---|
| `latitude` | عدد اعشاری | بله | مختصات Latitude | `35.6892` |
| `longitude` | عدد اعشاری | بله | مختصات Longitude | `51.389` |

</div>

```ts
import { geoToAddress } from "./src/index.js";

const result = await geoToAddress(35.6892, 51.389);

if (!result.success) {
  console.log(result.message);
} else {
  console.log(result.data?.city, result.data?.address);
}
```

<div dir="rtl">

نمونه‌ی `data`:

</div>

```json
{
  "province": "تهران",
  "city": "تهران",
  "address": "تهران، خیابان انقلاب، پلاک 12"
}
```

<div dir="rtl">

### سرویس استعلام کدپستی — PostalCodeInfo

استعلام آدرس دقیق یک کد پستی از پست.

| پارامتر | نوع | اجباری | توضیح | نمونه‌مقدار |
|---|---|---|---|---|
| `postalCode` | رشته | بله | کد پستی ۱۰ رقمی | `1234567890` |

</div>

```ts
import { postalCodeInfo } from "./src/index.js";

const result = await postalCodeInfo("1234567890");

if (!result.success) {
  console.log(result.message);
} else {
  console.log(result.data?.address);
}
```

<div dir="rtl">

نمونه‌ی `data`:

</div>

```json
{
  "province": "تهران",
  "city": "تهران",
  "town": "مرکز",
  "district": "1",
  "street": "انقلاب",
  "street2": "12",
  "number": "10",
  "floor": "1",
  "sideFloor": "شرقی",
  "buildingName": "ساختمان نمونه",
  "description": "بدون توضیح",
  "address": "تهران تهران خیابان استاد مطهری ..."
}
```

<div dir="rtl">

### سرویس استعلام کدپستی نسخه Pro — PostalCodePro

استعلام آدرس دقیق کد پستی به‌همراه موقعیت جغرافیایی.

| پارامتر | نوع | اجباری | توضیح | نمونه‌مقدار |
|---|---|---|---|---|
| `postalCode` | رشته | بله | کد پستی ۱۰ رقمی | `1234567890` |

</div>

```ts
import { postalCodePro } from "./src/index.js";

const result = await postalCodePro("1234567890");

if (!result.success) {
  console.log(result.message);
} else {
  console.log(result.data?.address, result.data?.mapUrl);
}
```

<div dir="rtl">

نمونه‌ی `data`:

</div>

```json
{
  "province": "تهران",
  "city": "تهران",
  "town": "مرکز",
  "district": "1",
  "street": "انقلاب",
  "street2": "12",
  "number": "10",
  "floor": "1",
  "sideFloor": "شرقی",
  "buildingName": "ساختمان نمونه",
  "description": "بدون توضیح",
  "address": "تهران تهران خیابان استاد مطهری ...",
  "mapUrl": "https://maps.google.com/?q==34.6892,55.3890",
  "lat": 35.6892,
  "long": 51.389
}
```

<div dir="rtl">

### سرویس رهیگیری بسته پستی — PostalTracking

پیگیری وضعیت و رویدادهای مرسوله‌ی پستی با کد رهگیری.

| پارامتر | نوع | اجباری | توضیح | نمونه‌مقدار |
|---|---|---|---|---|
| `trackingCode` | رشته | بله | کد رهگیری مرسوله | `1234567890` |

</div>

```ts
import { postalTracking } from "./src/index.js";

const result = await postalTracking("1234567890");

if (!result.success) {
  console.log(result.message);
} else {
  for (const item of result.data?.details ?? []) console.log(item.event);
}
```

<div dir="rtl">

نمونه‌ی `data`:

</div>

```json
{
  "postType": "سفارشی",
  "sourcePostOffice": "دفتر پست مرکزی تهران",
  "source": "تهران",
  "destination": "مشهد",
  "senderName": "علی رضایی",
  "receiverName": "سارا احمدی",
  "sourcePostalCode": "1234567890",
  "destinationPostalCode": "0987654321",
  "weight": "500 گرم",
  "totalAmount": "150000 ریال",
  "details": [
    {
      "date": "1403/01/15",
      "event": "تحویل در مرکز پستی",
      "id": "123456",
      "postalNode": "تهران، مرکز پستی شمال",
      "time": "14:30"
    }
  ]
}
```

<div dir="rtl">

**نکته:** فیلد `details` فهرست رویدادهای مسیر مرسوله است.

### سرویس دریافت لوکیشن با کدپستی — PostalCodeLocation

دریافت موقعیت جغرافیایی یک کد پستی.

| پارامتر | نوع | اجباری | توضیح | نمونه‌مقدار |
|---|---|---|---|---|
| `postalCode` | رشته | بله | کد پستی ۱۰ رقمی | `1234567890` |

</div>

```ts
import { postalCodeLocation } from "./src/index.js";

const result = await postalCodeLocation("1234567890");

if (!result.success) {
  console.log(result.message);
} else {
  console.log(result.data?.mapUrl);
}
```

<div dir="rtl">

نمونه‌ی `data`:

</div>

```json
{
  "mapUrl": "https://maps.google.com/?q=34.6892,55.3890",
  "lat": 35.6892,
  "long": 51.389
}
```

<div dir="rtl">

### وب سرویس Chat GPT — ChatGPT

دسترسی به GPT نسخه ۴ برای پردازش متن.

| پارامتر | نوع | اجباری | توضیح | نمونه‌مقدار |
|---|---|---|---|---|
| `command` | رشته | بله | نام دستور | `GenerateSummary` |
| `data` | رشته | بله | متن ورودی | `متن نمونه برای پردازش` |
| `temperature` | عدد اعشاری | خیر | مقدار temperature مدل، عدد اعشاری | `1` |

</div>

```ts
import { chatGpt } from "./src/index.js";

const result = await chatGpt("GenerateSummary", "متن نمونه برای پردازش");

if (!result.success) {
  console.log(result.message);
} else {
  console.log(result.data);
}
```

<div dir="rtl">

نمونه‌ی `data`:

</div>

```json
"..."
```

<div dir="rtl">

**نکته:** در `command` نام دستور (مانند `GenerateSummary`) و در `data` متن ورودی را بفرستید.

### تبدیل متن به صوت با هوش مصنوعی بومی — TextToSpeech

تبدیل متن کوتاه به صوت با هوش مصنوعی بومی.

| پارامتر | نوع | اجباری | توضیح | نمونه‌مقدار |
|---|---|---|---|---|
| `text` | رشته | بله | متن کوتاه برای تبدیل به صوت | `سلام، خوش آمدید` |
| `male` | بولی | بله | صدای گوینده‌ی آقا `true` و خانم `false` | `true` |
| `ttsEngine` | عدد صحیح | بله | موتور تبدیل؛ مقدارها در نکته آمده است | `1` |

</div>

```ts
import { textToSpeech } from "./src/index.js";

const result = await textToSpeech("سلام، خوش آمدید", true, 1);

if (!result.success) {
  console.log(result.message);
} else {
  console.log(result.data);
}
```

<div dir="rtl">

نمونه‌ی `data`:

</div>

```json
"..."
```

<div dir="rtl">

**نکته:** مقدارهای `ttsEngine`: موتور هوشمند = ۱، موتور با هوش مصنوعی بومی = ۲ و هوش مصنوعی خارجی = ۳.

### استعلام سامانه ثنا — Sana

استعلام داشتن یا نداشتن شماره ثنا برای شخص حقیقی یا حقوقی.

| پارامتر | نوع | اجباری | توضیح | نمونه‌مقدار |
|---|---|---|---|---|
| `nationalCode` | رشته | بله | کد ملی یا شناسه ملی | `0010007700` |
| `isCompany` | بولی | بله | شخص حقوقی `true` و شخص حقیقی `false` | `false` |

</div>

```ts
import { sana } from "./src/index.js";

const result = await sana("0010007700", false);

if (!result.success) {
  console.log(result.message);
} else {
  console.log(result.data ? "ثبت‌نام ثنا دارد" : "ثبت‌نام ثنا ندارد");
}
```

<div dir="rtl">

نمونه‌ی `data`:

</div>

```json
true
```

<div dir="rtl">

**نکته:** برای شخص حقوقی، `true` را در `isCompany` بدهید.

### استعلام تعداد چک برگشتی — UnpaidCheque

استعلام تعداد و مبلغ چک‌های برگشتی (سطح ۲).

| پارامتر | نوع | اجباری | توضیح | نمونه‌مقدار |
|---|---|---|---|---|
| `nationalCode` | رشته | بله | کد ملی | `0010007700` |

</div>

```ts
import { unpaidCheque } from "./src/index.js";

const result = await unpaidCheque("0010007700");

if (!result.success) {
  console.log(result.message);
} else {
  console.log(result.data?.count, result.data?.sumAmount);
}
```

<div dir="rtl">

نمونه‌ی `data`:

</div>

```json
{
  "count": 0,
  "sumAmount": 250000000,
  "sumBouncedAmount": 250000000
}
```

<div dir="rtl">

**نکته:** این سرویس به کسب‌وکارهای سطح ۲ ارائه می‌شود.

### استعلام تعداد چک برگشتی Lite — UnpaidChequeLite

استعلام فقط تعداد چک‌های برگشتی فرد.

| پارامتر | نوع | اجباری | توضیح | نمونه‌مقدار |
|---|---|---|---|---|
| `nationalCode` | رشته | بله | کد ملی | `0010007700` |

</div>

```ts
import { unpaidChequeLite } from "./src/index.js";

const result = await unpaidChequeLite("0010007700");

if (!result.success) {
  console.log(result.message);
} else {
  console.log(result.data?.count);
}
```

<div dir="rtl">

نمونه‌ی `data`:

</div>

```json
{
  "count": 0
}
```

<div dir="rtl">

### استعلام تعداد چک برگشتی پرو — UnpaidChequePro

استعلام تعداد، مبلغ و فهرست چک‌های برگشتی با شعبه.

| پارامتر | نوع | اجباری | توضیح | نمونه‌مقدار |
|---|---|---|---|---|
| `nationalCode` | رشته | بله | کد ملی | `0010007700` |

</div>

```ts
import { unpaidChequePro } from "./src/index.js";

const result = await unpaidChequePro("0010007700");

if (!result.success) {
  console.log(result.message);
} else {
  for (const item of result.data?.chequeList ?? []) console.log(item.amount);
}
```

<div dir="rtl">

نمونه‌ی `data`:

</div>

```json
{
  "nationalCode": "0012345678",
  "legalId": "10101234567",
  "name": "رضا محمدی",
  "count": 0,
  "chequeList": [
    {
      "accountNumber": "IR120180000000123456789012",
      "amount": "250000000",
      "bouncedAmount": "250000000",
      "bankCode": "18",
      "branchCode": "00125",
      "branchDescription": "بانک تجارت - شعبه مرکزی",
      "dishonoringBranchName": "بانک تجارت - شعبه ولیعصر",
      "dishonorReason": "حساب دارای کسری موجودی است.",
      "branchCodeBounced": "00151",
      "chequeDate": "14030120",
      "backDate": "14030122",
      "chequeID": "1234567890123456",
      "chequeNumber": "0001234567"
    }
  ]
}
```

<div dir="rtl">

**نکته:** این سرویس به شرکت‌ها و سازمان‌ها ارائه می‌شود.

### استعلام رنگ چک صیادی — ChequeColor

استعلام رنگ چک صیادی برای سنجش ریسک معامله.

| پارامتر | نوع | اجباری | توضیح | نمونه‌مقدار |
|---|---|---|---|---|
| `nationalCode` | رشته | بله | کد ملی یا شناسه ملی | `0010007700` |
| `isCompany` | بولی | بله | شخص حقوقی `true` و شخص حقیقی `false` | `false` |

</div>

```ts
import { chequeColor } from "./src/index.js";

const result = await chequeColor("0010007700", false);

if (!result.success) {
  console.log(result.message);
} else {
  console.log(result.data?.chequeColor);
}
```

<div dir="rtl">

نمونه‌ی `data`:

</div>

```json
{
  "chequeColor": "سفید",
  "chequeColorCode": 1
}
```

<div dir="rtl">

**نکته:** مقدارهای `chequeColorCode`: سفید = ۱، زرد = ۲، نارنجی = ۳، قهوه‌ای = ۴ و قرمز = ۵.

### استعلام مشخصات چک صیادی — ChequeInfo

استعلام مشخصات کامل چک صیادی با شناسه چک.

| پارامتر | نوع | اجباری | توضیح | نمونه‌مقدار |
|---|---|---|---|---|
| `chequeID` | رشته | بله | شناسه چک صیادی | `111110010007700` |

</div>

```ts
import { chequeInfo } from "./src/index.js";

const result = await chequeInfo("111110010007700");

if (!result.success) {
  console.log(result.message);
} else {
  console.log(result.data?.name, result.data?.iban);
}
```

<div dir="rtl">

نمونه‌ی `data`:

</div>

```json
{
  "iban": "IR820540102680020817909002",
  "issuedDate": "1403/01/15",
  "expirationDate": "1406/01/15",
  "serialNumber": "12345678",
  "seriesNumber": "987654",
  "chequeType": "BANS",
  "branchCode": "1026",
  "name": "علی محمدی"
}
```

<div dir="rtl">

**نکته:** مقدارهای `chequeType`: عادی `BANS`، الکترونیک `CHD`، موردی `CHS` و بانکی `CHT`.

### استعلام اعتبار مجوز شغلی — License

استعلام اعتبار مجوز شغلی (پروانه کسب) با کد پیگیری.

| پارامتر | نوع | اجباری | توضیح | نمونه‌مقدار |
|---|---|---|---|---|
| `trackingCode` | رشته | بله | کد پیگیری مجوز | `BL123456` |

</div>

```ts
import { license } from "./src/index.js";

const result = await license("BL123456");

if (!result.success) {
  console.log(result.message);
} else {
  console.log(result.data?.title, result.data?.expireDate);
}
```

<div dir="rtl">

نمونه‌ی `data`:

</div>

```json
{
  "title": "خدمات نرم افزاری",
  "trackingCode": "BL123456",
  "isuuer": "اتاق اصناف",
  "fullName": "علی رضایی",
  "fatherName": "محمد",
  "nationalCode": "0010007700",
  "phone": "09120000000",
  "issueDate": "1402/01/01",
  "expireDate": "1402/01/01",
  "province": "تهران",
  "city": "تهران",
  "address": "",
  "postalCode": ""
}
```

<div dir="rtl">

### استعلام اعتبار پروانه پزشکی — MedicalLicense

استعلام اعتبار پروانه پزشکی.

| پارامتر | نوع | اجباری | توضیح | نمونه‌مقدار |
|---|---|---|---|---|
| `medicalCode` | رشته | بله | کد پیگیری مجوز | `BL123456` |

</div>

```ts
import { medicalLicense } from "./src/index.js";

const result = await medicalLicense("BL123456");

if (!result.success) {
  console.log(result.message);
} else {
  console.log(result.data?.firstName, result.data?.lastName);
}
```

<div dir="rtl">

نمونه‌ی `data`:

</div>

```json
{
  "firstName": "علی",
  "lastName": "محمدی",
  "medicalCode": "123456",
  "degree": "پزشک عمومی",
  "city": "تهران",
  "membershipType": "عضو اصلی",
  "licenses": [
    {
      "licenseType": "مجوز فعالیت",
      "licenseCity": "تهران",
      "relatedDegree": "پزشک عمومی",
      "expireDate": "1404/12/29",
      "qrCodeBase64": "iVBORw0KGgoAAAANSUhEUgAAAAUA...",
      "isActive": false
    }
  ]
}
```

<div dir="rtl">

### استعلام تسهیلات فعال بانکی — ActiveLoans

استعلام تسهیلات و وام‌های فعال، مانده بدهی و معوقات.

| پارامتر | نوع | اجباری | توضیح | نمونه‌مقدار |
|---|---|---|---|---|
| `nationalCode` | رشته | بله | کد ملی یا شناسه ملی | `0010007700` |

</div>

```ts
import { activeLoans } from "./src/index.js";

const result = await activeLoans("0010007700");

if (!result.success) {
  console.log(result.message);
} else {
  console.log(result.data?.count);
}
```

<div dir="rtl">

نمونه‌ی `data`:

</div>

```json
{
  "count": 3,
  "info": {
    "nationalCode": "0012345678",
    "name": "علی طهرانی",
    "totalAmount": 2500000000,
    "debtTotalAmount": 1450000000,
    "pastExpiredTotalAmount": 320000000,
    "deferredTotalAmount": 180000000,
    "suspiciousTotalAmount": 95000000,
    "dishonored": 120000000
  }
}
```

<div dir="rtl">

### استعلام وضعیت پاسپورت — PassportStatus

استعلام اعتبار و وضعیت گذرنامه‌ی فرد.

| پارامتر | نوع | اجباری | توضیح | نمونه‌مقدار |
|---|---|---|---|---|
| `nationalCode` | رشته | بله | کد ملی | `0010007700` |
| `mobile` | رشته | بله | شماره موبایل با قالب 09120001111 | `09120000000` |

</div>

```ts
import { passportStatus } from "./src/index.js";

const result = await passportStatus("0010007700", "09120000000");

if (!result.success) {
  console.log(result.message);
} else {
  console.log(result.data?.passportStatus);
}
```

<div dir="rtl">

نمونه‌ی `data`:

</div>

```json
{
  "hasRequest": false,
  "requestStatus": "ثبت نشده",
  "requestDate": "1404/01/01",
  "postalTrackingCode": "PT123456789",
  "hasPassport": false,
  "passportNumber": "A12345678",
  "issueDate": "1404/01/15",
  "expirationDate": "1414/01/15",
  "passportStatus": "فعال",
  "personFound": true
}
```

<div dir="rtl">

### استعلام نمره منفی گواهینامه — DrivingScore

استعلام نمره منفی گواهینامه و اجازه‌ی رانندگی.

| پارامتر | نوع | اجباری | توضیح | نمونه‌مقدار |
|---|---|---|---|---|
| `nationalCode` | رشته | بله | کد ملی | `0010007700` |
| `mobile` | رشته | بله | شماره موبایل با قالب 09120001111 | `09120000000` |
| `licenseNumber` | رشته | بله | شماره گواهینامه | `20983905093` |

</div>

```ts
import { drivingScore } from "./src/index.js";

const result = await drivingScore("0010007700", "09120000000", "20983905093");

if (!result.success) {
  console.log(result.message);
} else {
  console.log(result.data?.licenseNumber);
}
```

<div dir="rtl">

نمونه‌ی `data`:

</div>

```json
{
  "licenseNumber": "20983905093",
  "negativeScore": 3,
  "drivePermission": true
}
```

<div dir="rtl">

### استعلام گواهینامه رانندگی جدید — DrivingLicense

استعلام اعتبار گواهینامه رانندگی (نسخه جدید).

| پارامتر | نوع | اجباری | توضیح | نمونه‌مقدار |
|---|---|---|---|---|
| `nationalCode` | رشته | بله | کد ملی یا شناسه ملی | `0010007700` |
| `mobile` | رشته | بله | شماره موبایل با قالب 09120001111 | `09120000000` |

</div>

```ts
import { drivingLicense } from "./src/index.js";

const result = await drivingLicense("0010007700", "09120000000");

if (!result.success) {
  console.log(result.message);
} else {
  for (const item of result.data?.licenses ?? []) console.log(item.licenseType);
}
```

<div dir="rtl">

نمونه‌ی `data`:

</div>

```json
{
  "licenses": [
    {
      "nationalCode": "0012345678",
      "firstName": "علی",
      "lastName": "رضایی",
      "licenseNumber": "9901234567",
      "licenseStatus": "تحویل به پست",
      "licenseType": "پایه سوم",
      "requestDate": "1404/01/01",
      "confirmDate": "1404/01/02",
      "issueDate": "1404/01/03",
      "printDate": "1404/01/03",
      "validityYears": "10",
      "postalBarcode": "12345678901234567890"
    }
  ]
}
```

<div dir="rtl">

### استعلام خدمت سربازی — MilitaryStatus

استعلام وضعیت نظام وظیفه با کد ملی و تاریخ تولد.

| پارامتر | نوع | اجباری | توضیح | نمونه‌مقدار |
|---|---|---|---|---|
| `nationalCode` | رشته | بله | کد ملی | `0012345678` |
| `birthDate` | رشته | بله | تاریخ تولد شمسی با قالب 1370/05/20 | `1370/05/20` |

</div>

```ts
import { militaryStatus } from "./src/index.js";

const result = await militaryStatus("0012345678", "1370/05/20");

if (!result.success) {
  console.log(result.message);
} else {
  console.log(result.data?.isAllowed);
}
```

<div dir="rtl">

نمونه‌ی `data`:

</div>

```json
{
  "isAllowed": false
}
```

<div dir="rtl">

### استعلام پلاک های فعال پرو — ActivePlatesPro

فهرست پلاک‌های فعال فرد فقط با کد ملی، همراه با محل شماره‌گذاری.

| پارامتر | نوع | اجباری | توضیح | نمونه‌مقدار |
|---|---|---|---|---|
| `nationalCode` | رشته | بله | کد ملی | `0057684356` |

</div>

```ts
import { activePlatesPro } from "./src/index.js";

const result = await activePlatesPro("0057684356");

if (!result.success) {
  console.log(result.message);
} else {
  for (const item of result.data ?? []) console.log(item.plateNumber);
}
```

<div dir="rtl">

نمونه‌ی `data`:

</div>

```json
[
  {
    "plateID": "123456",
    "plateStatus": {
      "id": 1,
      "description": "فعال"
    },
    "detachDate": null,
    "plateCode": "110121111",
    "plateNumber": "ایران 11 – 1111 ب 11",
    "numberingPlaceCode": "10",
    "numberingPlaceDescription": "تهران"
  }
]
```

<div dir="rtl">

**نکته:** فهرست ممکن است خالی باشد.

### استعلام پلاک های فعال — ActivePlates

فهرست پلاک‌های فعال فرد با وضعیت فک و تاریخ.

| پارامتر | نوع | اجباری | توضیح | نمونه‌مقدار |
|---|---|---|---|---|
| `nationalCode` | رشته | بله | کد ملی | `0057684356` |
| `mobile` | رشته | بله | شماره موبایل با قالب 09120001111 | `09121119999` |

</div>

```ts
import { activePlates } from "./src/index.js";

const result = await activePlates("0057684356", "09121119999");

if (!result.success) {
  console.log(result.message);
} else {
  for (const item of result.data ?? []) console.log(item.plateNumber);
}
```

<div dir="rtl">

نمونه‌ی `data`:

</div>

```json
[
  {
    "nationalCode": "0057684356",
    "plateNumber": "ایران 68 - 245 ج 12",
    "revoked": false,
    "revokedDate": "1401/1/1 13:23:40",
    "revokedDescription": "شماره گذاری تهران - دارای مالک - پلاک آزاد",
    "serialNumber": "10100448779921"
  }
]
```

<div dir="rtl">

**نکته:** فهرست ممکن است خالی باشد.

### استعلام تاریخچه پلاک — PlateHistory

تاریخچه‌ی پلاک، مدل خودرو و تاریخ نصب و فک.

| پارامتر | نوع | اجباری | توضیح | نمونه‌مقدار |
|---|---|---|---|---|
| `nationalCode` | رشته | بله | کد ملی | `0010007700` |
| `plateNumber` | رشته | بله | پلاک خودرو | `ایران 11 – 1111 ب 11` |

</div>

```ts
import { plateHistory } from "./src/index.js";

const result = await plateHistory("0010007700", "ایران 11 – 1111 ب 11");

if (!result.success) {
  console.log(result.message);
} else {
  for (const item of result.data?.plateHistory ?? []) console.log(item.installDate);
}
```

<div dir="rtl">

نمونه‌ی `data`:

</div>

```json
{
  "plateHistory": [
    {
      "vehicleSystem": "پژو",
      "vehicleType": "206 تیپ 5",
      "installDate": "1402/01/01",
      "detachDate": "1403/01/01",
      "vehicleModel": "1400"
    }
  ],
  "description": "دارای مالک - نصب برروی وسیله",
  "serialNumber": "123456789"
}
```

<div dir="rtl">

**نکته:** قالب پلاک: `ایران 11 – 1111 ب 11`.

### استعلام کارت و سند خودرو — VehicleDocument

استعلام وضعیت کارت خودرو و سند مالکیت.

| پارامتر | نوع | اجباری | توضیح | نمونه‌مقدار |
|---|---|---|---|---|
| `nationalCode` | رشته | بله | کد ملی | `0010007700` |
| `plateNumber` | رشته | بله | پلاک خودرو | `ایران 11 – 1111 ب 11` |

</div>

```ts
import { vehicleDocument } from "./src/index.js";

const result = await vehicleDocument("0010007700", "ایران 11 – 1111 ب 11");

if (!result.success) {
  console.log(result.message);
} else {
  console.log(result.data?.cardIssuanceDate, result.data?.documentIssuanceDate);
}
```

<div dir="rtl">

نمونه‌ی `data`:

</div>

```json
{
  "cardStatus": {
    "code": "1",
    "description": "صادر شده"
  },
  "cardIssuanceDate": "1401/02/10",
  "cardPrintDate": "1401/02/12",
  "isSmartCard": true,
  "cardType": {
    "code": "1",
    "description": "کارت هوشمند"
  },
  "cardPostalBarcode": "123456789012345678901234",
  "documentStatus": 1,
  "documentIssuanceDate": "1401/02/10",
  "documentPrintDate": "1401/02/12",
  "documentType": {
    "code": "1",
    "description": "سند تک‌برگ"
  },
  "documentPostalBarcode": "123456789012345678901234"
}
```

<div dir="rtl">

**نکته:** قالب پلاک: `ایران 11 – 1111 ب 11`.

### وب سرویس معاینه فنی خودرو — TechnicalInspection

استعلام معاینه فنی خودرو یا موتورسیکلت و تاریخ انقضای آن.

| پارامتر | نوع | اجباری | توضیح | نمونه‌مقدار |
|---|---|---|---|---|
| `plateNumber` | رشته | بله | پلاک خودرو یا موتورسیکلت | `ایران 11 - 1111 ب 11` |

</div>

```ts
import { technicalInspection } from "./src/index.js";

const result = await technicalInspection("ایران 11 - 1111 ب 11");

if (!result.success) {
  console.log(result.message);
} else {
  console.log(result.data?.statusDescription, result.data?.expirationDate);
}
```

<div dir="rtl">

نمونه‌ی `data`:

</div>

```json
{
  "vehicle": "سواری",
  "model": "1400",
  "statusDescription": "معتبر",
  "testType": "ادواری",
  "expirationDate": "1404/05/01"
}
```

<div dir="rtl">

**نکته:** پلاک خودرو ۹ رقمی و پلاک موتورسیکلت ۱۳ رقمی است.

### وب سرویس استعلام جمعی خلافی خودرو — VehicleViolationSummary

استعلام جمع خلافی‌های خودرو با شناسه قبض و پرداخت.

| پارامتر | نوع | اجباری | توضیح | نمونه‌مقدار |
|---|---|---|---|---|
| `nationalCode` | رشته | بله | کد ملی | `0010007700` |
| `mobile` | رشته | بله | شماره موبایل با قالب 09120001111 | `09120001111` |
| `plateNumber` | رشته | بله | پلاک خودرو | `ایران 11 – 1111 ب 11` |

</div>

```ts
import { vehicleViolationSummary } from "./src/index.js";

const result = await vehicleViolationSummary("0010007700", "09120001111", "ایران 11 – 1111 ب 11");

if (!result.success) {
  console.log(result.message);
} else {
  console.log(result.data?.warningPrice, result.data?.billID);
}
```

<div dir="rtl">

نمونه‌ی `data`:

</div>

```json
{
  "plateChar": "ایران 11 – 1111 ب 11",
  "priceStatus": "دارای بدهی",
  "pageCount": 1,
  "billID": "1100151403410",
  "payID": "12500134",
  "warningPrice": "2500000",
  "inquiryPrice": "2500000",
  "enforcementInquiryNumber": "98765"
}
```

<div dir="rtl">

**نکته:** قالب پلاک: `ایران 11 – 1111 ب 11`. مبلغ‌ها به ریال است.

### وب سرویس استعلام خلافی خودرو — VehicleViolation

استعلام خلافی‌های خودرو با جزئیات هر تخلف.

| پارامتر | نوع | اجباری | توضیح | نمونه‌مقدار |
|---|---|---|---|---|
| `nationalCode` | رشته | بله | کد ملی | `0010007700` |
| `mobile` | رشته | بله | شماره موبایل با قالب 09120001111 | `09120001111` |
| `plateNumber` | رشته | بله | پلاک خودرو | `ایران 11 – 1111 ب 11` |

</div>

```ts
import { vehicleViolation } from "./src/index.js";

const result = await vehicleViolation("0010007700", "09120001111", "ایران 11 – 1111 ب 11");

if (!result.success) {
  console.log(result.message);
} else {
  for (const item of result.data?.warnings ?? []) console.log(item.finalPrice);
}
```

<div dir="rtl">

نمونه‌ی `data`:

</div>

```json
{
  "warnings": [
    {
      "serialNumber": "987654321",
      "violationOccureDate": "1403/07/15",
      "violationOccureTime": "08:45",
      "violationDeliveryType": {
        "description": "دوربین"
      },
      "violationAddress": "تهران، بزرگراه همت",
      "violationType": {
        "code": "2008",
        "description": "سرعت غیرمجاز"
      },
      "finalPrice": "2500000",
      "billID": "1100151403410",
      "payID": "12500134",
      "hasImage": "1",
      "warningID": "1234",
      "investigationAbility": "0",
      "warningDetailID": "5678"
    }
  ],
  "plateDictation": "یازده ب یک‌صد و یازده ایران یازده",
  "plateChar": "ایران 11 – 1111 ب 11",
  "complaintStatus": "0",
  "complaintDescription": null,
  "updateDate": "1403/08/01",
  "inquiryDate": "1403/08/02",
  "inquiryTime": "10:30",
  "priceStatus": "دارای بدهی",
  "pageCount": 1,
  "trackingCode": "123456",
  "billID": "1100151403410",
  "payID": "12500134",
  "warningPrice": "2500000",
  "inquiryPrice": "2500000",
  "enforcementInquiryNumber": "98765",
  "warningId": "1234",
  "inquiryPriceDictation": "دو میلیون و پانصد هزار ریال"
}
```

<div dir="rtl">

**نکته:** قالب پلاک: `ایران 11 – 1111 ب 11`. مبلغ‌ها به ریال است.

### استعلام وضعیت اتباع — NationalityStatus

استعلام اعتبار کارت اتباع از مراجع انتظامی.

| پارامتر | نوع | اجباری | توضیح | نمونه‌مقدار |
|---|---|---|---|---|
| `code` | رشته | بله | کد تبعه، متناسب با `codeType` | `121302310622` |
| `codeType` | عدد صحیح | بله | نوع کد؛ مقدارها در نکته آمده است | `2` |

</div>

```ts
import { nationalityStatus } from "./src/index.js";

const result = await nationalityStatus("121302310622", 2);

if (!result.success) {
  console.log(result.message);
} else {
  console.log(result.data?.firstName, result.data?.lastName);
}
```

<div dir="rtl">

نمونه‌ی `data`:

</div>

```json
{
  "id": 1,
  "uniqeCode": 12345678901234,
  "fidaCode": 987654321,
  "birthDate": "2025-12-31T00:00:00",
  "birthDatePersian": "1370/01/01",
  "firstName": "علی",
  "lastName": "رضایی",
  "fatherName": "محمد",
  "grandFatherName": "حسین",
  "gender": 1,
  "provinceID": 10,
  "province": "تهران",
  "nationalityID": 1,
  "nationalityName": "افغانستان",
  "status": 1,
  "familyID": 1234567890,
  "exit": true,
  "identityCode": 1234567890,
  "relative": 0,
  "education": 0,
  "isActive": true,
  "deleteAt": ""
}
```

<div dir="rtl">

**نکته:** مقدارهای `codeType`: کد شناسایی تبعه = ۱، فیدا = ۲، شناسه فراگیر ناجا = ۳ و کد یکتا = ۴.

### وب سرویس قبض آب — WatterBill

بررسی وضعیت پرداخت و بدهی قبض آب.

| پارامتر | نوع | اجباری | توضیح | نمونه‌مقدار |
|---|---|---|---|---|
| `billID` | رشته | بله | شناسه قبض | `1100151403410` |

</div>

```ts
import { watterBill } from "./src/index.js";

const result = await watterBill("1100151403410");

if (!result.success) {
  console.log(result.message);
} else {
  console.log(result.data?.amount, result.data?.payID);
}
```

<div dir="rtl">

نمونه‌ی `data`:

</div>

```json
{
  "amount": 150000,
  "billID": "1100151403410",
  "payID": "987654321",
  "date": "1404/01/01"
}
```

<div dir="rtl">

**نکته:** املای نام سرویس همان املای رسمی OpenAPI است.

### وب سرویس قبض آب با جزئیات — WatterBillInfo

وضعیت پرداخت قبض آب به‌همراه مشخصات مشترک.

| پارامتر | نوع | اجباری | توضیح | نمونه‌مقدار |
|---|---|---|---|---|
| `billID` | رشته | بله | شناسه قبض | `1100151403410` |

</div>

```ts
import { watterBillInfo } from "./src/index.js";

const result = await watterBillInfo("1100151403410");

if (!result.success) {
  console.log(result.message);
} else {
  console.log(result.data?.amount, result.data?.payID);
}
```

<div dir="rtl">

نمونه‌ی `data`:

</div>

```json
{
  "info": {
    "ownerName": "نسیم مطهری",
    "address": "تهران تهران خیایان مطهری",
    "postalCode": "1234567890",
    "usageType": "خانگی",
    "meterNumber": "987654",
    "fileNumber": "101",
    "city": "تهران",
    "capacity": 25,
    "previousReadDate": "1402/1/1",
    "currentReadDate": "1402/1/1",
    "currentConsumption": 150,
    "previousNumber": 1050,
    "currentNumber": 1150
  },
  "print": "...",
  "amount": 150000,
  "billID": "1100151403410",
  "payID": "987654321",
  "date": "1404/01/01"
}
```

<div dir="rtl">

**نکته:** املای نام سرویس همان املای رسمی OpenAPI است.

### وب سرویس قبض گاز — GasBill

بررسی وضعیت پرداخت و بدهی قبض گاز.

| پارامتر | نوع | اجباری | توضیح | نمونه‌مقدار |
|---|---|---|---|---|
| `billID` | رشته | بله | شناسه قبض | `1100151403410` |

</div>

```ts
import { gasBill } from "./src/index.js";

const result = await gasBill("1100151403410");

if (!result.success) {
  console.log(result.message);
} else {
  console.log(result.data?.amount, result.data?.payID);
}
```

<div dir="rtl">

نمونه‌ی `data`:

</div>

```json
{
  "amount": 150000,
  "billID": "1100151403410",
  "payID": "987654321",
  "date": "1404/01/01"
}
```

<div dir="rtl">

### وب سرویس قبض گاز با جزئیات — GasBillInfo

وضعیت پرداخت قبض گاز به‌همراه مشخصات اشتراک.

| پارامتر | نوع | اجباری | توضیح | نمونه‌مقدار |
|---|---|---|---|---|
| `billID` | رشته | بله | شناسه اشتراک | `1100151403410` |

</div>

```ts
import { gasBillInfo } from "./src/index.js";

const result = await gasBillInfo("1100151403410");

if (!result.success) {
  console.log(result.message);
} else {
  console.log(result.data?.amount, result.data?.payID);
}
```

<div dir="rtl">

نمونه‌ی `data`:

</div>

```json
{
  "info": {
    "ownerName": "نسیم مطهری",
    "address": "تهران تهران خیایان مطهری",
    "postalCode": "1234567890",
    "usageType": "خانگی",
    "meterNumber": "987654",
    "fileNumber": "101",
    "city": "تهران",
    "capacity": 25,
    "previousReadDate": "1402/1/1",
    "currentReadDate": "1402/1/1",
    "currentConsumption": 150,
    "previousNumber": 1050,
    "currentNumber": 1150
  },
  "print": "...",
  "amount": 150000,
  "billID": "1100151403410",
  "payID": "987654321",
  "date": "1404/01/01"
}
```

<div dir="rtl">

**نکته:** در این سرویس، `billID` شناسه اشتراک است.

### وب سرویس قبض برق — PowerBill

بررسی وضعیت پرداخت و بدهی قبض برق.

| پارامتر | نوع | اجباری | توضیح | نمونه‌مقدار |
|---|---|---|---|---|
| `billID` | رشته | بله | شناسه قبض | `1100151403410` |

</div>

```ts
import { powerBill } from "./src/index.js";

const result = await powerBill("1100151403410");

if (!result.success) {
  console.log(result.message);
} else {
  console.log(result.data?.amount, result.data?.payID);
}
```

<div dir="rtl">

نمونه‌ی `data`:

</div>

```json
{
  "amount": 150000,
  "billID": "1100151403410",
  "payID": "987654321",
  "date": "1404/01/01"
}
```

<div dir="rtl">

### وب سرویس قبض برق با جزئیات — PowerBillInfo

وضعیت پرداخت قبض برق به‌همراه مشخصات مشترک.

| پارامتر | نوع | اجباری | توضیح | نمونه‌مقدار |
|---|---|---|---|---|
| `billID` | رشته | بله | شناسه قبض | `1100151403410` |

</div>

```ts
import { powerBillInfo } from "./src/index.js";

const result = await powerBillInfo("1100151403410");

if (!result.success) {
  console.log(result.message);
} else {
  console.log(result.data?.amount, result.data?.payID);
}
```

<div dir="rtl">

نمونه‌ی `data`:

</div>

```json
{
  "info": {
    "ownerName": "نسیم مطهری",
    "address": "تهران تهران خیایان مطهری",
    "postalCode": "1234567890",
    "usageType": "خانگی",
    "meterNumber": "987654",
    "fileNumber": "101",
    "city": "تهران",
    "capacity": 25,
    "previousReadDate": "1402/1/1",
    "currentReadDate": "1402/1/1",
    "currentConsumption": 150,
    "previousNumber": 1050,
    "currentNumber": 1150
  },
  "print": "...",
  "amount": 150000,
  "billID": "1100151403410",
  "payID": "987654321",
  "date": "1404/01/01"
}
```

<div dir="rtl">

### وب سرویس قبض موبایل — MobileBill

بررسی وضعیت پرداخت و بدهی قبض موبایل.

| پارامتر | نوع | اجباری | توضیح | نمونه‌مقدار |
|---|---|---|---|---|
| `mobile` | رشته | بله | شماره موبایل | `09120000000` |

</div>

```ts
import { mobileBill } from "./src/index.js";

const result = await mobileBill("09120000000");

if (!result.success) {
  console.log(result.message);
} else {
  console.log(result.data?.amount, result.data?.payID);
}
```

<div dir="rtl">

نمونه‌ی `data`:

</div>

```json
{
  "amount": 125000,
  "billID": "1100151403410",
  "payID": "12500134",
  "date": "1403/08/01"
}
```

<div dir="rtl">

### وب سرویس قبض تلفن ثابت — TelBill

بررسی وضعیت پرداخت و بدهی قبض تلفن ثابت.

| پارامتر | نوع | اجباری | توضیح | نمونه‌مقدار |
|---|---|---|---|---|
| `tel` | رشته | بله | شماره تلفن ثابت همراه با کد شهر | `02188001111` |

</div>

```ts
import { telBill } from "./src/index.js";

const result = await telBill("02188001111");

if (!result.success) {
  console.log(result.message);
} else {
  console.log(result.data?.amount, result.data?.payID);
}
```

<div dir="rtl">

نمونه‌ی `data`:

</div>

```json
{
  "amount": 125000,
  "billID": "1100151403410",
  "payID": "12500134",
  "date": "1403/08/01"
}
```

<div dir="rtl">

---

## ۷. سناریوهای پرکاربرد

الگوی هر سناریو یکی است: بررسی ورودی، یک فراخوانی، بررسی `success` و سپس استفاده از `data`. اگر نتیجه ناموفق بود، برنامه پیام را نشان می‌دهد و متوقف می‌شود.

### ارسال کد تایید پیامکی — SmsOTP

کد با `randomInt` ساخته و با زمان انقضا نگه‌داری می‌شود. متغیر `store` فقط برای تست است؛ در محیط اصلی از Redis استفاده کنید.

</div>

```ts
import { randomInt } from "node:crypto";
import { smsOtp } from "./src/index.js";

const store = new Map<string, { code: string; sentAt: number; expiresAt: number }>();

async function sendCode(mobile: string): Promise<string> {
  if (!/^09\d{9}$/.test(mobile)) return "شماره موبایل درست نیست.";

  const last = store.get(mobile);
  if (last && Date.now() - last.sentAt < 120_000) return "کمی بعد دوباره درخواست دهید.";

  const code = String(randomInt(100000, 1000000));
  const result = await smsOtp(code, mobile);
  if (!result.success || !result.data) return result.message ?? "کد ارسال نشد.";

  store.set(mobile, { code, sentAt: Date.now(), expiresAt: Date.now() + 180_000 });
  return "کد تایید ارسال شد.";
}

console.log(await sendCode("09120000000"));
```

<div dir="rtl">

هنگام بررسی کد، زمان انقضا را کنترل کنید و کد را پس از اولین استفاده‌ی موفق حذف کنید. کد را هرگز در پاسخ HTTP یا لاگ نیاورید.

### ارسال پیامک خدماتی — SendSms

شماره‌ها پیش از ارسال بررسی می‌شوند تا برای درخواست نادرست هزینه‌ای پرداخت نشود.

</div>

```ts
import { sendSms } from "./src/index.js";

async function notify(message: string, mobiles: string[]): Promise<string> {
  if (!mobiles.every((mobile) => /^09\d{9}$/.test(mobile))) return "یکی از شماره‌ها درست نیست.";

  const result = await sendSms(message, mobiles);
  if (!result.success) return result.message ?? "پیامک ثبت نشد.";

  return `پیامک ثبت شد. مقدار نتیجه: ${result.data}`;
}

console.log(await notify("بسته شما ارسال شد", ["09120001111", "09120002222"]));
```

<div dir="rtl">

### نمایش نام دارنده‌ی شبا — IbanInfo

پیش از واریز وجه، نام دارنده و بانک شبا را به کاربر نشان دهید.

</div>

```ts
import { ibanInfo } from "./src/index.js";

async function ibanOwner(iban: string): Promise<string> {
  if (!/^IR\d{24}$/.test(iban)) return "شماره شبا درست نیست.";

  const result = await ibanInfo(iban);
  if (!result.success || !result.data) return result.message ?? "اطلاعاتی پیدا نشد.";

  const { name, bankName, active } = result.data;
  return `دارنده: ${name}، بانک: ${bankName}، وضعیت: ${active ? "فعال" : "غیرفعال"}`;
}

console.log(await ibanOwner("IR820540102680020817909002"));
```

<div dir="rtl">

---

## ۸. بررسی اتصال و کلید

سرویس `Echo` رایگان است و ساختار پاسخ آن با بقیه یکسان است:

</div>

```ts
import { echo } from "./src/index.js";

const result = await echo("علی");

if (!result.success) {
  console.log(result.message);
} else {
  console.log(result.data?.tokenStatus ? "اتصال و کلید درست است." : "کلید را در APIIR_TOKEN تنظیم کنید.");
}
```

<div dir="rtl">

- **اتصال:** اگر `success` برابر `true` بود، ارتباط با سرور برقرار است.
- **کلید:** درستی کلید فقط از `data.tokenStatus` معلوم می‌شود، چون `Echo` با کلید نامعتبر هم پاسخ موفق می‌دهد.

---

## ۹. مدیریت خطا

فقط `success` را بررسی کنید. دلیل ناموفق بودن در `message` و معادل عددی آن در `code` است. از مقدار `code` نمی‌توان فهمید که درخواست به سرور رسیده است یا نه.

| نشانه | علت احتمالی | راه‌حل |
|---|---|---|
| کد `401` | کلید تنظیم نشده، نامعتبر یا محدود به IP دیگر است | کلید را از `https://p.api.ir` دوباره کپی و محدودیت IP آن را بررسی کنید |
| پیام خطای اتصال یا DNS | مسیر خروجی سرور شما به `s.api.ir` بسته است | فایروال یا پروکسی سرور را بررسی کنید |
| پیام خطای گواهی SSL | گواهی‌های سرور شما قدیمی است | به‌روزرسانی Node.js یا گواهی‌های ریشه‌ی سرور |
| پایان زمان انتظار | پاسخ در زمان تعیین‌شده نرسیده است | مقدار Timeout همان فراخوانی را بیشتر کنید |
| خطای CORS در مرورگر | کد در سمت کاربر اجرا شده است | فراخوانی را به سمت سرور ببرید |

> پس از پاسخ ناموفق، درخواست را خودکار تکرار نکنید؛ هر فراخوانی ممکن است از اعتبار حساب کم کند. پیام را به کاربر نشان دهید و منتظر تصمیم او بمانید.

---

## ۱۰. نکات امنیتی و عملیاتی

- **سمت سرور:** کلید هرگز به مرورگر نرسد. در Next.js از Route Handler یا Server Action استفاده کنید و نام کلید با <code dir="ltr">NEXT_PUBLIC_</code> شروع نشود.
- **نگه‌داری کلید:** فایل دارای کلید واقعی را در گیت قرار ندهید و از متغیر محیطی استفاده کنید.
- **ورودی کاربر:** پیش از ارسال، قالب کد ملی، موبایل، شبا و کد پستی را بررسی کنید.
- **ارسال دوباره‌ی فرم:** پس از کلیک، دکمه را غیرفعال کنید تا یک کاربر چند درخواست هم‌زمان نفرستد.
- **محدودیت IP:** برای کلیدهای سرور، محدودیت IP را در پنل فعال کنید.
- **مالکیت کلید:** پس از تحویل پروژه، کلید خود را حذف کنید تا مالک پروژه کلید خودش را بسازد.

---

## ۱۱. پشتیبانی و منابع

- وب‌سایت `https://api.ir`
- پنل کاربری `https://p.api.ir`
- نمونه‌کد زبان‌ها `https://s.api.ir/code`
- نسخه‌ی به‌روز OpenAPI در `https://s.api.ir/json`
- مستندات Postman در `https://documenter.getpostman.com/view/40733477/2sAYJ7gJsi`
- وضعیت سرویس‌ها `https://status.api.ir/status/api-ir`
- ایمیل `info@api.ir`
- تلفن `90002244`
- مخزن `https://github.com/api-ir/typescript-sdk`

</div>
