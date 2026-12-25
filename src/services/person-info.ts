/**
 * API.IR TypeScript SDK
 * استعلام مشخصات هویتی
 *
 * @see https://api.ir
 */

import { request, type ApiResult } from "../core.js";

const URL = "https://s.api.ir/api/sw1/PersonInfo";

/** نتیجه‌ی استعلام مشخصات هویتی */
export interface PersonInfoRes {
  /** کد ملی استعلام شده */
  nationalCode: string | null;
  /** نام */
  firstName: string | null;
  /** نام خانوادگی */
  lastName: string | null;
  /** نام پدر */
  fatherName: string | null;
  /** جنسیت (زن/مرد) */
  gender: number | null;
  /** وضعیت حیات (زنده/مرده) */
  alive: boolean | null;
}

/**
 * استعلام مشخصات هویتی و زنده بودن فرد با کد ملی و تاریخ تولد
 *
 * @param nationalCode کد ملی
 * @param birthDate تاریخ تولد شمسی با قالب 1370/1/1
 * @param timeout مقدار Timeout به ثانیه؛ پیش‌فرض از تنظیم سراسری
 * @returns نتیجه در data، مثل data.firstName
 */
export function personInfo(
  nationalCode: string,
  birthDate: string,
  timeout?: number,
): Promise<ApiResult<PersonInfoRes>> {
  return request<PersonInfoRes>(URL, { nationalCode, birthDate }, timeout);
}
