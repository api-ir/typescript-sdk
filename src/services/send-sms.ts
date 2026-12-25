/**
 * API.IR TypeScript SDK
 * ارسال پیامک خدماتی
 *
 * @see https://api.ir
 */

import { request, type ApiResult } from "../core.js";

const URL = "https://s.api.ir/api/sw1/SendSms";

/**
 * ارسال انواع پیامک با خط اختصاصی و خدماتی به فهرستی از شماره‌ها
 *
 * @param message متن پیامک
 * @param mobiles فهرست شماره‌های موبایل
 * @param timeout مقدار Timeout به ثانیه؛ پیش‌فرض از تنظیم سراسری
 * @returns نتیجه در data
 */
export function sendSms(
  message: string,
  mobiles: string[],
  timeout?: number,
): Promise<ApiResult<number>> {
  return request<number>(URL, { message, mobiles }, timeout);
}
