import type { SchoolClass } from "@/lib/mocks/mock-class-table-data";
import type { Teacher } from "@/lib/mocks/mock-teacher-table-data";

export interface BackendTeacherRow {
  id?: string | number;
  name: string;
  subject: Teacher["subject"]; 
  email: string;
  contactNumber: string;
}

export interface TeacherApiResponse {
  data: BackendTeacherRow[];
}

export interface BackendClass {
  level: SchoolClass["level"];
  name: string;
  subject: string;
  formTeacher?: {
    name: string;
  };
}

export interface ClassApiResponse {
  data: BackendClass[];
}

export interface BackendTeacher {
  name: string;
  email: string;
}

export interface AvailableTeacherApiResponse {
  data: BackendTeacher[];
}
