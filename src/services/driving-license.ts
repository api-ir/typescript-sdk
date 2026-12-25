/**
 * API.IR TypeScript SDK
 * استعلام گواهینامه رانندگی جدید
 *
 * @see https://api.ir
 */

import { request, type ApiResult } from "../core.js";

const URL = "https://s.api.ir/api/sw1/DrivingLicense";

/** نتیجه‌ی استعلام گواهینامه رانندگی جدید */
export interface DrivingLicenseRes {
  /** گواهینامه ها */
  licenses: DrivingLicenseData[];
}

/** بخشی از نتیجه: DrivingLicenseData */
export interface DrivingLicenseData {
  /** کد ملی دارنده گواهینامه */
  nationalCode: string | null;
  /** نام */
  firstName: string | null;
  /** نام خانوادگی */
  lastName: string | null;
  /** شماره گواهینامه */
  licenseNumber: string | null;
  /** وضعیت گواهینامه */
  licenseStatus: string | null;
  /** نوع گواهینامه */
  licenseType: string | null;
  /** تاریخ درخواست */
  requestDate: string | null;
  /** تاریخ تایید */
  confirmDate: string | null;
  /** تاریخ صدور گواهینامه */
  issueDate: string | null;
  /** تاریخ چاپ */
  printDate: string | null;
  /** مدت اعتبار به سال */
  validityYears: string | null;
  /** بارکد پستی گواهینامه */
  postalBarcode: string | null;
}

/**
 * استعلام اعتبار گواهینامه رانندگی (نسخه جدید)
 *
 * @param nationalCode کد ملی یا شناسه ملی
 * @param mobile شماره موبایل با قالب 09120001111
 * @param timeout مقدار Timeout به ثانیه؛ پیش‌فرض از تنظیم سراسری
 * @returns نتیجه در data، مثل data.licenses
 */
export function drivingLicense(
  nationalCode: string,
  mobile: string,
  timeout?: number,
): Promise<ApiResult<DrivingLicenseRes>> {
  return request<DrivingLicenseRes>(URL, { nationalCode, mobile }, timeout);
}
