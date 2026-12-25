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

export const ALLOWED_UPLOAD_EXTENSIONS_BY_MIME: Record<
  (typeof ALLOWED_UPLOAD_MIME_TYPES)[number],
  readonly string[]
> = {
  "application/pdf": [".pdf"],
  "image/png": [".png"],
  "image/jpeg": [".jpg", ".jpeg"],
  "image/webp": [".webp"],
};

export const MAX_UPLOAD_BYTES = 10 * 1024 * 1024; // 10 MB

const INTERNAL_ORIGIN_SENTINEL = "https://internal.invalid";
const CONTROL_CHAR_REGEX = /[\u0000-\u001f\u007f]/;
const YOUTUBE_VIDEO_ID_REGEX = /^[a-zA-Z0-9_-]{11}$/;

/**
 * Validates and normalizes an internal redirect target path, rejecting
 * protocol-relative URLs, backslash normalization bypasses, control chars,
 * and cross-origin schemes.
 */
export function sanitizeInternalPath(
  rawPath: string | null | undefined,
  fallback = "/virtual-lab"
): string {
  if (!rawPath) return fallback;
  const candidate = rawPath.trim();
  if (
    !candidate.startsWith("/") ||
    candidate.startsWith("//") ||
    candidate.includes("\\") ||
    CONTROL_CHAR_REGEX.test(candidate)
  ) {
    return fallback;
  }

  let decodedPrefix = candidate;
  try {
    decodedPrefix = decodeURIComponent(candidate.split(/[?#]/, 1)[0]);
  } catch {
    return fallback;
  }
  if (
    !decodedPrefix.startsWith("/") ||
    decodedPrefix.startsWith("//") ||
    decodedPrefix.includes("\\") ||
    CONTROL_CHAR_REGEX.test(decodedPrefix)
  ) {
    return fallback;
  }

  try {
    const resolved = new URL(candidate, INTERNAL_ORIGIN_SENTINEL);
    if (
      resolved.origin !== INTERNAL_ORIGIN_SENTINEL ||
      !resolved.pathname.startsWith("/") ||
      resolved.pathname.startsWith("//")
    ) {
      return fallback;
    }
    return `${resolved.pathname}${resolved.search}${resolved.hash}`;
  } catch {
    return fallback;
  }
}

export function isValidYoutubeVideoId(videoId: string): boolean {
  return YOUTUBE_VIDEO_ID_REGEX.test(videoId);
}

export function isSafeHttpUrl(rawUrl: string): boolean {
  try {
    const parsed = new URL(rawUrl);
    if (parsed.protocol === "https:") return true;
    return (
      parsed.protocol === "http:" &&
      process.env.NODE_ENV !== "production" &&
      (parsed.hostname === "localhost" || parsed.hostname === "127.0.0.1")
    );
  } catch {
    return false;
  }
}

export function sanitizeUploadFileName(fileName: string): string {
  const sanitized = fileName
    .replace(/[^a-zA-Z0-9._-]/g, "_")
    .replace(/\.{2,}/g, ".")
    .replace(/^\.+/, "")
    .slice(-120);
  return sanitized.length > 0 ? sanitized : "upload.bin";
}

export function isSafeStoragePath(path: string | null | undefined): path is string {
  return (
    typeof path === "string" &&
    path.length > 0 &&
    path.length <= 300 &&
    !path.startsWith("/") &&
    !path.includes("..") &&
    !path.includes("\\") &&
    !CONTROL_CHAR_REGEX.test(path)
  );
}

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
  w1Grams: z
    .number()
    .finite("Initial dry mass W1 must be finite.")
    .positive("Initial dry mass W1 must be greater than 0.")
    .max(100000, "Initial dry mass W1 is out of range."),
  w2Grams: z
    .number()
    .finite("Treated dry mass W2 must be finite.")
    .nonnegative("Treated dry mass W2 must be 0 or greater.")
    .max(100000, "Treated dry mass W2 is out of range."),
  notes: z.string().trim().max(1000).optional().default(""),
});

export const submissionReviewSchema = z.object({
  submissionId: z.string().uuid("Invalid submission ID."),
  status: z.enum(["approved", "rejected", "pending"]),
  adminNotes: z.string().trim().max(600).optional().default(""),
});

export function validateUploadFile(file: File | null): string | null {
  if (!file) return null;
  if (file.size <= 0) {
    return "Uploaded file cannot be empty.";
  }
  if (file.size > MAX_UPLOAD_BYTES) {
    return "File exceeds the 10 MB maximum upload limit.";
  }
  const mime = file.type as (typeof ALLOWED_UPLOAD_MIME_TYPES)[number];
  if (!ALLOWED_UPLOAD_MIME_TYPES.includes(mime)) {
    return "Unsupported file format. Upload PDF, PNG, JPG, or WEBP.";
  }
  const lowerName = file.name.trim().toLowerCase();
  const allowedExtensions = ALLOWED_UPLOAD_EXTENSIONS_BY_MIME[mime];
  if (!allowedExtensions.some((ext) => lowerName.endsWith(ext))) {
    return "File extension does not match the detected file format.";
  }
  return null;
}

/**
 * Inspects file header magic bytes to reject spoofed extensions/MIME types
 * before uploading to Supabase Storage.
 */
export async function verifyFileMagicBytes(file: File): Promise<string | null> {
  const header = new Uint8Array(await file.slice(0, 12).arrayBuffer());
  const mime = file.type as (typeof ALLOWED_UPLOAD_MIME_TYPES)[number];

  switch (mime) {
    case "application/pdf": {
      const isPdf =
        header.length >= 5 &&
        header[0] === 0x25 && // %
        header[1] === 0x50 && // P
        header[2] === 0x44 && // D
        header[3] === 0x46 && // F
        header[4] === 0x2d; // -
      return isPdf ? null : "File content is not a valid PDF document.";
    }
    case "image/png": {
      const isPng =
        header.length >= 8 &&
        header[0] === 0x89 &&
        header[1] === 0x50 &&
        header[2] === 0x4e &&
        header[3] === 0x47 &&
        header[4] === 0x0d &&
        header[5] === 0x0a &&
        header[6] === 0x1a &&
        header[7] === 0x0a;
      return isPng ? null : "File content is not a valid PNG image.";
    }
    case "image/jpeg": {
      const isJpeg =
        header.length >= 3 &&
        header[0] === 0xff &&
        header[1] === 0xd8 &&
        header[2] === 0xff;
      return isJpeg ? null : "File content is not a valid JPEG image.";
    }
    case "image/webp": {
      const isWebp =
        header.length >= 12 &&
        header[0] === 0x52 && // R
        header[1] === 0x49 && // I
        header[2] === 0x46 && // F
        header[3] === 0x46 && // F
        header[8] === 0x57 && // W
        header[9] === 0x45 && // E
        header[10] === 0x42 && // B
        header[11] === 0x50; // P
      return isWebp ? null : "File content is not a valid WEBP image.";
    }
    default:
      return "Unsupported file format. Upload PDF, PNG, JPG, or WEBP.";
  }
}
