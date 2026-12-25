/**
 * API.IR TypeScript SDK
 * وب سرویس استعلام جمعی خلافی خودرو
 *
 * @see https://api.ir
 */

import { request, type ApiResult } from "../core.js";

const URL = "https://s.api.ir/api/sw1/VehicleViolationSummary";

/** نتیجه‌ی وب سرویس استعلام جمعی خلافی خودرو */
export interface VehicleViolationSummaryRes {
  /** شماره پلاک به فرمت نمایشی */
  plateChar: string | null;
  /** وضعیت بدهی */
  priceStatus: string | null;
  /** تعداد صفحات */
  pageCount: number | null;
  /** شناسه قبض کل */
  billID: string | null;
  /** شناسه پرداخت کل */
  payID: string | null;
  /** مبلغ کل تخلفات (ریال) */
  warningPrice: string | null;
  /** مبلغ کل استعلام (ریال) */
  inquiryPrice: string | null;
  /** شماره استعلام اجراییات */
  enforcementInquiryNumber: string | null;
}

/**
 * استعلام جمع خلافی‌های خودرو با شناسه قبض و پرداخت
 *
 * @param nationalCode کد ملی
 * @param mobile شماره موبایل با قالب 09120001111
 * @param plateNumber پلاک خودرو
 * @param timeout مقدار Timeout به ثانیه؛ پیش‌فرض از تنظیم سراسری
 * @returns نتیجه در data، مثل data.warningPrice
 */
export function vehicleViolationSummary(
  nationalCode: string,
  mobile: string,
  plateNumber: string,
  timeout?: number,
): Promise<ApiResult<VehicleViolationSummaryRes>> {
  return request<VehicleViolationSummaryRes>(URL, { nationalCode, mobile, plateNumber }, timeout);
}
