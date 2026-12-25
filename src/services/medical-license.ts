/**
 * API.IR TypeScript SDK
 * استعلام اعتبار پروانه پزشکی
 *
 * @see https://api.ir
 */

import { request, type ApiResult } from "../core.js";

const URL = "https://s.api.ir/api/sw1/MedicalLicense";

/** نتیجه‌ی استعلام اعتبار پروانه پزشکی */
export interface MedicalLicenseRes {
  /** نام */
  firstName: string | null;
  /** نام خانوادگی */
  lastName: string | null;
  /** کد نظام پزشکی */
  medicalCode: string | null;
  /** مدرک تحصیلی */
  degree: string | null;
  /** شهر */
  city: string | null;
  /** نوع عضویت */
  membershipType: string | null;
  /** لیست مجوزها */
  licenses: LicenseInfo[];
}

/** بخشی از نتیجه: LicenseInfo */
export interface LicenseInfo {
  /** نوع مجوز */
  licenseType: string | null;
  /** شهر مجوز */
  licenseCity: string | null;
  /** مدرک مرتبط */
  relatedDegree: string | null;
  /** تاریخ انقضا */
  expireDate: string | null;
  /** تصویر کد QR به صورت Base64 */
  qrCodeBase64: string | null;
  /** وضعیت فعال بودن */
  isActive: boolean | null;
}

/**
 * استعلام اعتبار پروانه پزشکی
 *
 * @param medicalCode کد پیگیری مجوز
 * @param timeout مقدار Timeout به ثانیه؛ پیش‌فرض از تنظیم سراسری
 * @returns نتیجه در data، مثل data.firstName
 */
export function medicalLicense(
  medicalCode: string,
  timeout?: number,
): Promise<ApiResult<MedicalLicenseRes>> {
  return request<MedicalLicenseRes>(URL, { medicalCode }, timeout);
}
