/**
 * API.IR TypeScript SDK
 * استعلام معافیت تحصیلی
 *
 * @see https://api.ir
 */

import { request, type ApiResult } from "../core.js";

const URL = "https://s.api.ir/api/sw1/EducationalExemption";

/** نتیجه‌ی استعلام معافیت تحصیلی */
export interface EducationalExemptionRes {
  /** شناسه وضعیت درخواست */
  requestStatusCode: string | null;
  /** شرح وضعیت درخواست */
  requestStatusDescription: string | null;
  /** تاریخ شروع تحصیل */
  educationStartDate: string | null;
  /** تاریخ پایان معافیت */
  exemptionEndDate: string | null;
  /** تاریخ فارغ‌التحصیلی */
  graduationEndDate: string | null;
}

/**
 * استعلام وضعیت معافیت تحصیلی و تاریخ شروع و پایان آن
 *
 * @param nationalCode کد ملی
 * @param timeout مقدار Timeout به ثانیه؛ پیش‌فرض از تنظیم سراسری
 * @returns نتیجه در data، مثل data.requestStatusDescription
 */
export function educationalExemption(
  nationalCode: string,
  timeout?: number,
): Promise<ApiResult<EducationalExemptionRes>> {
  return request<EducationalExemptionRes>(URL, { nationalCode }, timeout);
}
