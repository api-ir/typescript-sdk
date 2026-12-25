/**
 * API.IR TypeScript SDK
 * وب سرویس دریافت IP برنامه (کلاینت)
 *
 * @see https://api.ir
 */

import { request, type ApiResult } from "../core.js";

const URL = "https://s.api.ir/api/sw1/MyIP";

/**
 * دریافت IP برنامه برای بررسی اتصال و تنظیم محدودیت IP کلیدها
 *
 * @param timeout مقدار Timeout به ثانیه؛ پیش‌فرض از تنظیم سراسری
 * @returns نتیجه در data
 */
export function myIp(
  timeout?: number,
): Promise<ApiResult<string>> {
  return request<string>(URL, {}, timeout);
}
