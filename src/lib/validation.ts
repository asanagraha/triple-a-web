import { z } from "zod";
import { isCaseStatus, isInquiryStatus } from "@/lib/constants";
import { isServiceSlug } from "@/data/services";
import { locales } from "@/lib/i18n";

const serviceSlug = z
  .string()
  .trim()
  .refine(isServiceSlug, "Choose a valid service.");

const optionalDate = z
  .string()
  .trim()
  .regex(/^\d{4}-\d{2}-\d{2}$/, "Use YYYY-MM-DD.")
  .optional();

export const inquirySchema = z.object({
  name: z.string().trim().min(2).max(120),
  email: z.string().trim().email().max(200),
  phone: z.string().trim().min(6).max(40),
  service: serviceSlug,
  preferredDate: optionalDate,
  preferredTime: z
    .string()
    .trim()
    .regex(/^\d{2}:\d{2}$/)
    .optional(),
  message: z.string().trim().min(10).max(2000),
  locale: z.enum(locales),
  pagePath: z.string().trim().max(300).optional(),
});

export const adminLoginSchema = z.object({
  email: z.string().trim().email().max(200),
  password: z.string().min(1).max(200),
});

export const clientLoginSchema = z.object({
  code: z.string().trim().min(6).max(40),
});

export const clientSchema = z.object({
  name: z.string().trim().min(2).max(120),
  email: z.string().trim().email().max(200),
  company: z.string().trim().max(120).optional(),
  service: serviceSlug,
  status: z.string().refine(isCaseStatus, "Choose a valid status."),
  renewalDate: optionalDate,
});

export const inquiryStatusSchema = z
  .string()
  .refine(isInquiryStatus, "Choose a valid status.");

export const consultationSchema = z.object({
  clientId: z.string().trim().min(1).max(60),
  service: serviceSlug,
  topicKey: z.string().trim().min(1).max(40),
  date: z.string().trim().regex(/^\d{4}-\d{2}-\d{2}$/, "Use YYYY-MM-DD."),
  time: z.string().trim().regex(/^\d{2}:\d{2}$/, "Use HH:mm."),
  durationMin: z.coerce.number().int().min(15).max(240),
  mode: z.enum(["video", "office", "phone"]),
  status: z.enum(["scheduled", "completed", "cancelled"]),
  lawyer: z.string().trim().min(2).max(120),
  reference: z.string().trim().max(40).optional(),
});

export const caseStepSchema = z.object({
  title: z.string().trim().min(2).max(160),
  note: z.string().trim().max(600).optional(),
  status: z.enum(["upcoming", "current", "done"]),
});

export const caseRequirementSchema = z.object({
  label: z.string().trim().min(2).max(160),
  note: z.string().trim().max(600).optional(),
  status: z.enum(["needed", "received", "verified"]),
});

export type ConsultationInput = z.infer<typeof consultationSchema>;
export type CaseStepInput = z.infer<typeof caseStepSchema>;
export type CaseRequirementInput = z.infer<typeof caseRequirementSchema>;

export const articleSchema = z.object({
  slug: z
    .string()
    .trim()
    .min(3)
    .max(80)
    .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Use lowercase words and hyphens."),
  titleEn: z.string().trim().min(3).max(160),
  titleId: z.string().trim().min(3).max(160),
  excerptEn: z.string().trim().min(10).max(400),
  excerptId: z.string().trim().min(10).max(400),
  bodyEn: z.string().trim().min(50),
  bodyId: z.string().trim().min(50),
  categoryEn: z.string().trim().min(2).max(80),
  categoryId: z.string().trim().min(2).max(80),
  serviceSlug: z
    .string()
    .trim()
    .optional()
    .refine((value) => !value || isServiceSlug(value), "Choose a valid service."),
  published: z.boolean(),
});

export type InquiryInput = z.infer<typeof inquirySchema>;
export type ArticleInput = z.infer<typeof articleSchema>;
export type ClientInput = z.infer<typeof clientSchema>;
