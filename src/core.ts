/**
 * API.IR TypeScript SDK
 * هسته؛ تنها فایلی که درخواست HTTP ارسال می‌کند
 *
 * @see https://api.ir
 */

import { Agent, fetch } from "undici";

import { config } from "./config.js";

/**
 * فقط وقتی sslVerify خاموش باشد ساخته می‌شود؛ یک بار برای کل برنامه.
 * هشدار: خاموش کردن sslVerify امنیت ارتباط را از بین می‌برد.
 */
const insecureAgent = config.sslVerify
  ? undefined
  : new Agent({ connect: { rejectUnauthorized: false } });

/** قرارداد خروجی همه‌ی سرویس‌ها */
export interface ApiResult<T> {
  /** فقط وقتی true است که success سرویس true باشد */
  success: boolean;
  /** فیلد code سرویس */
  code: number;
  /** فیلد message سرویس، یا دلیل خطایی که SDK تشخیص داده است */
  message: string | null;
  /** فیلد data سرویس؛ اگر سرویس آن را نفرستد null است */
  data: T | null;
}

/** پیام پیش‌فرض خطا پیش از دریافت پاسخ سرور */
const DEFAULT_MESSAGE = "درخواست ناموفق بود.";

/** پیام کلیدی که قابل قرار گرفتن در هدر نیست؛ مقدار کلید در پیام نمی‌آید */
const INVALID_TOKEN_MESSAGE =
  "کلید قالب درستی ندارد؛ آن را دوباره از پنل https://p.api.ir کپی کنید.";

/** ساخت خروجی خطا با همان ساختار پاسخ موفق */
export function apiError<T>(message: string, code = 0): ApiResult<T> {
  return { success: false, code, message, data: null };
}

/**
 * ارسال درخواست به وب‌سرویس‌های api.ir
 *
 * @param url آدرس کامل و ثابت سرویس
 * @param body بدنه‌ی درخواست؛ عضو undefined ارسال نمی‌شود
 * @param timeout مقدار Timeout به ثانیه؛ بدون مقدار، از تنظیم سراسری خوانده می‌شود
 */
export async function request<T>(
  url: string,
  body: object,
  timeout: number = config.timeout,
): Promise<ApiResult<T>> {
  // ۱) نمونه‌ی خروجی — قبل از try ساخته می‌شود و در هر شرایطی همین برگردانده می‌شود
  const result = apiError<T>(DEFAULT_MESSAGE);

  try {
    // ۲) ارتباط با سرور
    // کلید با نویسه‌ی غیرمجاز پیش از ارسال رد می‌شود، چون متن خطای undici مقدار هدر را دارد
    const token = config.token.trim();
    if (!/^[ -~]*$/.test(token)) throw new Error(INVALID_TOKEN_MESSAGE);

    const response = await fetch(url, {
      method: "POST",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(body),
      // مقدار timeout به ثانیه است؛ فقط همین‌جا به میلی‌ثانیه تبدیل می‌شود
      signal: AbortSignal.timeout(timeout * 1000),
      ...(insecureAgent ? { dispatcher: insecureAgent } : {}),
    });

    // پاسخ سرور، با هر کد HTTP، با همان نام و مقدار OpenAPI برمی‌گردد
    // JSON نامعتبر یا خارج از قالب → خطا → catch
    const envelope: unknown = await response.json();

    if (envelope === null || typeof envelope !== "object" || !("success" in envelope)) {
      throw new Error("پاسخ سرور قالب استاندارد ندارد.");
    }

    const { success, code, message, data } = envelope as Record<string, unknown>;

    // پر کردن result — آخرین دستور داخل try
    result.success = success === true;
    // سرور ممکن است عدد را به‌صورت رشته بفرستد
    result.code = Number(code) || 0;
    result.message = typeof message === "string" ? message : null;
    result.data = (data ?? null) as T | null;
  } catch (err) {
    // ۳) هر خطایی (اتصال، Timeout، JSON نامعتبر) — فقط message پر می‌شود
    const text = err instanceof Error ? err.message : String(err);
    result.message = text !== "" ? text : DEFAULT_MESSAGE;
  }

  // ۴) تنها نقطه‌ی بازگشت
  return result;
}
