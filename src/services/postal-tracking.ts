/**
 * API.IR TypeScript SDK
 * سرویس رهیگیری بسته پستی
 *
 * @see https://api.ir
 */

import { request, type ApiResult } from "../core.js";

const URL = "https://s.api.ir/api/sw1/PostalTracking";

/** نتیجه‌ی سرویس رهیگیری بسته پستی */
export interface PostalTrackingRes {
  /** نوع ارسال */
  postType: string | null;
  /** دفتر پست مبدا */
  sourcePostOffice: string | null;
  /** مبدا */
  source: string | null;
  /** مقصد */
  destination: string | null;
  /** فرستنده */
  senderName: string | null;
  /** گیرنده */
  receiverName: string | null;
  /** کدپستی مبدا */
  sourcePostalCode: string | null;
  /** کدپستی مقصد */
  destinationPostalCode: string | null;
  /** وزن */
  weight: string | null;
  /** هزینه */
  totalAmount: string | null;
  /** جزئیات */
  details: PostalTrackingItem[];
}

/** بخشی از نتیجه: PostalTrackingItem */
export interface PostalTrackingItem {
  /** تاریخ */
  date: string | null;
  /** رویداد */
  event: string | null;
  /** شماره */
  id: string | null;
  /** موقعیت پستی */
  postalNode: string | null;
  /** ساعت */
  time: string | null;
}

/**
 * پیگیری وضعیت و رویدادهای مرسوله‌ی پستی با کد رهگیری
 *
 * @param trackingCode کد رهگیری مرسوله
 * @param timeout مقدار Timeout به ثانیه؛ پیش‌فرض از تنظیم سراسری
 * @returns نتیجه در data، مثل data.details
 */
export function postalTracking(
  trackingCode: string,
  timeout?: number,
): Promise<ApiResult<PostalTrackingRes>> {
  return request<PostalTrackingRes>(URL, { trackingCode }, timeout);
}
