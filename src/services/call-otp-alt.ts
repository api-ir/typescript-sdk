/**
 * API.IR TypeScript SDK
 * وب سرویس OTP تلفنی alt
 *
 * @see https://api.ir
 */

import { request, type ApiResult } from "../core.js";

const URL = "https://s.api.ir/api/sw1/CallOTPalt";

/**
 * اعلام کد یک‌بارمصرف با تماس تلفنی روی شبکه‌ی مجزا، پشتیبان CallOTP
 *
 * @param code کد یک‌بارمصرف
 * @param number شماره موبایل یا تلفن ثابت
 * @param timeout مقدار Timeout به ثانیه؛ پیش‌فرض از تنظیم سراسری
 * @returns مقدار data برابر true یعنی تماس ثبت شد
 */
export function callOtpAlt(
  code: string,
  number: string,
  timeout?: number,
): Promise<ApiResult<boolean>> {
  return request<boolean>(URL, { code, number }, timeout);
}
