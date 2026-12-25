/**
 * API.IR TypeScript SDK
 * استعلام پلاک های فعال پرو
 *
 * @see https://api.ir
 */

import { request, type ApiResult } from "../core.js";

const URL = "https://s.api.ir/api/sw1/ActivePlatesPro";

/** نتیجه‌ی استعلام پلاک های فعال پرو */
export interface ActivePlatesProItem {
  /** شناسه پلاک */
  plateID: string | null;
  /** plateStatus */
  plateStatus: ActivePlatesPlateStatus | null;
  /** تاریخ فک پلاک */
  detachDate: string | null;
  /** کد عددی شماره پلاک */
  plateCode: string | null;
  /** شماره پلاک با فرمت نصب‌شده روی خودرو */
  plateNumber: string | null;
  /** کد محل شماره‌گذاری */
  numberingPlaceCode: string | null;
  /** شرح محل شماره‌گذاری */
  numberingPlaceDescription: string | null;
}

/** بخشی از نتیجه: ActivePlatesPlateStatus */
export interface ActivePlatesPlateStatus {
  /** شناسه وضعیت پلاک */
  id: number | null;
  /** شرح وضعیت پلاک */
  description: string | null;
}

/**
 * فهرست پلاک‌های فعال فرد فقط با کد ملی، همراه با محل شماره‌گذاری
 *
 * @param nationalCode کد ملی
 * @param timeout مقدار Timeout به ثانیه؛ پیش‌فرض از تنظیم سراسری
 * @returns فهرست نتیجه در data
 */
export function activePlatesPro(
  nationalCode: string,
  timeout?: number,
): Promise<ApiResult<ActivePlatesProItem[]>> {
  return request<ActivePlatesProItem[]>(URL, { nationalCode }, timeout);
}
