/**
 * API.IR TypeScript SDK
 * وب سرویس قبض آب با جزئیات
 *
 * @see https://api.ir
 */

import { request, type ApiResult } from "../core.js";

const URL = "https://s.api.ir/api/sw1/WatterBillInfo";

/** نتیجه‌ی وب سرویس قبض آب با جزئیات */
export interface WatterBillInfoRes {
  /** info */
  info: WatterBillDetails | null;
  /** print */
  print: string;
  /** مبلغ */
  amount: number;
  /** شناسه قبض */
  billID: string;
  /** شناسه پرداخت */
  payID: string;
  /** تاریخ */
  date: string;
}

/** بخشی از نتیجه: WatterBillDetails */
export interface WatterBillDetails {
  /** نام مشترک */
  ownerName: string | null;
  /** آدرس */
  address: string | null;
  /** کد پستی */
  postalCode: string | null;
  /** نوع اشتراک/مصرف */
  usageType: string | null;
  /** شماره/سریال کنتور */
  meterNumber: string | null;
  /** شمارنده پرونده */
  fileNumber: string | null;
  /** شهر */
  city: string | null;
  /** ظرفیت اشتراک مثلا 25 آمپر یا 10 متر مکعب */
  capacity: number | null;
  /** تاریخ قرائت قبلی */
  previousReadDate: string | null;
  /** تاریخ قرائت فعلی */
  currentReadDate: string | null;
  /** مصرف دوره جاری */
  currentConsumption: number | null;
  /** رقم قبلی کنتور */
  previousNumber: number | null;
  /** رقم فعلی کنتور */
  currentNumber: number | null;
}

/**
 * وضعیت پرداخت قبض آب به‌همراه مشخصات مشترک
 *
 * @param billID شناسه قبض
 * @param timeout مقدار Timeout به ثانیه؛ پیش‌فرض از تنظیم سراسری
 * @returns نتیجه در data، مثل data.amount
 */
export function watterBillInfo(
  billID: string,
  timeout?: number,
): Promise<ApiResult<WatterBillInfoRes>> {
  return request<WatterBillInfoRes>(URL, { billID }, timeout);
}
