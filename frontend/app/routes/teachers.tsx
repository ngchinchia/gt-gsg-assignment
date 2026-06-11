import { useLoaderData, useSearchParams } from "react-router";
import { zodResolver } from "@hookform/resolvers/zod";
import { EmptyDataState } from "@/components/ui/empty-data-state";
import { useForm } from "react-hook-form";
import {
  teacherSchema,
  type TeacherForm,
} from "@/components/ui/forms/schemas/teacher-form-schema";
import { FormRenderer } from "@/components/ui/forms/form-renderer";
import { teacherFields } from "@/components/ui/forms/config/teacher-form-config";
import { useNavigate } from "react-router";
import { type Teacher } from "@/lib/mocks/mock-teacher-table-data";
import { DataCard } from "@/components/ui/tables/data-card";
import { FormLayout } from "@/components/ui/forms/form-layout";
import { fetchData, submitForm } from "@/lib/utils";
import type { TeacherApiResponse } from "@/types/api";
import { teacherTableColumns } from "@/components/ui/tables/teacher-table-config";

export async function clientLoader() {
  const rawData = await fetchData<TeacherApiResponse>("/api/teachers");

  const teacherArray = Array.isArray(rawData) ? rawData : rawData?.data;

  if (!teacherArray) {
    return { teachers: [] };
  }

  const teachers: Teacher[] = teacherArray.map((t, index) => ({
    id: String(t.id || index + 1),
    name: t.name,
    subject: t.subject,
    email: t.email,
    workContact: t.contactNumber,
  }));

  return { teachers };
}

export default function TeachersPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();
  const isFormActive = searchParams.get("view") === "create";
  const { teachers } = useLoaderData();

  const form = useForm<TeacherForm>({
    resolver: zodResolver(teacherSchema),
    defaultValues: {
      name: undefined,
      subject: undefined,
      email: undefined,
      contactNumber: undefined,
    },
  });

  async function onSubmit(data: TeacherForm) {
    await submitForm({
      endpoint: "/api/teachers",
      data,
      form,
      onSuccess: () => setSearchParams({}),
    });
  }

  if (isFormActive) {
    return (
      <FormLayout
        formId="teacher-form"
        submitButtonText="Submit"
        isSubmitting={form.formState.isSubmitting}
        onBackClick={() => navigate(-1)}
      >
        <form id="teacher-form" onSubmit={form.handleSubmit(onSubmit)}>
          <FormRenderer
            fields={teacherFields}
            register={form.register}
            control={form.control}
            errors={form.formState.errors}
          />
        </form>
      </FormLayout>
    );
  }

  if (teachers.length > 0) {
    return <DataCard columns={teacherTableColumns} data={teachers} />;
  }

  return (
    <EmptyDataState
      type="teachers"
      buttonText="Add Teacher"
      onAction={() => setSearchParams({ view: "create" })}
    />
  );
}
