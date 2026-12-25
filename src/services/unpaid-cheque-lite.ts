/**
 * API.IR TypeScript SDK
 * استعلام تعداد چک برگشتی Lite
 *
 * @see https://api.ir
 */

import { request, type ApiResult } from "../core.js";

const URL = "https://s.api.ir/api/sw1/UnpaidChequeLite";

/** نتیجه‌ی استعلام تعداد چک برگشتی Lite */
export interface UnpaidChequeLiteRes {
  /** تعداد چک برگشتی */
  count: number | null;
}

/**
 * استعلام فقط تعداد چک‌های برگشتی فرد
 *
 * @param nationalCode کد ملی
 * @param timeout مقدار Timeout به ثانیه؛ پیش‌فرض از تنظیم سراسری
 * @returns نتیجه در data، مثل data.count
 */
export function unpaidChequeLite(
  nationalCode: string,
  timeout?: number,
): Promise<ApiResult<UnpaidChequeLiteRes>> {
  return request<UnpaidChequeLiteRes>(URL, { nationalCode }, timeout);
}
