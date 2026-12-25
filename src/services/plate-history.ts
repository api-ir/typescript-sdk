/**
 * API.IR TypeScript SDK
 * استعلام تاریخچه پلاک
 *
 * @see https://api.ir
 */

import { request, type ApiResult } from "../core.js";

const URL = "https://s.api.ir/api/sw1/PlateHistory";

/** نتیجه‌ی استعلام تاریخچه پلاک */
export interface PlateHistoryRes {
  /** تاریخچه پلاک */
  plateHistory: PlateHistoryModel[];
  /** شرح / وضعیت پلاک */
  description: string | null;
  /** شماره سریال پلاک */
  serialNumber: string | null;
}

/** بخشی از نتیجه: PlateHistoryModel */
export interface PlateHistoryModel {
  /** سیستم خودرو */
  vehicleSystem: string | null;
  /** نوع وسیله نقلیه */
  vehicleType: string | null;
  /** تاریخ نصب پلاک */
  installDate: string | null;
  /** تاریخ فک پلاک */
  detachDate: string | null;
  /** سال وسیله نقلیه */
  vehicleModel: string | null;
}

/**
 * تاریخچه‌ی پلاک، مدل خودرو و تاریخ نصب و فک
 *
 * @param nationalCode کد ملی
 * @param plateNumber پلاک خودرو
 * @param timeout مقدار Timeout به ثانیه؛ پیش‌فرض از تنظیم سراسری
 * @returns نتیجه در data، مثل data.plateHistory
 */
export function plateHistory(
  nationalCode: string,
  plateNumber: string,
  timeout?: number,
): Promise<ApiResult<PlateHistoryRes>> {
  return request<PlateHistoryRes>(URL, { nationalCode, plateNumber }, timeout);
}
