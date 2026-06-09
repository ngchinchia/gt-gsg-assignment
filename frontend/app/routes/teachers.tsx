import { DataTable } from "@/components/ui/data-table";
import { createColumnHelper } from "@tanstack/react-table";
import { useSearchParams } from "react-router";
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
import {
  teacherInfo,
  type Teacher,
} from "@/lib/features/mock-teacher-table-data";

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

export default function TeachersPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();
  const isFormActive = searchParams.get("view") === "create";
  const form = useForm<TeacherForm>({
    resolver: zodResolver(teacherSchema),
    defaultValues: {
      name: "",
      subject: "",
      email: "",
      workContactNumber: "",
    },
  });

  async function onSubmit(data: TeacherForm) {
    try {
      await new Promise((resolve) => setTimeout(resolve, 1000));
      console.log(data);
    } catch (error) {
      console.log(error);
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

  if (teacherInfo.length > 0)
    return (
      <Card
        className="w-full border-gray-100 shadow-[0_2px_6px_0_rgba(0,0,0,0.2)]"
     
      >
        <CardContent className="flex flex-col  p-8 text-left">
          <DataTable<Teacher, any> columns={columns} data={teacherInfo} />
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
