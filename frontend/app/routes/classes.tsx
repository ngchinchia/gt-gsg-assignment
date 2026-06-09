import { DataTable } from "@/components/ui/data-table";
import { classInfo, type SchoolClass } from "@/lib/features/mock-classes-data";
import { createColumnHelper } from "@tanstack/react-table";
import { useSearchParams } from "react-router";
import { GenericForm, type FormField } from "@/components/ui/generic-form";
import { EmptyDataState } from "@/components/ui/empty-data-state";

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

  // 1. If URL contains ?view=create, swap view to show the form
  if (isFormActive) {
    return <GenericForm title="Class Form" />;
  }

  if (classInfo.length > 0)
    return <DataTable<SchoolClass, any> columns={columns} data={classInfo} />;
  return (
    <EmptyDataState
      type="classes"
      buttonText="Add Class"
      onAction={() => setSearchParams({ view: "create" })}
    />
  );
}
