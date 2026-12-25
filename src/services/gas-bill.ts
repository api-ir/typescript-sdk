/**
 * API.IR TypeScript SDK
 * وب سرویس قبض گاز
 *
 * @see https://api.ir
 */

import { request, type ApiResult } from "../core.js";

const URL = "https://s.api.ir/api/sw1/GasBill";

/** نتیجه‌ی وب سرویس قبض گاز */
export interface GasBillRes {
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
 * بررسی وضعیت پرداخت و بدهی قبض گاز
 *
 * @param billID شناسه قبض
 * @param timeout مقدار Timeout به ثانیه؛ پیش‌فرض از تنظیم سراسری
 * @returns نتیجه در data، مثل data.amount
 */
export function gasBill(
  billID: string,
  timeout?: number,
): Promise<ApiResult<GasBillRes>> {
  return request<GasBillRes>(URL, { billID }, timeout);
}
