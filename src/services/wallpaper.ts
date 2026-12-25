/**
 * API.IR TypeScript SDK
 * وب سرویس بگراند پویا برنامه
 *
 * @see https://api.ir
 */

import { request, type ApiResult } from "../core.js";

const URL = "https://s.api.ir/api/sw1/Wallpaper";

/**
 * دریافت روزانه‌ی تصویر پس‌زمینه‌ی جدید برای نرم‌افزار یا سایت
 *
 * @param timeout مقدار Timeout به ثانیه؛ پیش‌فرض از تنظیم سراسری
 * @returns نتیجه در data
 */
export function wallpaper(
  timeout?: number,
): Promise<ApiResult<string>> {
  return request<string>(URL, {}, timeout);
}
