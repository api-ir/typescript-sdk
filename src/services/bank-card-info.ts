/**
 * API.IR TypeScript SDK
 * استعلام مشخصات کارت بانکی
 *
 * @see https://api.ir
 */

import { request, type ApiResult } from "../core.js";

const URL = "https://s.api.ir/api/sw1/BankCardInfo";

/** نتیجه‌ی استعلام مشخصات کارت بانکی */
export interface BankCardInfoRes {
  /** نام کارت */
  name: string | null;
  /** شماره شبا */
  iban: string | null;
  /** شماره حساب */
  accountNumber: string | null;
}

/**
 * استعلام نام دارنده، شماره شبا و شماره حساب از شماره کارت
 *
 * @param cardNumber شماره کارت بانکی ۱۶ رقمی
 * @param timeout مقدار Timeout به ثانیه؛ پیش‌فرض از تنظیم سراسری
 * @returns نتیجه در data، مثل data.name
 */
export function bankCardInfo(
  cardNumber: string,
  timeout?: number,
): Promise<ApiResult<BankCardInfoRes>> {
  return request<BankCardInfoRes>(URL, { cardNumber }, timeout);
}
