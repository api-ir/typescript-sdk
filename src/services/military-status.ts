/**
 * API.IR TypeScript SDK
 * استعلام خدمت سربازی
 *
 * @see https://api.ir
 */

import { request, type ApiResult } from "../core.js";

const URL = "https://s.api.ir/api/sw1/MilitaryStatus";

/** نتیجه‌ی استعلام خدمت سربازی */
export interface MilitaryStatusRes {
  /** مجاز بودن شخص از نظر وضعیت نظام وظیفه */
  isAllowed: boolean;
}

/**
 * استعلام وضعیت نظام وظیفه با کد ملی و تاریخ تولد
 *
 * @param nationalCode کد ملی
 * @param birthDate تاریخ تولد شمسی با قالب 1370/05/20
 * @param timeout مقدار Timeout به ثانیه؛ پیش‌فرض از تنظیم سراسری
 * @returns نتیجه در data، مثل data.isAllowed
 */
export function militaryStatus(
  nationalCode: string,
  birthDate: string,
  timeout?: number,
): Promise<ApiResult<MilitaryStatusRes>> {
  return request<MilitaryStatusRes>(URL, { nationalCode, birthDate }, timeout);
}
