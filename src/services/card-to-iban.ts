/**
 * API.IR TypeScript SDK
 * سرویس تبدیل کارت به شبا
 *
 * @see https://api.ir
 */

import { request, type ApiResult } from "../core.js";

const URL = "https://s.api.ir/api/sw1/CardToIban";

/** نتیجه‌ی سرویس تبدیل کارت به شبا */
export interface CardToIbanRes {
  /** نام */
  name: string | null;
  /** شبا */
  iban: string | null;
  /** نام بانک */
  bankName: string | null;
}

/**
 * دریافت مشخصات شبای یک کارت بانکی
 *
 * @param cardNumber شماره کارت بانکی ۱۶ رقمی
 * @param timeout مقدار Timeout به ثانیه؛ پیش‌فرض از تنظیم سراسری
 * @returns نتیجه در data، مثل data.iban
 */
export function cardToIban(
  cardNumber: string,
  timeout?: number,
): Promise<ApiResult<CardToIbanRes>> {
  return request<CardToIbanRes>(URL, { cardNumber }, timeout);
}
