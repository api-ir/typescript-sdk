/**
 * API.IR TypeScript SDK
 * استعلام تسهیلات فعال بانکی
 *
 * @see https://api.ir
 */

import { request, type ApiResult } from "../core.js";

const URL = "https://s.api.ir/api/sw1/ActiveLoans";

/** نتیجه‌ی استعلام تسهیلات فعال بانکی */
export interface ActiveLoansRes {
  /** تعداد تسهیلات فعال کاربر */
  count: number;
  /** info */
  info: ActiveLoansDetails | null;
}

/** بخشی از نتیجه: ActiveLoansDetails */
export interface ActiveLoansDetails {
  /** کد ملی کاربر */
  nationalCode: string | null;
  /** نام و نام خانوادگی کاربر */
  name: string | null;
  /** مجموع مبلغ تسهیلات */
  totalAmount: number;
  /** مجموع تسهیلات مانده */
  debtTotalAmount: number;
  /** مانده سررسید گذشته */
  pastExpiredTotalAmount: number;
  /** مانده معوق */
  deferredTotalAmount: number;
  /** مانده مشکوک‌الوصول */
  suspiciousTotalAmount: number;
  /** مبلغ تسهیلات یا تعهدات برگشتی */
  dishonored: number;
}

/**
 * استعلام تسهیلات و وام‌های فعال، مانده بدهی و معوقات
 *
 * @param nationalCode کد ملی یا شناسه ملی
 * @param timeout مقدار Timeout به ثانیه؛ پیش‌فرض از تنظیم سراسری
 * @returns نتیجه در data، مثل data.count
 */
export function activeLoans(
  nationalCode: string,
  timeout?: number,
): Promise<ApiResult<ActiveLoansRes>> {
  return request<ActiveLoansRes>(URL, { nationalCode }, timeout);
}
