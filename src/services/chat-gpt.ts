/**
 * API.IR TypeScript SDK
 * وب سرویس Chat GPT
 *
 * @see https://api.ir
 */

import { request, type ApiResult } from "../core.js";

const URL = "https://s.api.ir/api/sw1/ChatGPT";

/**
 * دسترسی به GPT نسخه ۴ برای پردازش متن
 *
 * @param command نام دستور
 * @param data متن ورودی
 * @param temperature مقدار temperature مدل، عدد اعشاری
 * @param timeout مقدار Timeout به ثانیه؛ پیش‌فرض از تنظیم سراسری
 * @returns نتیجه در data
 */
export function chatGpt(
  command: string,
  data: string,
  temperature?: number,
  timeout?: number,
): Promise<ApiResult<string>> {
  return request<string>(URL, { command, data, temperature }, timeout);
}
