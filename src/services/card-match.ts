/**
 * API.IR TypeScript SDK
 * تطبیق کد ملی با کارت بانکی
 *
 * @see https://api.ir
 */

import { request, type ApiResult } from "../core.js";

const URL = "https://s.api.ir/api/sw1/CardMatch";

/**
 * اطمینان از تعلق کارت بانکی به کد ملی مشتری
 *
 * @param nationalCode کد ملی
 * @param birthDate تاریخ تولد شمسی با قالب 1370/1/1
 * @param cardNumber شماره کارت بانکی ۱۶ رقمی
 * @param timeout مقدار Timeout به ثانیه؛ پیش‌فرض از تنظیم سراسری
 * @returns مقدار data برابر true یعنی تطابق دارد
 */
export function cardMatch(
  nationalCode: string,
  birthDate: string,
  cardNumber: string,
  timeout?: number,
): Promise<ApiResult<boolean>> {
  return request<boolean>(URL, { nationalCode, birthDate, cardNumber }, timeout);
}
