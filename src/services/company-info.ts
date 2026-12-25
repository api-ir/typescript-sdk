/**
 * API.IR TypeScript SDK
 * استعلام شخص حقوقی
 *
 * @see https://api.ir
 */

import { request, type ApiResult } from "../core.js";

const URL = "https://s.api.ir/api/sw1/CompanyInfo";

/** نتیجه‌ی استعلام شخص حقوقی */
export interface CompanyInfoRes {
  /** نوع شرکت */
  companyType: string | null;
  /** نام شرکت */
  name: string | null;
  /** شناسه ملی */
  nationalID: number | null;
  /** شماره ثبت */
  registerNumber: number | null;
  /** تاریخ ثبت */
  registerDate: string | null;
  /** وضعیت فعال بودن */
  active: boolean;
  /** آدرس ثبتی */
  address: string | null;
  /** کد پستی */
  postalCode: string | null;
  /** استان */
  province: string | null;
  /** شهر */
  city: string | null;
  /** تاریخ انحلال */
  endDate: string | null;
}

/**
 * استعلام اطلاعات ثبتی شخص حقوقی با شناسه ملی
 *
 * @param nationalID شناسه ملی شرکت
 * @param timeout مقدار Timeout به ثانیه؛ پیش‌فرض از تنظیم سراسری
 * @returns نتیجه در data، مثل data.name
 */
export function companyInfo(
  nationalID: string,
  timeout?: number,
): Promise<ApiResult<CompanyInfoRes>> {
  return request<CompanyInfoRes>(URL, { nationalID }, timeout);
}
