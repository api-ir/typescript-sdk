/**
 * API.IR TypeScript SDK
 * استعلام نام دارنده شبا
 *
 * @see https://api.ir
 */

import { request, type ApiResult } from "../core.js";

const URL = "https://s.api.ir/api/sw1/IbanInfo";

/** نتیجه‌ی استعلام نام دارنده شبا */
export interface IbanInfoRes {
  /** نام */
  name: string | null;
  /** نام بانک */
  bankName: string | null;
  /** فعال است؟ */
  active: boolean;
}

/**
 * استعلام نام شخص، نام بانک و فعال بودن شبا
 *
 * @param iban شماره شبا ۲۶ نویسه‌ای با پیشوند IR
 * @param timeout مقدار Timeout به ثانیه؛ پیش‌فرض از تنظیم سراسری
 * @returns نتیجه در data، مثل data.name
 */
export function ibanInfo(
  iban: string,
  timeout?: number,
): Promise<ApiResult<IbanInfoRes>> {
  return request<IbanInfoRes>(URL, { iban }, timeout);
}
