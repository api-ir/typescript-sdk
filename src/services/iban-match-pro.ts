/**
 * API.IR TypeScript SDK
 * تطبیق کد ملی با شبا پرو (سیاح)
 *
 * @see https://api.ir
 */

import { request, type ApiResult } from "../core.js";

const URL = "https://s.api.ir/api/sw1/IbanMatchPro";

/**
 * تطبیق شبا با کد ملی بدون تاریخ تولد (سیاح)
 *
 * @param nationalCode کد ملی
 * @param iban شماره شبا ۲۶ نویسه‌ای با پیشوند IR
 * @param timeout مقدار Timeout به ثانیه؛ پیش‌فرض از تنظیم سراسری
 * @returns مقدار data برابر true یعنی تطابق دارد
 */
export function ibanMatchPro(
  nationalCode: string,
  iban: string,
  timeout?: number,
): Promise<ApiResult<boolean>> {
  return request<boolean>(URL, { nationalCode, iban }, timeout);
}
