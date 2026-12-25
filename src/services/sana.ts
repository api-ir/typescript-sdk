/**
 * API.IR TypeScript SDK
 * استعلام سامانه ثنا
 *
 * @see https://api.ir
 */

import { request, type ApiResult } from "../core.js";

const URL = "https://s.api.ir/api/sw1/Sana";

/**
 * استعلام داشتن یا نداشتن شماره ثنا برای شخص حقیقی یا حقوقی
 *
 * @param nationalCode کد ملی یا شناسه ملی
 * @param isCompany شخص حقوقی true و شخص حقیقی false
 * @param timeout مقدار Timeout به ثانیه؛ پیش‌فرض از تنظیم سراسری
 * @returns مقدار data برابر true یعنی ثبت‌نام ثنا دارد
 */
export function sana(
  nationalCode: string,
  isCompany: boolean,
  timeout?: number,
): Promise<ApiResult<boolean>> {
  return request<boolean>(URL, { nationalCode, isCompany }, timeout);
}
