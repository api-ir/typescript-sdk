/**
 * API.IR TypeScript SDK
 * استعلام مشخصات چک صیادی
 *
 * @see https://api.ir
 */

import { request, type ApiResult } from "../core.js";

const URL = "https://s.api.ir/api/sw1/ChequeInfo";

/** نتیجه‌ی استعلام مشخصات چک صیادی */
export interface ChequeInfoRes {
  /** شماره شبا دارنده چک */
  iban: string | null;
  /** تاریخ صدور دسته چک */
  issuedDate: string | null;
  /** تاریخ انقضای دسته چک */
  expirationDate: string | null;
  /** شماره سریال */
  serialNumber: string | null;
  /** شماره سری */
  seriesNumber: string | null;
  /** نوع چک (BANS: عادی، CHD: الکترونیک، CHS: موردی، CHT: بانکی) */
  chequeType: string | null;
  /** کد شعبه */
  branchCode: string | null;
  /** نام و نام خانوادگی دارنده دسته چک */
  name: string | null;
}

/**
 * استعلام مشخصات کامل چک صیادی با شناسه چک
 *
 * @param chequeID شناسه چک صیادی
 * @param timeout مقدار Timeout به ثانیه؛ پیش‌فرض از تنظیم سراسری
 * @returns نتیجه در data، مثل data.name
 */
export function chequeInfo(
  chequeID: string,
  timeout?: number,
): Promise<ApiResult<ChequeInfoRes>> {
  return request<ChequeInfoRes>(URL, { chequeID }, timeout);
}
