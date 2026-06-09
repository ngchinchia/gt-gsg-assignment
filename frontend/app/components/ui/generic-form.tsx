type FieldType = "text" | "select";

export type FormField = {
  name: string;
  label: string;
  type: FieldType;
  placeholder?: string;
  options?: {
    label: string;
    value: string;
  }[];
};

type GenericFormProps = {
  title: string;
};

export function GenericForm({ title }: GenericFormProps) {
  return (
    <div className="space-y-6 rounded-md border p-6">
      <h2 className="text-lg font-semibold">{title}</h2>

      <form>
       
      </form>
    </div>
  );
}