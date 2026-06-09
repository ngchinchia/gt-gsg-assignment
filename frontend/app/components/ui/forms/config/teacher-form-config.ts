import type { FormField } from "../types/shared-types";
import { SUBJECT_OPTIONS } from "./subject-options";
import type { TeacherForm } from "../schemas/teacher-form-schema";

export const teacherFields: FormField<TeacherForm>[] = [
  {
    type: "text",
    name: "name",
    label: "Name",
    placeholder: "Name",
  },

  {
    type: "select",
    name: "subject",
    label: "Subject",
    placeholder: "Select a subject",
    options: SUBJECT_OPTIONS,
  },

  {
    type: "text",
    name: "email",
    label: "Email Address",
    placeholder: "Email address",
  },

  {
    type: "text",
    name: "workContactNumber",
    label: "Work Contact Number",
    placeholder: "Work contact number",
  },
];