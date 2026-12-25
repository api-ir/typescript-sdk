/**
 * API.IR TypeScript SDK
 * استعلام نام مالک کارت بانکی
 *
 * @see https://api.ir
 */

import { request, type ApiResult } from "../core.js";

const URL = "https://s.api.ir/api/sw1/CardInfo";

/** نتیجه‌ی استعلام نام مالک کارت بانکی */
export interface CardInfoRes {
  /** نام کارت */
  name: string | null;
}

/**
 * استعلام نام صاحب یک کارت بانکی
 *
 * @param cardNumber شماره کارت بانکی ۱۶ رقمی
 * @param timeout مقدار Timeout به ثانیه؛ پیش‌فرض از تنظیم سراسری
 * @returns نتیجه در data، مثل data.name
 */
export function cardInfo(
  cardNumber: string,
  timeout?: number,
): Promise<ApiResult<CardInfoRes>> {
  return request<CardInfoRes>(URL, { cardNumber }, timeout);
}
