/**
 * API.IR TypeScript SDK
 * تطبیق کد ملی با شبا
 *
 * @see https://api.ir
 */

import { request, type ApiResult } from "../core.js";

const URL = "https://s.api.ir/api/sw1/IbanMatch";

/**
 * اطمینان از تعلق شماره شبا به کد ملی مشتری
 *
 * @param nationalCode کد ملی
 * @param birthDate تاریخ تولد شمسی با قالب 1370/1/1
 * @param iban شماره شبا ۲۶ نویسه‌ای با پیشوند IR
 * @param timeout مقدار Timeout به ثانیه؛ پیش‌فرض از تنظیم سراسری
 * @returns مقدار data برابر true یعنی تطابق دارد
 */
export function ibanMatch(
  nationalCode: string,
  birthDate: string,
  iban: string,
  timeout?: number,
): Promise<ApiResult<boolean>> {
  return request<boolean>(URL, { nationalCode, birthDate, iban }, timeout);
}
