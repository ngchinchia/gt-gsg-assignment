import { z } from "zod";

export const ALLOWED_LEVELS = [
  "Primary 1",
  "Primary 2",
  "Primary 3",
  "Primary 4",
  "Primary 5",
  "Primary 6",
] as const;

export const classSchema = z.object({
  level: z.enum(ALLOWED_LEVELS, {
    message: "Level must be between Primary 1 and Primary 6.",
  }),

  name: z
    .string()
    .min(1, "Class name is required.")
    .regex(
      /^Class [1-6][A-Z]$/,
      "Class name must follow the a specific format. Example: 'Class 1A'",
    ),

  teacherEmail: z
    .string()
    .trim()
    .min(1, "Please select a form teacher.") 
});

export type ClassForm = z.infer<typeof classSchema>;
