/**
 * API.IR TypeScript SDK
 * وب سرویس معاینه فنی خودرو
 *
 * @see https://api.ir
 */

import { request, type ApiResult } from "../core.js";

const URL = "https://s.api.ir/api/sw1/TechnicalInspection";

/** نتیجه‌ی وب سرویس معاینه فنی خودرو */
export interface TechnicalInspectionRes {
  /** وسیله نقلیه */
  vehicle: string | null;
  /** سال ساخت خودرو */
  model: string | null;
  /** شرح وضعیت معاینه فنی */
  statusDescription: string | null;
  /** نوع آزمون معاینه فنی */
  testType: string | null;
  /** تاریخ انقضای معاینه فنی */
  expirationDate: string | null;
}

/**
 * استعلام معاینه فنی خودرو یا موتورسیکلت و تاریخ انقضای آن
 *
 * @param plateNumber پلاک خودرو یا موتورسیکلت
 * @param timeout مقدار Timeout به ثانیه؛ پیش‌فرض از تنظیم سراسری
 * @returns نتیجه در data، مثل data.statusDescription
 */
export function technicalInspection(
  plateNumber: string,
  timeout?: number,
): Promise<ApiResult<TechnicalInspectionRes>> {
  return request<TechnicalInspectionRes>(URL, { plateNumber }, timeout);
}
