/**
 * API.IR TypeScript SDK
 * تبدیل لوکیشن به آدرس
 *
 * @see https://api.ir
 */

import { request, type ApiResult } from "../core.js";

const URL = "https://s.api.ir/api/sw1/GeoToAddress";

/** نتیجه‌ی تبدیل لوکیشن به آدرس */
export interface GeoToAddressRes {
  /** استان */
  province: string | null;
  /** شهر */
  city: string | null;
  /** آدرس */
  address: string | null;
}

/**
 * تبدیل مختصات جغرافیایی به استان، شهر و آدرس
 *
 * @param latitude مختصات Latitude
 * @param longitude مختصات Longitude
 * @param timeout مقدار Timeout به ثانیه؛ پیش‌فرض از تنظیم سراسری
 * @returns نتیجه در data، مثل data.city
 */
export function geoToAddress(
  latitude: number,
  longitude: number,
  timeout?: number,
): Promise<ApiResult<GeoToAddressRes>> {
  return request<GeoToAddressRes>(URL, { latitude, longitude }, timeout);
}
