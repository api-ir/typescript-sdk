/**
 * API.IR TypeScript SDK
 * وب سرویس تشخیص IP ایرانی
 *
 * @see https://api.ir
 */

import { request, type ApiResult } from "../core.js";

const URL = "https://s.api.ir/api/sw1/IPIsIran";

/**
 * تشخیص ایرانی بودن IP کاربر
 *
 * @param ip نشانی IP نسخه‌ی ۴
 * @param timeout مقدار Timeout به ثانیه؛ پیش‌فرض از تنظیم سراسری
 * @returns مقدار data برابر true یعنی آی‌پی ایرانی است
 */
export function ipIsIran(
  ip: string,
  timeout?: number,
): Promise<ApiResult<boolean>> {
  return request<boolean>(URL, { ip }, timeout);
}
