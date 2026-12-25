/**
 * API.IR TypeScript SDK
 * تطبیق کارت بانکی با موبایل
 *
 * @see https://api.ir
 */

import { request, type ApiResult } from "../core.js";

const URL = "https://s.api.ir/api/sw1/CardMobileMatch";

/**
 * اطمینان از تعلق کارت بانکی به شماره موبایل مشتری
 *
 * @param mobile شماره موبایل با قالب 09120001111
 * @param cardNumber شماره کارت بانکی ۱۶ رقمی
 * @param timeout مقدار Timeout به ثانیه؛ پیش‌فرض از تنظیم سراسری
 * @returns مقدار data برابر true یعنی تطابق دارد
 */
export function cardMobileMatch(
  mobile: string,
  cardNumber: string,
  timeout?: number,
): Promise<ApiResult<boolean>> {
  return request<boolean>(URL, { mobile, cardNumber }, timeout);
}
