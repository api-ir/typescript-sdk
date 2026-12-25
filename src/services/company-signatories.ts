/**
 * API.IR TypeScript SDK
 * استعلام صاحبین حق امضا شرکت‌ها
 *
 * @see https://api.ir
 */

import { request, type ApiResult } from "../core.js";

const URL = "https://s.api.ir/api/sw1/CompanySignatories";

/** نتیجه‌ی استعلام صاحبین حق امضا شرکت‌ها */
export interface CompanySignatoriesRes {
  /** موضوعات مجاز */
  allowedTopics: string;
  /** صاحبان امضای مجاز اجباری و معمولی */
  signholders: Signholders;
  /** متن کامل اگهی */
  signatureFullText: string;
  /** تاریخ روزنامه */
  newspaperDate: string;
  /** تاریخ نامه */
  newsletterDate: string;
  /** نام شرکت */
  title: string;
  /** لیست اعضا سهام داران */
  boardMembers: CompanySignatoriesBoardMember[];
}

/** بخشی از نتیجه: Signholders */
export interface Signholders {
  /** obligatorySignature */
  obligatorySignature: ObligatorySignature[];
  /** normalSignature */
  normalSignature: NormalSignature[];
  /** obligatoryAndNormalSignature */
  obligatoryAndNormalSignature: ObligatoryAndNormalSignature[];
}

/** بخشی از نتیجه: ObligatorySignature */
export interface ObligatorySignature {
  /** نام فرد یا شرکت */
  name: string | null;
  /** سمت */
  title: string | null;
  /** obligatoryStatus */
  obligatoryStatus: boolean | null;
  /** شناسه ملی یا کد ملی */
  personID: string | null;
}

/** بخشی از نتیجه: NormalSignature */
export interface NormalSignature {
  /** نام فرد یا شرکت */
  name: string | null;
  /** سمت */
  title: string | null;
  /** normalStatus */
  normalStatus: boolean | null;
  /** شناسه ملی یا کد ملی */
  personID: string | null;
}

/** بخشی از نتیجه: ObligatoryAndNormalSignature */
export interface ObligatoryAndNormalSignature {
  /** نام فرد یا شرکت */
  name: string | null;
  /** سمت */
  title: string | null;
  /** شناسه ملی یا کد ملی */
  personID: string | null;
}

/** بخشی از نتیجه: CompanySignatoriesBoardMember */
export interface CompanySignatoriesBoardMember {
  /** تاریخ آغاز */
  startDate: string;
  /** تا تاریخ */
  endDate: string | null;
  /** شناسه روزنامه */
  byNewsID: number;
  /** شخص */
  person: CompanySignatoriesPerson;
  /** سمت */
  position: CompanySignatoriesPosition;
}

/** بخشی از نتیجه: CompanySignatoriesPerson */
export interface CompanySignatoriesPerson {
  /** title */
  title: string;
  /** کد ملی */
  nationalCode: string;
}

/** بخشی از نتیجه: CompanySignatoriesPosition */
export interface CompanySignatoriesPosition {
  /** title */
  title: string;
  /** firstRole */
  firstRole: string;
  /** secondRole */
  secondRole: string;
}

/**
 * فهرست صاحبان حق امضای شرکت طبق روزنامه رسمی
 *
 * @param nationalID شناسه ملی شرکت
 * @param timeout مقدار Timeout به ثانیه؛ پیش‌فرض از تنظیم سراسری
 * @returns نتیجه در data، مثل data.title
 */
export function companySignatories(
  nationalID: string,
  timeout?: number,
): Promise<ApiResult<CompanySignatoriesRes>> {
  return request<CompanySignatoriesRes>(URL, { nationalID }, timeout);
}
