/**
 * API.IR TypeScript SDK
 * نمونه‌ی استفاده؛ تست اتصال و کلید با سرویس رایگان Echo
 *
 * @see https://api.ir
 */

import { echo } from "./src/index.js";

// این سرویس هزینه ندارد
const result = await echo("علی");

if (!result.success) {
  console.log(`اتصال برقرار نشد: ${result.message} (code: ${result.code})`);
} else if (!result.data?.tokenStatus) {
  // سرویس Echo با کلید نامعتبر هم موفق است؛ درستی کلید در tokenStatus می‌آید
  console.log("اتصال برقرار است؛ کلید خود را در APIIR_TOKEN تنظیم کنید.");
} else {
  console.log(`اتصال و کلید درست است: ${result.data.greeting}`);
}
