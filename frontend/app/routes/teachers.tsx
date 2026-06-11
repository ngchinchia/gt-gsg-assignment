import { DataTable } from "@/components/ui/data-table";
import { createColumnHelper } from "@tanstack/react-table";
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
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router";
import { teacherInfo, type Teacher } from "@/lib/mocks/mock-teacher-table-data";
import { toast } from "sonner";
import { handleError } from "@/lib/error-handler";

const columnHelper = createColumnHelper<Teacher>();

const columns = [
  columnHelper.display({
    id: "index",
    header: "#",
    cell: (info) => info.row.index + 1,
  }),

  columnHelper.accessor("name", {
    header: "Name",
  }),

  columnHelper.accessor("subject", {
    header: "Subject",
  }),

  columnHelper.accessor("email", {
    header: "Email",
  }),

  columnHelper.accessor("workContact", {
    header: "Work Contact",
  }),
];

export async function clientLoader() {
  const apiUrl = import.meta.env.VITE_API_URL || "";

  try {
    const response = await fetch(`${apiUrl}/api/teachers`);

    if (!response.ok) {
      await handleError(response);
      return { teachers: [] };
    }

    const rawData = await response.json();
    const teacherArray = Array.isArray(rawData) ? rawData : rawData?.data || [];

    const teachers = teacherArray.map((t: any, index: number) => ({
      id: t.id || index + 1,
      name: t.name,
      subject: t.subject,
      email: t.email,
      workContact: t.contactNumber,
    }));

    return { teachers };
  } catch (error) {
    if (error instanceof Error) {
      await handleError(error);
    } else {
      await handleError(new Error("Unknown error occurred"));
    }

    return { teachers: [] };
  }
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
    try {
      const apiUrl = import.meta.env.VITE_API_URL || "";

      const response = await fetch(`${apiUrl}/api/teachers`, {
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
        <Card
          className="w-full border-gray-100 shadow-[0_2px_6px_0_rgba(0,0,0,0.2)]"
          role="status"
        >
          <CardContent className=" max-w-2xl flex flex-col  p-8 text-left">
            <form id="teacher-form" onSubmit={form.handleSubmit(onSubmit)}>
              <FormRenderer
                fields={teacherFields}
                register={form.register}
                control={form.control}
                errors={form.formState.errors}
              />
            </form>
          </CardContent>
        </Card>
        <div className="mt-4 flex justify-end-safe gap-4">
          <Button
            type="button"
            variant="outline"
            onClick={() => navigate(-1)}
            className="flex cursor-pointer items-center text-nav-blue hover:text-nav-blue gap-2 py-3 px-4 rounded-lg border"
          >
            <ArrowLeft className="h-4 w-4" color="#135BB4" />
            Back
          </Button>

          <Button
            type="submit"
            form="teacher-form"
            className="flex cursor-pointer items-center bg-nav-blue hover:bg-nav-blue/90 gap-2 py-3 px-4 rounded-lg border border-nav-blue"
          >
            Submit
          </Button>
        </div>
      </div>
    );
  }

  if (teachers.length > 0)
    return (
      <Card className="w-full border-gray-100 shadow-[0_2px_6px_0_rgba(0,0,0,0.2)]">
        <CardContent className="flex flex-col  p-8 text-left">
          <DataTable<Teacher, any> columns={columns} data={teachers} />
        </CardContent>
      </Card>
    );

  return (
    <EmptyDataState
      type="teachers"
      buttonText="Add Teacher"
      onAction={() => setSearchParams({ view: "create" })}
    />
  );
}
