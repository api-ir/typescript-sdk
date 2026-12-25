/**
 * API.IR TypeScript SDK
 * وب سرویس تماس تلفنی
 *
 * @see https://api.ir
 */

import { request, type ApiResult } from "../core.js";

const URL = "https://s.api.ir/api/sw1/Call";

/**
 * برقراری تماس تلفنی و پخش پیام صوتی برای فهرستی از شماره‌ها
 *
 * @param voiceID شناسه فایل صوتی
 * @param numbers فهرست شماره‌های موبایل یا تلفن ثابت
 * @param timeout مقدار Timeout به ثانیه؛ پیش‌فرض از تنظیم سراسری
 * @returns مقدار data برابر true یعنی تماس ثبت شد
 */
export function call(
  voiceID: string,
  numbers: string[],
  timeout?: number,
): Promise<ApiResult<boolean>> {
  return request<boolean>(URL, { voiceID, numbers }, timeout);
}
