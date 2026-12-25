/**
 * API.IR TypeScript SDK
 * استعلام تعداد چک برگشتی پرو
 *
 * @see https://api.ir
 */

import { request, type ApiResult } from "../core.js";

const URL = "https://s.api.ir/api/sw1/UnpaidChequePro";

/** نتیجه‌ی استعلام تعداد چک برگشتی پرو */
export interface UnpaidChequeProRes {
  /** کد ملی کاربر */
  nationalCode: string | null;
  /** شناسه ملی شخص حقوقی */
  legalId: string | null;
  /** نام و نام خانوادگی کاربر */
  name: string | null;
  /** تعداد چک برگشتی */
  count: number | null;
  /** لیست چک‌های برگشتی کاربر */
  chequeList: BackChequesChequeItem[];
}

/** بخشی از نتیجه: BackChequesChequeItem */
export interface BackChequesChequeItem {
  /** شماره حساب مربوط به چک */
  accountNumber: string | null;
  /** مبلغ چک برگشتی */
  amount: string | null;
  /** مبلغ برگشتی */
  bouncedAmount: string | null;
  /** کد بانک صادرکننده چک */
  bankCode: string | null;
  /** کد شعبه صادرکننده چک */
  branchCode: string | null;
  /** نام و شعبه بانک صادرکننده چک */
  branchDescription: string | null;
  /** نام شعبه برگشت‌زننده */
  dishonoringBranchName: string | null;
  /** دلیل برگشت چک */
  dishonorReason: string | null;
  /** کد شعبه برگشت‌زننده */
  branchCodeBounced: string | null;
  /** تاریخ وصول چک */
  chequeDate: string | null;
  /** تاریخ برگشت چک */
  backDate: string | null;
  /** کد رهگیری / شناسه چک */
  chequeID: string | null;
  /** شماره چک */
  chequeNumber: string | null;
}

/**
 * استعلام تعداد، مبلغ و فهرست چک‌های برگشتی با شعبه
 *
 * @param nationalCode کد ملی
 * @param timeout مقدار Timeout به ثانیه؛ پیش‌فرض از تنظیم سراسری
 * @returns نتیجه در data، مثل data.chequeList
 */
export function unpaidChequePro(
  nationalCode: string,
  timeout?: number,
): Promise<ApiResult<UnpaidChequeProRes>> {
  return request<UnpaidChequeProRes>(URL, { nationalCode }, timeout);
}
