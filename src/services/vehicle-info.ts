/**
 * API.IR TypeScript SDK
 * احراز مالکیت و مشخصات و مدل خودرو
 *
 * @see https://api.ir
 */

import { request, type ApiResult } from "../core.js";

const URL = "https://s.api.ir/api/sw1/VehicleInfo";

/** نتیجه‌ی احراز مالکیت و مشخصات و مدل خودرو */
export interface VehicleInfoRes {
  /** سال تولید خودرو */
  model: string | null;
  /** tip */
  tip: VehicleInfoTip | null;
  /** system */
  system: VehicleInfoSystem | null;
  /** usage */
  usage: VehicleInfoUsage | null;
  /** subUsage */
  subUsage: VehicleInfoSubUsage | null;
  /** color */
  color: VehicleInfoColor | null;
}

/** بخشی از نتیجه: VehicleInfoTip */
export interface VehicleInfoTip {
  /** شناسه تیپ */
  code: string | null;
  /** مدل موتور */
  description: string | null;
}

/** بخشی از نتیجه: VehicleInfoSystem */
export interface VehicleInfoSystem {
  /** شناسه/کد سیستم */
  code: string | null;
  /** شرح سیستم */
  description: string | null;
}

/** بخشی از نتیجه: VehicleInfoUsage */
export interface VehicleInfoUsage {
  /** شناسه/کد کاربری */
  code: string | null;
  /** شرح کاربری */
  description: string | null;
}

/** بخشی از نتیجه: VehicleInfoSubUsage */
export interface VehicleInfoSubUsage {
  /** شناسه زیرکاربری */
  code: string | null;
  /** شرح زیرکاربری */
  description: string | null;
}

/** بخشی از نتیجه: VehicleInfoColor */
export interface VehicleInfoColor {
  /** شناسه/کد رنگ */
  code: string | null;
  /** شرح رنگ */
  description: string | null;
}

/**
 * استعلام مدل، سیستم، کاربری و رنگ خودرو با کد یک‌بارمصرف مالک
 *
 * @param nationalCode کد ملی
 * @param otpCode کد یک‌بارمصرفی که VehicleInfoOtp برای مالک فرستاده است
 * @param timeout مقدار Timeout به ثانیه؛ پیش‌فرض از تنظیم سراسری
 * @returns نتیجه در data، مثل data.model
 */
export function vehicleInfo(
  nationalCode: string,
  otpCode: string,
  timeout?: number,
): Promise<ApiResult<VehicleInfoRes>> {
  return request<VehicleInfoRes>(URL, { nationalCode, otpCode }, timeout);
}
