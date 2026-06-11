import type { Teacher } from "@/lib/mocks/mock-teacher-table-data";
import { createColumnHelper, type ColumnDef } from "@tanstack/react-table";

export const columnHelper = createColumnHelper<Teacher>();

export const teacherTableColumns: ColumnDef<Teacher, any>[] = [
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