/**
 * API.IR TypeScript SDK
 * استعلام وضعیت اتباع
 *
 * @see https://api.ir
 */

import { request, type ApiResult } from "../core.js";

const URL = "https://s.api.ir/api/sw1/NationalityStatus";

/** نتیجه‌ی استعلام وضعیت اتباع */
export interface NationalityStatusRes {
  /** شناسه */
  id: number;
  /** کد یکتا */
  uniqeCode: number;
  /** کد فیدا */
  fidaCode: number;
  /** تاریخ تولد میلادی */
  birthDate: string;
  /** تاریخ تولد شمسی */
  birthDatePersian: string;
  /** نام */
  firstName: string;
  /** نام خانوادگی */
  lastName: string;
  /** نام پدر */
  fatherName: string;
  /** نام پدر بزرگ */
  grandFatherName: string;
  /** جنسیت */
  gender: number;
  /** شناسه استان */
  provinceID: number;
  /** نام استان */
  province: string;
  /** شناسه ملیت */
  nationalityID: number;
  /** نام ملیت */
  nationalityName: string;
  /** وضعیت */
  status: number;
  /** شناسه خانواده */
  familyID: number;
  /** خروج؟ */
  exit: boolean;
  /** کد شناسایی */
  identityCode: number;
  /** relative */
  relative: number;
  /** تحصیلات */
  education: number;
  /** فعال */
  isActive: boolean;
  /** حذف شده؟ */
  deleteAt: string;
}

/**
 * استعلام اعتبار کارت اتباع از مراجع انتظامی
 *
 * @param code کد تبعه، متناسب با codeType
 * @param codeType نوع کد؛ مقدارها در نکته آمده است
 * @param timeout مقدار Timeout به ثانیه؛ پیش‌فرض از تنظیم سراسری
 * @returns نتیجه در data، مثل data.firstName
 */
export function nationalityStatus(
  code: string,
  codeType: number,
  timeout?: number,
): Promise<ApiResult<NationalityStatusRes>> {
  return request<NationalityStatusRes>(URL, { code, codeType }, timeout);
}
