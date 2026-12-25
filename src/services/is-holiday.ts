/**
 * API.IR TypeScript SDK
 * استعلام تعطیلی امروز
 *
 * @see https://api.ir
 */

import { request, type ApiResult } from "../core.js";

const URL = "https://s.api.ir/api/sw1/IsHoliday";

/**
 * تعیین تعطیل بودن امروز برای اجرا یا توقف سرویس‌ها
 *
 * @param weekend تعطیلات آخر هفته هم در نظر گرفته شود
 * @param timeout مقدار Timeout به ثانیه؛ پیش‌فرض از تنظیم سراسری
 * @returns مقدار data برابر true یعنی امروز تعطیل است
 */
export function isHoliday(
  weekend?: boolean,
  timeout?: number,
): Promise<ApiResult<boolean>> {
  return request<boolean>(URL, { weekend }, timeout);
}
