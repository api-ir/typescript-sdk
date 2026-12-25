/**
 * API.IR TypeScript SDK
 * استعلام اعضای هیئت مدیره
 *
 * @see https://api.ir
 */

import { request, type ApiResult } from "../core.js";

const URL = "https://s.api.ir/api/sw1/CompanyMembers";

/** نتیجه‌ی استعلام اعضای هیئت مدیره */
export interface CompanyMembersRes {
  /** اعضاء شرکت */
  boardMembers: BoardMember[];
  /** سهامدار */
  shareHolders: Shareholder[];
}

/** بخشی از نتیجه: BoardMember */
export interface BoardMember {
  /** کد ملی یا شناسه ملی */
  nationalID: string | null;
  /** نام شخص حقیقی یا نام شرکت */
  firstName: string | null;
  /** نام خانوادگی فقط برای شخص حقیقی */
  lastName: string | null;
  /** کد عددی سمت */
  roleCode: number;
  /** نام سمت */
  roleName: string | null;
}

/** بخشی از نتیجه: Shareholder */
export interface Shareholder {
  /** کد ملی یا شناسه ملی */
  nationalID: string | null;
  /** نام شخص حقیقی یا نام شرکت */
  firstName: string | null;
  /** نام خانوادگی فقط برای شخص حقیقی */
  lastName: string | null;
  /** در صد سهام */
  percentage: number;
}

/**
 * فهرست اعضای هیئت مدیره و سهامداران شرکت با سمت‌ها
 *
 * @param nationalID شناسه ملی شرکت
 * @param timeout مقدار Timeout به ثانیه؛ پیش‌فرض از تنظیم سراسری
 * @returns نتیجه در data، مثل data.boardMembers
 */
export function companyMembers(
  nationalID: string,
  timeout?: number,
): Promise<ApiResult<CompanyMembersRes>> {
  return request<CompanyMembersRes>(URL, { nationalID }, timeout);
}
