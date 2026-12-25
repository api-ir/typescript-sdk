/**
 * API.IR TypeScript SDK
 * Echo
 *
 * @see https://api.ir
 */

import { request, type ApiResult } from "../core.js";

const URL = "https://s.api.ir/api/Sandbox/Echo";

/** نتیجه‌ی Echo */
export interface EchoRes {
  /** دیتا نمونه رشته ای : پیام خوش‌آمدگویی */
  greeting: string | null;
  /** دیتا نمونه رشته ای : شغل */
  job: string | null;
  /** دیتا نمونه لیست : خصوصیات */
  quirks: string[];
  /** دیتا نمونه بولین : وضعیت توکن/کلید */
  tokenStatus: boolean;
}

/**
 * تست و پیاده‌سازی رایگان با ساختاری یکسان با سایر وب‌سرویس‌ها
 *
 * @param name نام شما
 * @param timeout مقدار Timeout به ثانیه؛ پیش‌فرض از تنظیم سراسری
 * @returns نتیجه در data، مثل data.greeting
 */
export function echo(
  name: string,
  timeout?: number,
): Promise<ApiResult<EchoRes>> {
  return request<EchoRes>(URL, { name }, timeout);
}
