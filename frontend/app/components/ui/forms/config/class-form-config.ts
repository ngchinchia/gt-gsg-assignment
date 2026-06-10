import type { ClassForm } from "../schemas/class-form-schema";
import type { FormField } from "../types/shared-types";
import { CLASS_LEVEL_OPTIONS } from "./class-level-options";
import { TEACHER_OPTIONS } from "./teacher-options";

export const classFields: FormField<ClassForm>[] = [
  {
    type: "select",
    name: "level",
    label: "Class Level",
    placeholder: "Select a level",
    options: CLASS_LEVEL_OPTIONS,
  },

  {
    type: "text",
    name: "name",
    label: "Class Name",
    placeholder: "Class Name",
  },

  {
    type: "select",
    name: "teacherEmail",
    label: "Form Teacher",
    placeholder: "Assign a form teacher",
    options: TEACHER_OPTIONS,
  },
];

