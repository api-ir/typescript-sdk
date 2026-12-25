/**
 * API.IR TypeScript SDK
 * استعلام اعتبار مجوز شغلی
 *
 * @see https://api.ir
 */

import { request, type ApiResult } from "../core.js";

const URL = "https://s.api.ir/api/sw1/License";

/** نتیجه‌ی استعلام اعتبار مجوز شغلی */
export interface LicenseRes {
  /** عنوان مجوز */
  title: string | null;
  /** کد پیگیری مجوز */
  trackingCode: string | null;
  /** صادر کننده مجوز */
  isuuer: string | null;
  /** نام کامل */
  fullName: string | null;
  /** نام پدر */
  fatherName: string | null;
  /** کد ملی */
  nationalCode: string | null;
  /** تلفن */
  phone: string | null;
  /** تاریخ صدور */
  issueDate: string | null;
  /** تاریخ انقضاء */
  expireDate: string | null;
  /** استان */
  province: string | null;
  /** شهر */
  city: string | null;
  /** آدرس */
  address: string | null;
  /** کد پستی */
  postalCode: string | null;
}

/**
 * استعلام اعتبار مجوز شغلی (پروانه کسب) با کد پیگیری
 *
 * @param trackingCode کد پیگیری مجوز
 * @param timeout مقدار Timeout به ثانیه؛ پیش‌فرض از تنظیم سراسری
 * @returns نتیجه در data، مثل data.title
 */
export function license(
  trackingCode: string,
  timeout?: number,
): Promise<ApiResult<LicenseRes>> {
  return request<LicenseRes>(URL, { trackingCode }, timeout);
}
