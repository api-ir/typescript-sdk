/**
 * API.IR TypeScript SDK
 * استعلام دارنده اینماد
 *
 * @see https://api.ir
 */

import { request, type ApiResult } from "../core.js";

const URL = "https://s.api.ir/api/sw1/Enamad";

/** نتیجه‌ی استعلام دارنده اینماد */
export interface EnamadModel {
  /** domain */
  domain: string | null;
  /** title */
  title: string | null;
  /** province */
  province: string | null;
  /** city */
  city: string | null;
  /** star */
  star: number | null;
  /** addDate */
  addDate: string | null;
  /** expDate */
  expDate: string | null;
}

/**
 * استعلام وضعیت نماد اعتماد الکترونیکی یک وب‌سایت
 *
 * @param domain نام دامنه
 * @param timeout مقدار Timeout به ثانیه؛ پیش‌فرض از تنظیم سراسری
 * @returns نتیجه در data، مثل data.title
 */
export function enamad(
  domain: string,
  timeout?: number,
): Promise<ApiResult<EnamadModel>> {
  return request<EnamadModel>(URL, { domain }, timeout);
}
