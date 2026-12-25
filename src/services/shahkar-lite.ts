/**
 * API.IR TypeScript SDK
 * احراز هویت شاهکار Lite
 *
 * @see https://api.ir
 */

import { request, type ApiResult } from "../core.js";

const URL = "https://s.api.ir/api/sw1/ShahkarLite";

/**
 * نسخه Lite شاهکار؛ تطبیق کد ملی با موبایل، مناسب کسب‌وکارهای کوچک
 *
 * @param nationalCode کد ملی
 * @param mobile شماره موبایل با قالب 09120001111
 * @param timeout مقدار Timeout به ثانیه؛ پیش‌فرض از تنظیم سراسری
 * @returns مقدار data برابر true یعنی تطابق دارد
 */
export function shahkarLite(
  nationalCode: string,
  mobile: string,
  timeout?: number,
): Promise<ApiResult<boolean>> {
  return request<boolean>(URL, { nationalCode, mobile }, timeout);
}
