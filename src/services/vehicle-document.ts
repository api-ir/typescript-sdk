/**
 * API.IR TypeScript SDK
 * استعلام کارت و سند خودرو
 *
 * @see https://api.ir
 */

import { request, type ApiResult } from "../core.js";

const URL = "https://s.api.ir/api/sw1/VehicleDocument";

/** نتیجه‌ی استعلام کارت و سند خودرو */
export interface VehicleDocumentRes {
  /** cardStatus */
  cardStatus: VehicleDocumentCardStatus | null;
  /** تاریخ صدور کارت خودرو */
  cardIssuanceDate: string | null;
  /** تاریخ چاپ کارت خودرو */
  cardPrintDate: string | null;
  /** هوشمند بودن کارت خودرو (true: کارت هوشمند، false: کارت قدیمی کاغذی) */
  isSmartCard: boolean | null;
  /** cardType */
  cardType: VehicleDocumentCardType | null;
  /** بارکد پستی کارت خودرو */
  cardPostalBarcode: string | null;
  /** وضعیت سند خودرو (0: چاپ نشده، 1: چاپ شده) */
  documentStatus: number | null;
  /** تاریخ صدور سند خودرو */
  documentIssuanceDate: string | null;
  /** تاریخ چاپ سند خودرو */
  documentPrintDate: string | null;
  /** documentType */
  documentType: VehicleDocumentDocumentType | null;
  /** بارکد پستی سند خودرو */
  documentPostalBarcode: string | null;
}

/** بخشی از نتیجه: VehicleDocumentCardStatus */
export interface VehicleDocumentCardStatus {
  /** شناسه وضعیت کارت */
  code: string | null;
  /** شرح وضعیت کارت */
  description: string | null;
}

/** بخشی از نتیجه: VehicleDocumentCardType */
export interface VehicleDocumentCardType {
  /** شناسه نوع کارت */
  code: string | null;
  /** شرح نوع کارت */
  description: string | null;
}

/** بخشی از نتیجه: VehicleDocumentDocumentType */
export interface VehicleDocumentDocumentType {
  /** شناسه نوع سند */
  code: string | null;
  /** شرح نوع سند */
  description: string | null;
}

/**
 * استعلام وضعیت کارت خودرو و سند مالکیت
 *
 * @param nationalCode کد ملی
 * @param plateNumber پلاک خودرو
 * @param timeout مقدار Timeout به ثانیه؛ پیش‌فرض از تنظیم سراسری
 * @returns نتیجه در data، مثل data.cardIssuanceDate
 */
export function vehicleDocument(
  nationalCode: string,
  plateNumber: string,
  timeout?: number,
): Promise<ApiResult<VehicleDocumentRes>> {
  return request<VehicleDocumentRes>(URL, { nationalCode, plateNumber }, timeout);
}
