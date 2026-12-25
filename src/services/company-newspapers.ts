/**
 * API.IR TypeScript SDK
 * استعلام اگهی های روزنامه رسمی
 *
 * @see https://api.ir
 */

import { request, type ApiResult } from "../core.js";

const URL = "https://s.api.ir/api/sw1/CompanyNewspapers";

/** نتیجه‌ی استعلام اگهی های روزنامه رسمی */
export interface CompanyNewspapersRes {
  /** شناسه */
  newsID: number | null;
  /** عنوان */
  title: string | null;
  /** شناسه ملی */
  nationalID: string | null;
  /** متن روزنامه */
  description: string | null;
  /** مقدار افزایش/کاهش سرمایه */
  capital: number | null;
  /** تاریخ انتشار */
  publicationDate: string | null;
  /** شماره روزنامه */
  number: string | null;
  /** شهر روزنامه */
  city: string | null;
  /** صفحه روزنامه */
  page: number | null;
  /** تاریخ نامه */
  letterDate: string | null;
  /** شماره نامه */
  letterNumber: string | null;
}

/**
 * استعلام آگهی‌های منتشرشده‌ی شرکت در روزنامه‌های رسمی
 *
 * @param nationalID شناسه ملی شرکت
 * @param timeout مقدار Timeout به ثانیه؛ پیش‌فرض از تنظیم سراسری
 * @returns فهرست نتیجه در data
 */
export function companyNewspapers(
  nationalID: string,
  timeout?: number,
): Promise<ApiResult<CompanyNewspapersRes[]>> {
  return request<CompanyNewspapersRes[]>(URL, { nationalID }, timeout);
}
