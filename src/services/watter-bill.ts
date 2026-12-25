/**
 * API.IR TypeScript SDK
 * وب سرویس قبض آب
 *
 * @see https://api.ir
 */

import { request, type ApiResult } from "../core.js";

const URL = "https://s.api.ir/api/sw1/WatterBill";

/** نتیجه‌ی وب سرویس قبض آب */
export interface WatterBillRes {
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
 * بررسی وضعیت پرداخت و بدهی قبض آب
 *
 * @param billID شناسه قبض
 * @param timeout مقدار Timeout به ثانیه؛ پیش‌فرض از تنظیم سراسری
 * @returns نتیجه در data، مثل data.amount
 */
export function watterBill(
  billID: string,
  timeout?: number,
): Promise<ApiResult<WatterBillRes>> {
  return request<WatterBillRes>(URL, { billID }, timeout);
}
