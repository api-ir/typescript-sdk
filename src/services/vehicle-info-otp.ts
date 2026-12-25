/**
 * API.IR TypeScript SDK
 * سرویس رمز OTP دریافت مشخصات و مدل خودرو
 *
 * @see https://api.ir
 */

import { request, type ApiResult } from "../core.js";

const URL = "https://s.api.ir/api/sw1/VehicleInfoOtp";

/** نتیجه‌ی سرویس رمز OTP دریافت مشخصات و مدل خودرو */
export type VehicleInfoOtpRes = Record<string, unknown>;

/**
 * ارسال کد یک‌بارمصرف به مالک خودرو، پیش‌نیاز VehicleInfo
 *
 * @param nationalCode کد ملی مالک خودرو
 * @param cardNumber شماره بارکد پشت کارت خودرو
 * @param documentNumber شماره سند خودرو
 * @param timeout مقدار Timeout به ثانیه؛ پیش‌فرض از تنظیم سراسری
 * @returns نتیجه فقط با success مشخص می‌شود
 */
export function vehicleInfoOtp(
  nationalCode: string,
  cardNumber: string,
  documentNumber: string,
  timeout?: number,
): Promise<ApiResult<VehicleInfoOtpRes>> {
  return request<VehicleInfoOtpRes>(URL, { nationalCode, cardNumber, documentNumber }, timeout);
}
