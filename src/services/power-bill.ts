/**
 * API.IR TypeScript SDK
 * وب سرویس قبض برق
 *
 * @see https://api.ir
 */

import { request, type ApiResult } from "../core.js";

const URL = "https://s.api.ir/api/sw1/PowerBill";

/** نتیجه‌ی وب سرویس قبض برق */
export interface PowerBillRes {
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
 * بررسی وضعیت پرداخت و بدهی قبض برق
 *
 * @param billID شناسه قبض
 * @param timeout مقدار Timeout به ثانیه؛ پیش‌فرض از تنظیم سراسری
 * @returns نتیجه در data، مثل data.amount
 */
export function powerBill(
  billID: string,
  timeout?: number,
): Promise<ApiResult<PowerBillRes>> {
  return request<PowerBillRes>(URL, { billID }, timeout);
}
