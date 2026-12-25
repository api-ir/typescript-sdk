/**
 * API.IR TypeScript SDK
 * وب سرویس تشخیص موقعیت IP
 *
 * @see https://api.ir
 */

import { request, type ApiResult } from "../core.js";

const URL = "https://s.api.ir/api/sw1/IPLocation";

/** نتیجه‌ی وب سرویس تشخیص موقعیت IP */
export interface IPLocationRes {
  /** آی پی استعلام شده */
  query: string | null;
  /** وضعیت */
  status: string | null;
  /** کشور */
  country: string | null;
  /** کد کشور */
  countryCode: string | null;
  /** کد منطقه */
  region: string | null;
  /** نام منطقه */
  regionName: string | null;
  /** شهر */
  city: string | null;
  /** کد پستی */
  zip: string | null;
  /** طول جغرافیایی */
  lat: number;
  /** عرض جغرافیایی */
  lon: number;
  /** منطقه */
  timezone: string | null;
  /** آی اس پی */
  isp: string | null;
  /** سازمان */
  org: string | null;
  /** شناسه بین‌المللی سیستم شبکه */
  as: string | null;
}

/**
 * دریافت موقعیت جغرافیایی یک IP
 *
 * @param ip نشانی IP نسخه‌ی ۴
 * @param timeout مقدار Timeout به ثانیه؛ پیش‌فرض از تنظیم سراسری
 * @returns نتیجه در data، مثل data.country
 */
export function ipLocation(
  ip: string,
  timeout?: number,
): Promise<ApiResult<IPLocationRes>> {
  return request<IPLocationRes>(URL, { ip }, timeout);
}
