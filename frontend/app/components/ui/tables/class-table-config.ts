import type { SchoolClass } from "@/lib/mocks/mock-class-table-data";
import { createColumnHelper, type ColumnDef } from "@tanstack/react-table";

const columnHelper = createColumnHelper<SchoolClass>();

export const classTableColumns: ColumnDef<SchoolClass, any>[] = [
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
