/**
 * API.IR TypeScript SDK
 * احراز هویت شاهکار Pro
 *
 * @see https://api.ir
 */

import { request, type ApiResult } from "../core.js";

const URL = "https://s.api.ir/api/sw1/ShahkarPro";

/**
 * نسخه Pro شاهکار با پایداری بالاتر، مناسب سازمان‌ها و کسب‌وکارهای بزرگ
 *
 * @param nationalCode کد ملی یا شناسه ملی
 * @param mobile شماره موبایل با قالب 09120001111
 * @param isCompany شخص حقوقی true و شخص حقیقی false
 * @param timeout مقدار Timeout به ثانیه؛ پیش‌فرض از تنظیم سراسری
 * @returns مقدار data برابر true یعنی تطابق دارد
 */
export function shahkarPro(
  nationalCode: string,
  mobile: string,
  isCompany: boolean,
  timeout?: number,
): Promise<ApiResult<boolean>> {
  return request<boolean>(URL, { nationalCode, mobile, isCompany }, timeout);
}
