/**
 * API.IR TypeScript SDK
 * استعلام پرونده ها مالیاتی
 *
 * @see https://api.ir
 */

import { request, type ApiResult } from "../core.js";

const URL = "https://s.api.ir/api/sw1/TaxRecords";

/** نتیجه‌ی استعلام پرونده ها مالیاتی */
export interface TaxRecordsRes {
  /** لیست پرونده ها */
  records: TaxRecordsData[];
}

/** بخشی از نتیجه: TaxRecordsData */
export interface TaxRecordsData {
  /** نام پرونده */
  name: string | null;
  /** کد اقتصادی */
  economicCode: string | null;
  /** وضعیت ثبت نام */
  registrationStatus: string | null;
  /** گام ثبت نام */
  registrationStep: string | null;
}

/**
 * استعلام پرونده‌های مالیاتی و وضعیت ثبت‌نام اشخاص حقیقی و حقوقی
 *
 * @param inquiryCode شماره ملی، شناسه ملی، شماره فراگیر، شماره رهگیری یا شماره اقتصادی
 * @param timeout مقدار Timeout به ثانیه؛ پیش‌فرض از تنظیم سراسری
 * @returns نتیجه در data، مثل data.records
 */
export function taxRecords(
  inquiryCode: string,
  timeout?: number,
): Promise<ApiResult<TaxRecordsRes>> {
  return request<TaxRecordsRes>(URL, { inquiryCode }, timeout);
}
