/**
 * API.IR TypeScript SDK
 * استعلام مشخصات هویتی 2
 *
 * @see https://api.ir
 */

import { request, type ApiResult } from "../core.js";

const URL = "https://s.api.ir/api/sw1/PersonData";

/** نتیجه‌ی استعلام مشخصات هویتی 2 */
export interface PersonDataRes {
  /** کد ملی */
  nationalCode: string | null;
  /** نام */
  firstName: string | null;
  /** نام خانوادگی */
  lastName: string | null;
  /** نام پدر */
  fatherName: string | null;
  /** جنسیت آقا=1 خانم=2 */
  gender: number | null;
  /** زنده بودن */
  alive: boolean | null;
  /** تصویر به فرمت base64 در صورت وجود */
  imageBase64: string | null;
}

/**
 * استعلام مشخصات هویتی و زنده بودن به‌همراه عکس کارت ملی
 *
 * @param nationalCode کد ملی
 * @param birthDate تاریخ تولد شمسی با قالب 1370/1/1
 * @param timeout مقدار Timeout به ثانیه؛ پیش‌فرض از تنظیم سراسری
 * @returns نتیجه در data، مثل data.firstName
 */
export function personData(
  nationalCode: string,
  birthDate: string,
  timeout?: number,
): Promise<ApiResult<PersonDataRes>> {
  return request<PersonDataRes>(URL, { nationalCode, birthDate }, timeout);
}
