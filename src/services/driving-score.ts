/**
 * API.IR TypeScript SDK
 * استعلام نمره منفی گواهینامه
 *
 * @see https://api.ir
 */

import { request, type ApiResult } from "../core.js";

const URL = "https://s.api.ir/api/sw1/DrivingScore";

/** نتیجه‌ی استعلام نمره منفی گواهینامه */
export interface DrivingScoreRes {
  /** شماره گواهینامه */
  licenseNumber: string | null;
  /** امتیاز منفی گواهینامه */
  negativeScore: number | null;
  /** اجازه رانندگی */
  drivePermission: boolean | null;
}

/**
 * استعلام نمره منفی گواهینامه و اجازه‌ی رانندگی
 *
 * @param nationalCode کد ملی
 * @param mobile شماره موبایل با قالب 09120001111
 * @param licenseNumber شماره گواهینامه
 * @param timeout مقدار Timeout به ثانیه؛ پیش‌فرض از تنظیم سراسری
 * @returns نتیجه در data، مثل data.licenseNumber
 */
export function drivingScore(
  nationalCode: string,
  mobile: string,
  licenseNumber: string,
  timeout?: number,
): Promise<ApiResult<DrivingScoreRes>> {
  return request<DrivingScoreRes>(URL, { nationalCode, mobile, licenseNumber }, timeout);
}
