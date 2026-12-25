/**
 * API.IR TypeScript SDK
 * وب سرویس قبض موبایل
 *
 * @see https://api.ir
 */

import { request, type ApiResult } from "../core.js";

const URL = "https://s.api.ir/api/sw1/MobileBill";

/** نتیجه‌ی وب سرویس قبض موبایل */
export interface MobileBillRes {
  /** مبلغ */
  amount: number;
  /** شناسه قبض */
  billID: string;
  /** شناسه پرداخت */
  payID: string;
  /** تاریخ */
  date: string;
}

/**
 * بررسی وضعیت پرداخت و بدهی قبض موبایل
 *
 * @param mobile شماره موبایل
 * @param timeout مقدار Timeout به ثانیه؛ پیش‌فرض از تنظیم سراسری
 * @returns نتیجه در data، مثل data.amount
 */
export function mobileBill(
  mobile: string,
  timeout?: number,
): Promise<ApiResult<MobileBillRes>> {
  return request<MobileBillRes>(URL, { mobile }, timeout);
}
