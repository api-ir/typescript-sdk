/**
 * API.IR TypeScript SDK
 * سرویس دریافت لوکیشن با کدپستی
 *
 * @see https://api.ir
 */

import { request, type ApiResult } from "../core.js";

const URL = "https://s.api.ir/api/sw1/PostalCodeLocation";

/** نتیجه‌ی سرویس دریافت لوکیشن با کدپستی */
export interface PostalCodeLocationRes {
  /** لینک نمایش لوکیشن */
  mapUrl: string | null;
  /** عرض جغرافیایی */
  lat: number;
  /** طول جغرافیایی */
  long: number;
}

/**
 * دریافت موقعیت جغرافیایی یک کد پستی
 *
 * @param postalCode کد پستی ۱۰ رقمی
 * @param timeout مقدار Timeout به ثانیه؛ پیش‌فرض از تنظیم سراسری
 * @returns نتیجه در data، مثل data.mapUrl
 */
export function postalCodeLocation(
  postalCode: string,
  timeout?: number,
): Promise<ApiResult<PostalCodeLocationRes>> {
  return request<PostalCodeLocationRes>(URL, { postalCode }, timeout);
}
