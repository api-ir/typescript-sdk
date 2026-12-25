/**
 * API.IR TypeScript SDK
 * استعلام شبا با شماره حساب
 *
 * @see https://api.ir
 */

import { request, type ApiResult } from "../core.js";

const URL = "https://s.api.ir/api/sw1/BankAccountInfo";

/** نتیجه‌ی استعلام شبا با شماره حساب */
export interface BankAccountInfoRes {
  /** شماره شبا */
  iban: string | null;
  /** وضعیت فعال بودن */
  active: boolean;
  /** مالک کارت */
  owners: string[];
}

/**
 * استعلام شماره شبای متعلق به یک شماره حساب بانکی
 *
 * @param accountNumber شماره حساب بانکی
 * @param bankCode کد سه‌رقمی بانک؛ فهرست کدها در نکته آمده است
 * @param timeout مقدار Timeout به ثانیه؛ پیش‌فرض از تنظیم سراسری
 * @returns نتیجه در data، مثل data.iban
 */
export function bankAccountInfo(
  accountNumber: string,
  bankCode?: string,
  timeout?: number,
): Promise<ApiResult<BankAccountInfoRes>> {
  return request<BankAccountInfoRes>(URL, { accountNumber, bankCode }, timeout);
}
