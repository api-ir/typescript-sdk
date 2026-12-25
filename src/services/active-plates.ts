/**
 * API.IR TypeScript SDK
 * استعلام پلاک های فعال
 *
 * @see https://api.ir
 */

import { request, type ApiResult } from "../core.js";

const URL = "https://s.api.ir/api/sw1/ActivePlates";

/** نتیجه‌ی استعلام پلاک های فعال */
export interface ActivePlatesRes {
  /** کد ملی دارنده پلاک */
  nationalCode: string | null;
  /** شماره پلاک خودرو */
  plateNumber: string | null;
  /** وضعیت فک پلاک */
  revoked: boolean | null;
  /** تاریخ و زمان فک پلاک */
  revokedDate: string | null;
  /** توضیحات فک پلاک */
  revokedDescription: string | null;
  /** شماره سریال پلاک */
  serialNumber: string | null;
}

/**
 * فهرست پلاک‌های فعال فرد با وضعیت فک و تاریخ
 *
 * @param nationalCode کد ملی
 * @param mobile شماره موبایل با قالب 09120001111
 * @param timeout مقدار Timeout به ثانیه؛ پیش‌فرض از تنظیم سراسری
 * @returns فهرست نتیجه در data
 */
export function activePlates(
  nationalCode: string,
  mobile: string,
  timeout?: number,
): Promise<ApiResult<ActivePlatesRes[]>> {
  return request<ActivePlatesRes[]>(URL, { nationalCode, mobile }, timeout);
}
