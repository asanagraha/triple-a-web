import { randomInt } from "node:crypto";

export const inquiryStatuses = ["new", "contacted", "closed"] as const;
export type InquiryStatus = (typeof inquiryStatuses)[number];

export const caseStatuses = [
  "document_verification",
  "notary_process",
  "approval",
  "completed",
] as const;
export type CaseStatus = (typeof caseStatuses)[number];

export const ACCESS_CODE_LENGTH = 8;

const codeAlphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";

export function isInquiryStatus(value: string): value is InquiryStatus {
  return (inquiryStatuses as readonly string[]).includes(value);
}

export function isCaseStatus(value: string): value is CaseStatus {
  return (caseStatuses as readonly string[]).includes(value);
}

/** Human-friendly code: TA-XXXX-XXXX. */
export function generateAccessCode(): string {
  let raw = "";
  for (let index = 0; index < ACCESS_CODE_LENGTH; index += 1) {
    raw += codeAlphabet[randomInt(codeAlphabet.length)];
  }
  return `TA-${raw.slice(0, 4)}-${raw.slice(4)}`;
}

export function normalizeAccessCode(code: string): string {
  return code.replace(/[^a-z0-9]/gi, "").toUpperCase();
}
