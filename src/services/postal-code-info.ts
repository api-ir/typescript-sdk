/**
 * API.IR TypeScript SDK
 * سرویس استعلام کدپستی
 *
 * @see https://api.ir
 */

import { request, type ApiResult } from "../core.js";

const URL = "https://s.api.ir/api/sw1/PostalCodeInfo";

/** نتیجه‌ی سرویس استعلام کدپستی */
export interface PostalCodeInfoRes {
  /** استان */
  province: string | null;
  /** شهر */
  city: string | null;
  /** شهرستان / بخش */
  town: string | null;
  /** منطقه / ناحیه */
  district: string | null;
  /** خیابان اصلی */
  street: string | null;
  /** خیابان فرعی / کوچه */
  street2: string | null;
  /** پلاک */
  number: string | null;
  /** طبقه */
  floor: string | null;
  /** جهت طبقه (مثلاً شرقی یا غربی) */
  sideFloor: string | null;
  /** نام ساختمان */
  buildingName: string | null;
  /** توضیحات تکمیلی */
  description: string | null;
  /** آدرس */
  address: string | null;
}

/**
 * استعلام آدرس دقیق یک کد پستی از پست
 *
 * @param postalCode کد پستی ۱۰ رقمی
 * @param timeout مقدار Timeout به ثانیه؛ پیش‌فرض از تنظیم سراسری
 * @returns نتیجه در data، مثل data.address
 */
export function postalCodeInfo(
  postalCode: string,
  timeout?: number,
): Promise<ApiResult<PostalCodeInfoRes>> {
  return request<PostalCodeInfoRes>(URL, { postalCode }, timeout);
}
