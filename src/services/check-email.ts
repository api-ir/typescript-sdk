/**
 * API.IR TypeScript SDK
 * اعتبار سنجی ایمیل
 *
 * @see https://api.ir
 */

import { request, type ApiResult } from "../core.js";

const URL = "https://s.api.ir/api/sw1/CheckEmail";

/**
 * استعلام صحت آدرس و فعال بودن یک ایمیل
 *
 * @param email نشانی ایمیل
 * @param timeout مقدار Timeout به ثانیه؛ پیش‌فرض از تنظیم سراسری
 * @returns مقدار data برابر true یعنی ایمیل معتبر است
 */
export function checkEmail(
  email: string,
  timeout?: number,
): Promise<ApiResult<boolean>> {
  return request<boolean>(URL, { email }, timeout);
}
