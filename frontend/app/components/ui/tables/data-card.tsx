import { Card, CardContent } from "@/components/ui/card";
import { DataTable } from "./data-table";
import type { ColumnDef } from "@tanstack/react-table";

interface DataCardProps<TData, TValue> {
  columns: ColumnDef<TData, TValue>[];
  data: TData[];
}

export function DataCard<TData, TValue>({ columns, data }: DataCardProps<TData, TValue>) {
  return (
    <Card className="w-full border-gray-100 shadow-[0_2px_6px_0_rgba(0,0,0,0.2)]">
      <CardContent className="flex flex-col p-8 text-left">
        <DataTable columns={columns} data={data} />
      </CardContent>
    </Card>
  );
}
