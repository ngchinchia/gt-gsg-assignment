import { z } from "zod";

export const classSchema = z.object({
  classLevel: z.string().min(1, "Please select a class level."),

  className: z
    .string()
    .min(1, "Class name is required.")
    .regex(
      /^Class [1-6][A-Z]$/,
      "Class name must follow the a specific format. Example: 'Class 1A'",
    ),

  formTeacher: z.string().min(1, "Please assign a form teacher."),
});

export type ClassForm = z.infer<typeof classSchema>;
