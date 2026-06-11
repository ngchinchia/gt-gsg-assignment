import { useLoaderData, useNavigate, useSearchParams } from "react-router";
import { EmptyDataState } from "@/components/ui/empty-data-state";
import { FormRenderer } from "@/components/ui/forms/form-renderer";
import { useForm } from "react-hook-form";
import {
  classSchema,
  type ClassForm,
} from "@/components/ui/forms/schemas/class-form-schema";
import { zodResolver } from "@hookform/resolvers/zod";
import { classFields } from "@/components/ui/forms/config/class-form-config";
import { useState } from "react";
import { DataCard } from "@/components/ui/tables/data-card";
import { FormLayout } from "@/components/ui/forms/form-layout";
import { fetchData, submitForm } from "@/lib/utils";
import type {
  AvailableTeacherApiResponse,
  ClassApiResponse,
} from "@/types/api";
import { classTableColumns } from "@/components/ui/tables/class-table-config";

export async function clientLoader() {
  const rawData = await fetchData<ClassApiResponse>("/api/classes");

  if (!rawData?.data) {
    return { classes: [] };
  }

  const classes = rawData.data.map((c, index) => ({
    id: String(index + 1),
    level: c.level,
    name: c.name,
    subject: c.subject,
    formTeacherName: c.formTeacher?.name || "NA",
  }));

  return { classes };
}

export default function ClassesPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const isFormActive = searchParams.get("view") === "create";
  const navigate = useNavigate();
  const { classes } = useLoaderData<typeof clientLoader>();
  const [dynamicFields, setDynamicFields] = useState(() =>
    classFields.map((field) =>
      field.name === "teacherEmail"
        ? { ...field, onFocus: handleTeacherSelectFocus }
        : field,
    ),
  );

  const form = useForm<ClassForm>({
    resolver: zodResolver(classSchema),
    defaultValues: {
      level: undefined,
      name: undefined,
      teacherEmail: undefined,
    },
  });

  async function handleTeacherSelectFocus() {
    const payload = await fetchData<AvailableTeacherApiResponse>(
      "/api/teachers?status=available",
    );

    if (!payload?.data) return;

    const teacherOptions = payload.data.map((t) => ({
      label: t.name,
      value: t.email,
    }));

    setDynamicFields((prev) =>
      prev.map((f) =>
        f.name === "teacherEmail" ? { ...f, options: teacherOptions } : f,
      ),
    );
  }

  async function onSubmit(data: ClassForm) {
    await submitForm({
      endpoint: "/api/classes",
      data,
      form,
      onSuccess: () => setSearchParams({}),
    });
  }

  if (isFormActive) {
    return (
      <FormLayout
        formId="class-form"
        submitButtonText="Add Class"
        isSubmitting={form.formState.isSubmitting}
        onBackClick={() => navigate(-1)}
      >
        <form id="class-form" onSubmit={form.handleSubmit(onSubmit)}>
          <FormRenderer
            fields={dynamicFields}
            register={form.register}
            control={form.control}
            errors={form.formState.errors}
          />
        </form>
      </FormLayout>
    );
  }

  if (classes.length > 0) {
    return <DataCard columns={classTableColumns} data={classes} />;
  }

  return (
    <EmptyDataState
      type="classes"
      buttonText="Add Class"
      onAction={() => setSearchParams({ view: "create" })}
    />
  );
}
