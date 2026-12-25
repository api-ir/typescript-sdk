/**
 * API.IR TypeScript SDK
 * احراز ویدئویی بایومتریک
 *
 * @see https://api.ir
 */

import { request, type ApiResult } from "../core.js";

const URL = "https://s.api.ir/api/sw1/VideoVerify";

/** ورودی سرویس VideoVerify */
export interface VideoVerifyInput {
  /** کد ملی */
  nationalCode: string;
  /** تاریخ تولد شمسی با قالب 1370/1/1 */
  birthDate: string;
  /** سریال پشت کارت ملی یا کد رهگیری رسید آن؛ دست‌کم ۵ نویسه */
  serialNumber: string;
  /** ویدئوی سلفی با قالب Base64، حداکثر ۵ مگابایت */
  videoBase64: string;
  /** متنی که کاربر هنگام ضبط ویدئو می‌خواند؛ دست‌کم ۱۰ نویسه */
  speechText: string;
  /** حد آستانه‌ی تطبیق چهره */
  matchingThreshold?: number;
  /** حد آستانه‌ی زنده‌سنجی */
  livenessThreshold?: number;
  /** حد آستانه‌ی تطبیق گفتار */
  speechThreshold?: number;
  /** مقدار Timeout به ثانیه؛ پیش‌فرض از تنظیم سراسری */
  timeout?: number;
}

/** نتیجه‌ی احراز ویدئویی بایومتریک */
export interface VideoVerifyRes {
  /** میزان تطبیق چهره */
  matchingScore: number;
  /** تطبیق */
  isMatch: boolean;
  /** میزان تطبیق زنده سنجی */
  livenessScore: number;
  /** زنده بودن */
  isLiveness: boolean;
  /** میزان تطبیق گفتار */
  speechScore: number;
  /** تطبیق گفتار */
  isSpeechMatched: boolean;
  /** نتیجه نهایی */
  isPassed: boolean;
}

/**
 * احراز هویت بایومتریک ویدئویی با تطبیق چهره، زنده‌سنجی و گفتار
 *
 * @param input ورودی سرویس و مقدار اختیاری timeout
 * @returns نتیجه در data، مثل data.isPassed
 */
export function videoVerify(input: VideoVerifyInput): Promise<ApiResult<VideoVerifyRes>> {
  const { timeout, ...body } = input;
  return request<VideoVerifyRes>(URL, body, timeout);
}
