import { z } from "zod";
import {
  MAX_FILE_SIZE,
  MAX_IMAGE_SIZE,
  ACCEPTED_PDF_TYPES,
  ACCEPTED_IMAGE_TYPES,
} from "@/components/ui/constants";

export const UploadSchema = z.object({
  title: z.string().min(1, "Title is required"),
  author: z.string().min(1, "Author name is required"),
  persona: z.string().min(1, "Please select a voice"),
  pdfFile: z
    .any()
    .refine((f) => f instanceof File, "PDF file is required")
    .refine((f) => f?.size <= MAX_FILE_SIZE, "PDF must be under 50MB")
    .refine(
      (f) => ACCEPTED_PDF_TYPES.includes(f?.type),
      "Only PDF files are accepted"
    ),
  coverImage: z
    .any()
    .optional()
    .refine((f) => !f || f instanceof File, "Invalid file")
    .refine((f) => !f || f.size <= MAX_IMAGE_SIZE, "Image must be under 10MB")
    .refine(
      (f) => !f || ACCEPTED_IMAGE_TYPES.includes(f?.type),
      "Only JPEG, PNG, or WebP images are accepted"
    ),
});
