/**
 * API.IR TypeScript SDK
 * وب سرویس استعلام خلافی خودرو
 *
 * @see https://api.ir
 */

import { request, type ApiResult } from "../core.js";

const URL = "https://s.api.ir/api/sw1/VehicleViolation";

/** نتیجه‌ی وب سرویس استعلام خلافی خودرو */
export interface VehicleViolationRes {
  /** لیست تخلفات خودرو */
  warnings: VehicleViolationItem[];
  /** شماره پلاک به حروف */
  plateDictation: string | null;
  /** شماره پلاک به فرمت نمایشی */
  plateChar: string | null;
  /** وضعیت شکایت */
  complaintStatus: string | null;
  /** شکایت */
  complaintDescription: string | null;
  /** جریمه‌ها تا این تاریخ (تاریخ به‌روزرسانی سیستم) */
  updateDate: string | null;
  /** تاریخ استعلام */
  inquiryDate: string | null;
  /** زمان استعلام */
  inquiryTime: string | null;
  /** وضعیت بدهی */
  priceStatus: string | null;
  /** تعداد صفحات */
  pageCount: number | null;
  /** شناسه پیگیری */
  trackingCode: string | null;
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
  /** شناسه تخلف */
  warningId: string | null;
  /** مبلغ کل استعلام به حروف */
  inquiryPriceDictation: string | null;
}

/** بخشی از نتیجه: VehicleViolationItem */
export interface VehicleViolationItem {
  /** شماره سریال تخلف */
  serialNumber: string | null;
  /** تاریخ وقوع تخلف */
  violationOccureDate: string | null;
  /** ساعت وقوع تخلف */
  violationOccureTime: string | null;
  /** violationDeliveryType */
  violationDeliveryType: VehicleViolationDeliveryType | null;
  /** محل وقوع تخلف */
  violationAddress: string | null;
  /** violationType */
  violationType: VehicleViolationType | null;
  /** مبلغ نهایی تخلف (ریال) */
  finalPrice: string | null;
  /** شناسه قبض */
  billID: string | null;
  /** شناسه پرداخت */
  payID: string | null;
  /** وضعیت تصویر */
  hasImage: string | null;
  /** شناسه تخلف */
  warningID: string | null;
  /** توانایی تحقیق */
  investigationAbility: string | null;
  /** شناسه جزئیات تخلف */
  warningDetailID: string | null;
}

/** بخشی از نتیجه: VehicleViolationDeliveryType */
export interface VehicleViolationDeliveryType {
  /** نوع جریمه تخلف */
  description: string | null;
}

/** بخشی از نتیجه: VehicleViolationType */
export interface VehicleViolationType {
  /** شناسه نوع تخلف */
  code: string | null;
  /** شرح نوع تخلف */
  description: string | null;
}

/**
 * استعلام خلافی‌های خودرو با جزئیات هر تخلف
 *
 * @param nationalCode کد ملی
 * @param mobile شماره موبایل با قالب 09120001111
 * @param plateNumber پلاک خودرو
 * @param timeout مقدار Timeout به ثانیه؛ پیش‌فرض از تنظیم سراسری
 * @returns نتیجه در data، مثل data.warnings
 */
export function vehicleViolation(
  nationalCode: string,
  mobile: string,
  plateNumber: string,
  timeout?: number,
): Promise<ApiResult<VehicleViolationRes>> {
  return request<VehicleViolationRes>(URL, { nationalCode, mobile, plateNumber }, timeout);
}
