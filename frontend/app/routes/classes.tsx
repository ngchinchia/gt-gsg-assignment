import { DataTable } from "@/components/ui/data-table";
import { type SchoolClass } from "@/lib/mocks/mock-class-table-data";
import { createColumnHelper } from "@tanstack/react-table";
import { useLoaderData, useNavigate, useSearchParams } from "react-router";
import { EmptyDataState } from "@/components/ui/empty-data-state";
import { Card, CardContent } from "@/components/ui/card";
import { FormRenderer } from "@/components/ui/forms/form-renderer";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import { useForm } from "react-hook-form";
import {
  classSchema,
  type ClassForm,
} from "@/components/ui/forms/schemas/class-form-schema";
import { zodResolver } from "@hookform/resolvers/zod";
import { classFields } from "@/components/ui/forms/config/class-form-config";
import { useState } from "react";
import { toast } from "sonner";
import { handleError } from "@/lib/error-handler";

const columnHelper = createColumnHelper<SchoolClass>();

const columns = [
  columnHelper.display({
    id: "index",
    header: "#",
    cell: (info) => info.row.index + 1,
  }),
  columnHelper.accessor("level", {
    header: "Class Level",
  }),
  columnHelper.accessor("name", {
    header: "Class Name",
  }),
  columnHelper.accessor("formTeacherName", {
    header: "Form Teacher",
  }),
];

export async function clientLoader() {
  const apiUrl = import.meta.env.VITE_API_URL || "";

  try {
    const response = await fetch(`${apiUrl}/api/classes`);

    if (!response.ok) {
      await handleError(response);
      return { classes: [] };
    }

    const rawData = await response.json();
    const classes = (rawData?.data || []).map((c: any, index: number) => ({
      id: index + 1,
      level: c.level,
      name: c.name,
      subject: c.subject,
      formTeacherName: c.formTeacher?.name || "NA",
    }));

    return { classes };
  } catch (error) {
    if (error instanceof Error) {
      await handleError(error);
    } else {
      await handleError(new Error("Unknown error occurred"));
    }
    return { classes: [] };
  }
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
    try {
      const apiUrl = import.meta.env.VITE_API_URL || "";

      const response = await fetch(`${apiUrl}/api/teachers?status=available`);

      if (!response.ok) {
        await handleError(response);
        return;
      }

      const payload = await response.json();
      const availableTeachers = payload.data || [];

      const teacherOptions = availableTeachers.map(
        (t: { name: string; email: string }) => ({
          label: t.name,
          value: t.email,
        }),
      );

      setDynamicFields((prevFields) =>
        prevFields.map((field) =>
          field.name === "teacherEmail"
            ? { ...field, options: teacherOptions }
            : field,
        ),
      );
    } catch (error) {
      if (error instanceof Error) {
        await handleError(error);
      } else {
        await handleError(new Error("Unknown error occurred"));
      }
    }
  }

  async function onSubmit(data: ClassForm) {
    try {
      const apiUrl = import.meta.env.VITE_API_URL || "";

      const response = await fetch(`${apiUrl}/api/classes`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        await handleError(response);
        return;
      }

      form.reset();
      setSearchParams({});
      navigate(".", { replace: true });
    } catch (error) {
      if (error instanceof Error) {
        await handleError(error);
      } else {
        await handleError(new Error("Unknown error occurred"));
      }
    }
  }

  if (isFormActive) {
    return (
      <div className="space-y-4">
        <form onSubmit={form.handleSubmit(onSubmit)}>
          {form.formState.errors.root && (
            <p className="text-sm font-medium text-red-500 mb-2">
              {form.formState.errors.root.message}
            </p>
          )}

          <Card
            className="w-full border-gray-100 shadow-[0_2px_6px_0_rgba(0,0,0,0.2)]"
            role="status"
          >
            <CardContent className="max-w-2xl flex flex-col p-8 text-left">
              <FormRenderer
                fields={dynamicFields}
                register={form.register}
                control={form.control}
                errors={form.formState.errors}
              />
            </CardContent>
          </Card>

          <div className="mt-4 flex justify-end gap-4">
            <Button
              type="button"
              variant="outline"
              onClick={() => navigate(-1)}
              className="flex cursor-pointer items-center text-nav-blue hover:text-nav-blue gap-2 py-3 px-4 rounded-lg border border-nav-blue"
            >
              <ArrowLeft className="h-4 w-4" color="#135BB4" />
              Back
            </Button>

            <Button
              type="submit"
              className="flex cursor-pointer items-center bg-nav-blue hover:bg-nav-blue/90 gap-2 py-3 px-4 rounded-lg border border-nav-blue"
            >
              Add Class
            </Button>
          </div>
        </form>
      </div>
    );
  }

  if (classes.length > 0)
    return (
      <Card className="w-full border-gray-100 shadow-[0_2px_6px_0_rgba(0,0,0,0.2)]">
        <CardContent className="flex flex-col p-8 text-left">
          <DataTable<SchoolClass, any> columns={columns} data={classes} />
        </CardContent>
      </Card>
    );

  return (
    <EmptyDataState
      type="classes"
      buttonText="Add Class"
      onAction={() => setSearchParams({ view: "create" })}
    />
  );
}
