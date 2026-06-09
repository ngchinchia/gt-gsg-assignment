import type { Control, FieldError, FieldErrors, FieldValues, UseFormRegister } from "react-hook-form";
import SelectField from "./fields/select-field";
import InputTextField from "./fields/text-field";
import type { FormField } from "./types/shared-types";

type FormRendererProps<T extends FieldValues> = {
  fields: FormField<T>[];
  register: UseFormRegister<T>;
  control: Control<T>;
  errors: FieldErrors<T>;
};

export function FormRenderer<T extends FieldValues>({
  fields,
  register,
  control,
  errors,
}: FormRendererProps<T>) {
  return (
   <div className="flex flex-col gap-4 w-full max-w-4xl mx-auto py-2">
      {fields.map((field) => {
        if (field.type === "text") {
          return (
            <InputTextField
              key={field.name}
              field={field}
              register={register}
              error={errors[field.name] as FieldError | undefined}
            />
          );
        }

        return (
          <SelectField
            key={field.name}
            field={field}
            control={control}
            error={errors[field.name] as FieldError | undefined}
          />
        );
      })}
    </div>
  );
}