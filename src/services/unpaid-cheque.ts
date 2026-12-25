/**
 * API.IR TypeScript SDK
 * استعلام تعداد چک برگشتی
 *
 * @see https://api.ir
 */

import { request, type ApiResult } from "../core.js";

const URL = "https://s.api.ir/api/sw1/UnpaidCheque";

/** نتیجه‌ی استعلام تعداد چک برگشتی */
export interface UnpaidChequeRes {
  /** تعداد چک برگشتی */
  count: number | null;
  /** جمع مبلغ چک های برگشتی */
  sumAmount: number | null;
  /** جمع مبلغ برگشتی چک ها */
  sumBouncedAmount: number | null;
}

/**
 * استعلام تعداد و مبلغ چک‌های برگشتی (سطح ۲)
 *
 * @param nationalCode کد ملی
 * @param timeout مقدار Timeout به ثانیه؛ پیش‌فرض از تنظیم سراسری
 * @returns نتیجه در data، مثل data.count
 */
export function unpaidCheque(
  nationalCode: string,
  timeout?: number,
): Promise<ApiResult<UnpaidChequeRes>> {
  return request<UnpaidChequeRes>(URL, { nationalCode }, timeout);
}
