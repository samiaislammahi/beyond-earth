import { z } from "zod";

export const PROJECT_CATEGORIES = [
  "Textile Research Projects",
  "Experimental Results",
  "Scientific Posters",
  "Student Innovation",
  "Research Presentations",
] as const;

export const ALLOWED_UPLOAD_MIME_TYPES = [
  "application/pdf",
  "image/png",
  "image/jpeg",
  "image/webp",
] as const;

export const MAX_UPLOAD_BYTES = 10 * 1024 * 1024; // 10 MB

export const projectSubmissionSchema = z.object({
  projectTitle: z
    .string()
    .trim()
    .min(3, "Project title must be at least 3 characters.")
    .max(180, "Project title must be 180 characters or fewer."),
  submitterName: z
    .string()
    .trim()
    .min(2, "Your name must be at least 2 characters.")
    .max(120, "Name must be 120 characters or fewer."),
  institution: z
    .string()
    .trim()
    .min(2, "Institution name must be at least 2 characters.")
    .max(160, "Institution must be 160 characters or fewer."),
  category: z.enum(PROJECT_CATEGORIES),
  description: z
    .string()
    .trim()
    .min(20, "Description must be at least 20 characters.")
    .max(3000, "Description must be 3000 characters or fewer."),
});

export const communityPostSchema = z.object({
  spaceScope: z.enum(["nasa_connect", "virtual_lab"]),
  postType: z.enum(["ask_scientist", "discussion", "collaboration", "expert_answer"]),
  authorName: z
    .string()
    .trim()
    .min(2, "Name must be at least 2 characters.")
    .max(120, "Name must be 120 characters or fewer."),
  authorInstitution: z
    .string()
    .trim()
    .max(160, "Institution must be 160 characters or fewer.")
    .optional()
    .default(""),
  title: z
    .string()
    .trim()
    .min(4, "Title must be at least 4 characters.")
    .max(180, "Title must be 180 characters or fewer."),
  body: z
    .string()
    .trim()
    .min(10, "Message body must be at least 10 characters.")
    .max(3000, "Message body must be 3000 characters or fewer."),
  targetResearcher: z
    .string()
    .trim()
    .max(120)
    .optional()
    .default(""),
  consentToForwardNasa: z.boolean().default(false),
});

export const founderContactSchema = z.object({
  senderName: z
    .string()
    .trim()
    .min(2, "Please enter your name (at least 2 characters).")
    .max(120, "Name must be 120 characters or fewer."),
  senderEmail: z
    .string()
    .trim()
    .email("Please enter a valid email address.")
    .max(200),
  organization: z
    .string()
    .trim()
    .max(160, "Organization must be 160 characters or fewer.")
    .optional()
    .default(""),
  subject: z
    .string()
    .trim()
    .min(3, "Subject must be at least 3 characters.")
    .max(180, "Subject must be 180 characters or fewer."),
  message: z
    .string()
    .trim()
    .min(10, "Message must be at least 10 characters.")
    .max(3000, "Message must be 3000 characters or fewer."),
});

export const labObservationSchema = z.object({
  experimentSlug: z.string().trim().min(2).max(80),
  substrate: z.string().trim().min(2).max(80),
  treatment: z.string().trim().min(2).max(80),
  w1Grams: z.number().positive("Initial dry mass W1 must be greater than 0."),
  w2Grams: z.number().nonnegative("Treated dry mass W2 must be 0 or greater."),
  notes: z.string().trim().max(1000).optional().default(""),
});

export const submissionReviewSchema = z.object({
  submissionId: z.string().uuid("Invalid submission ID."),
  status: z.enum(["approved", "rejected", "pending"]),
  adminNotes: z.string().trim().max(600).optional().default(""),
});

export function validateUploadFile(file: File | null): string | null {
  if (!file) return null;
  if (file.size > MAX_UPLOAD_BYTES) {
    return "File exceeds the 10 MB maximum upload limit.";
  }
  if (
    !ALLOWED_UPLOAD_MIME_TYPES.includes(
      file.type as (typeof ALLOWED_UPLOAD_MIME_TYPES)[number]
    )
  ) {
    return "Unsupported file format. Upload PDF, PNG, JPG, or WEBP.";
  }
  return null;
}
