/**
 * API.IR TypeScript SDK
 * وب سرویس قبض تلفن ثابت
 *
 * @see https://api.ir
 */

import { request, type ApiResult } from "../core.js";

const URL = "https://s.api.ir/api/sw1/TelBill";

/** نتیجه‌ی وب سرویس قبض تلفن ثابت */
export interface TelBillRes {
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
 * بررسی وضعیت پرداخت و بدهی قبض تلفن ثابت
 *
 * @param tel شماره تلفن ثابت همراه با کد شهر
 * @param timeout مقدار Timeout به ثانیه؛ پیش‌فرض از تنظیم سراسری
 * @returns نتیجه در data، مثل data.amount
 */
export function telBill(
  tel: string,
  timeout?: number,
): Promise<ApiResult<TelBillRes>> {
  return request<TelBillRes>(URL, { tel }, timeout);
}
