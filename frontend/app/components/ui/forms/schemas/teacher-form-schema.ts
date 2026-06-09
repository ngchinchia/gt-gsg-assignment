import { z } from "zod";

export const teacherSchema = z.object({
  name: z.string().min(1, "Name is required."),

  subject: z.string().min(1, "Subject is required."),

  email: z.email("This email address is invalid."),

  workContactNumber: z
    .string()
    .min(1, "Work contact number is required.")
    // Ensures exactly 8 digits, starts with 3, 6, 8, or 9, and contains absolutely NO spaces or symbols
    .regex(
      /^[3689]\d{7}$/, 
      "This work contact number is invalid."
    ),
});

export type TeacherForm = z.infer<typeof teacherSchema>;
