/**
 * API.IR TypeScript SDK
 * سرویس استعلام کدپستی نسخه Pro
 *
 * @see https://api.ir
 */

import { request, type ApiResult } from "../core.js";

const URL = "https://s.api.ir/api/sw1/PostalCodePro";

/** نتیجه‌ی سرویس استعلام کدپستی نسخه Pro */
export interface PostalCodeProRes {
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
  /** لینک نمایش لوکیشن */
  mapUrl: string | null;
  /** عرض جغرافیایی */
  lat: number;
  /** طول جغرافیایی */
  long: number;
}

/**
 * استعلام آدرس دقیق کد پستی به‌همراه موقعیت جغرافیایی
 *
 * @param postalCode کد پستی ۱۰ رقمی
 * @param timeout مقدار Timeout به ثانیه؛ پیش‌فرض از تنظیم سراسری
 * @returns نتیجه در data، مثل data.address
 */
export function postalCodePro(
  postalCode: string,
  timeout?: number,
): Promise<ApiResult<PostalCodeProRes>> {
  return request<PostalCodeProRes>(URL, { postalCode }, timeout);
}
