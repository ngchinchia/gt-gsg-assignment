import type { ClassForm } from "../schemas/class-form-schema";
import type { FormField } from "../types/shared-types";
import { CLASS_LEVEL_OPTIONS } from "./class-level-options";
import { TEACHER_OPTIONS } from "./teacher-options";

export const classFields: FormField<ClassForm>[] = [
  {
    type: "select",
    name: "classLevel",
    label: "Class Level",
    placeholder: "Select a level",
    options: CLASS_LEVEL_OPTIONS,
  },

  {
    type: "text",
    name: "className",
    label: "Class Name",
    placeholder: "Class Name",
  },

  {
    type: "select",
    name: "formTeacher",
    label: "Form Teacher",
    placeholder: "Assign a form teacher",
    options: TEACHER_OPTIONS,
  },
];