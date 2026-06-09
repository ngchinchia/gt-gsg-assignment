import { DataTable } from "@/components/ui/data-table";
import {
  classInfo,
  type SchoolClass,
} from "@/lib/features/mock-class-table-data";
import { createColumnHelper } from "@tanstack/react-table";
import { useNavigate, useSearchParams } from "react-router";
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

export default function ClassesPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const isFormActive = searchParams.get("view") === "create";
  const navigate = useNavigate();
  const form = useForm<ClassForm>({
    resolver: zodResolver(classSchema),
    defaultValues: {
      classLevel: "",
      className: "",
      formTeacher: "",
    },
  });

  async function onSubmit(data: ClassForm) {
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
                fields={classFields}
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
            className="flex cursor-pointer items-center text-nav-blue hover:text-nav-blue gap-2 py-3 px-4 rounded-lg border border-nav-blue"
          >
            <ArrowLeft className="h-4 w-4" color="#135BB4" />
            Back
          </Button>

          <Button
            type="submit"
            form="teacher-form"
            className="flex cursor-pointer items-center bg-nav-blue hover:bg-nav-blue/90 gap-2 py-3 px-4 rounded-lg border border-nav-blue"
          >
            Add Class
          </Button>
        </div>
      </div>
    );
  }

  if (classInfo.length > 0)
    return (
      <Card
        className="w-full border-gray-100 shadow-[0_2px_6px_0_rgba(0,0,0,0.2)]"
  
      >
        {" "}
        <CardContent className="flex flex-col  p-8 text-left">
          <DataTable<SchoolClass, any> columns={columns} data={classInfo} />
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
