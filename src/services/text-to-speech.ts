/**
 * API.IR TypeScript SDK
 * تبدیل متن به صوت با هوش مصنوعی بومی
 *
 * @see https://api.ir
 */

import { request, type ApiResult } from "../core.js";

const URL = "https://s.api.ir/api/sw1/TextToSpeech";

/**
 * تبدیل متن کوتاه به صوت با هوش مصنوعی بومی
 *
 * @param text متن کوتاه برای تبدیل به صوت
 * @param male صدای گوینده‌ی آقا true و خانم false
 * @param ttsEngine موتور تبدیل؛ مقدارها در نکته آمده است
 * @param timeout مقدار Timeout به ثانیه؛ پیش‌فرض از تنظیم سراسری
 * @returns نتیجه در data
 */
export function textToSpeech(
  text: string,
  male: boolean,
  ttsEngine: number,
  timeout?: number,
): Promise<ApiResult<string>> {
  return request<string>(URL, { text, male, ttsEngine }, timeout);
}
