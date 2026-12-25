/**
 * API.IR TypeScript SDK
 * استعلام رنگ چک صیادی
 *
 * @see https://api.ir
 */

import { request, type ApiResult } from "../core.js";

const URL = "https://s.api.ir/api/sw1/ChequeColor";

/** نتیجه‌ی استعلام رنگ چک صیادی */
export interface ChequeColorRes {
  /** کد رنگ چک */
  chequeColor: string | null;
  /** سفید=1 زرد=2 نارنجی=3 قهوه‌ای=4 قرمز=5 */
  chequeColorCode: number;
}

/**
 * استعلام رنگ چک صیادی برای سنجش ریسک معامله
 *
 * @param nationalCode کد ملی یا شناسه ملی
 * @param isCompany شخص حقوقی true و شخص حقیقی false
 * @param timeout مقدار Timeout به ثانیه؛ پیش‌فرض از تنظیم سراسری
 * @returns نتیجه در data، مثل data.chequeColor
 */
export function chequeColor(
  nationalCode: string,
  isCompany: boolean,
  timeout?: number,
): Promise<ApiResult<ChequeColorRes>> {
  return request<ChequeColorRes>(URL, { nationalCode, isCompany }, timeout);
}
