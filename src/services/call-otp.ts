/**
 * API.IR TypeScript SDK
 * وب سرویس OTP تلفنی
 *
 * @see https://api.ir
 */

import { request, type ApiResult } from "../core.js";

const URL = "https://s.api.ir/api/sw1/CallOTP";

/**
 * اعلام کد یک‌بارمصرف از طریق تماس تلفنی، پشتیبان پیامک
 *
 * @param code کد یک‌بارمصرف
 * @param number شماره موبایل یا تلفن ثابت
 * @param timeout مقدار Timeout به ثانیه؛ پیش‌فرض از تنظیم سراسری
 * @returns مقدار data برابر true یعنی تماس ثبت شد
 */
export function callOtp(
  code: string,
  number: string,
  timeout?: number,
): Promise<ApiResult<boolean>> {
  return request<boolean>(URL, { code, number }, timeout);
}
