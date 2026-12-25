/**
 * API.IR TypeScript SDK
 * وب سرویس OTP پیامکی
 *
 * @see https://api.ir
 */

import { request, type ApiResult } from "../core.js";

const URL = "https://s.api.ir/api/sw1/SmsOTP";

/**
 * ارسال کد یا رمز یک‌بارمصرف پیامکی به تمامی شماره‌ها
 *
 * @param code کد یا رمز
 * @param mobile شماره موبایل با قالب 09120001111
 * @param template قالب پیامک؛ مقدارها در نکته آمده است
 * @param timeout مقدار Timeout به ثانیه؛ پیش‌فرض از تنظیم سراسری
 * @returns مقدار data برابر true یعنی ارسال شد
 */
export function smsOtp(
  code: string,
  mobile: string,
  template?: number,
  timeout?: number,
): Promise<ApiResult<boolean>> {
  return request<boolean>(URL, { code, mobile, template }, timeout);
}
