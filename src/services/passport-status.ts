/**
 * API.IR TypeScript SDK
 * استعلام وضعیت پاسپورت
 *
 * @see https://api.ir
 */

import { request, type ApiResult } from "../core.js";

const URL = "https://s.api.ir/api/sw1/PassportStatus";

/** نتیجه‌ی استعلام وضعیت پاسپورت */
export interface PassportStatusRes {
  /** آیا درخواست گذرنامه ثبت شده است؟ */
  hasRequest: boolean;
  /** وضعیت درخواست گذرنامه */
  requestStatus: string | null;
  /** تاریخ ثبت درخواست */
  requestDate: string | null;
  /** کد رهگیری پستی */
  postalTrackingCode: string | null;
  /** آیا گذرنامه صادر شده است؟ */
  hasPassport: boolean;
  /** شماره گذرنامه */
  passportNumber: string | null;
  /** تاریخ صدور گذرنامه */
  issueDate: string | null;
  /** تاریخ انقضای گذرنامه */
  expirationDate: string | null;
  /** وضعیت فعلی گذرنامه */
  passportStatus: string | null;
  /** آیا فرد در سیستم یافت شد؟ */
  personFound: boolean;
}

/**
 * استعلام اعتبار و وضعیت گذرنامه‌ی فرد
 *
 * @param nationalCode کد ملی
 * @param mobile شماره موبایل با قالب 09120001111
 * @param timeout مقدار Timeout به ثانیه؛ پیش‌فرض از تنظیم سراسری
 * @returns نتیجه در data، مثل data.passportStatus
 */
export function passportStatus(
  nationalCode: string,
  mobile: string,
  timeout?: number,
): Promise<ApiResult<PassportStatusRes>> {
  return request<PassportStatusRes>(URL, { nationalCode, mobile }, timeout);
}
