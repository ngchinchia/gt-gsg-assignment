import {
  Field,
  FieldContent,
  FieldError,
  FieldLabel,
} from "@/components/ui/field";

import type {
  FieldError as RHFFieldError,
  FieldValues,
  UseFormRegister,
} from "react-hook-form";

import { Input } from "@/components/ui/input";
import type { InputFormField } from "../types/shared-types";
import { cn } from "@/lib/utils";

type InputTextFieldProps<T extends FieldValues> = {
  field: InputFormField<T>;
  register: UseFormRegister<T>;
  error?: RHFFieldError;
};

export default function InputTextField<T extends FieldValues>({
  field,
  register,
  error,
}: InputTextFieldProps<T>) {
  return (
    <Field>
      <FieldLabel htmlFor={field.name}>
        {field.label}
      </FieldLabel>

      <FieldContent>
        <Input
           className={cn(
            error 
              ? "border-destructive focus-visible:ring-destructive" 
              : ""
          )}
          type={field.type}
          id={field.name}
          placeholder={field.placeholder}
          {...register(field.name)}
        />

        <FieldError errors={error ? [error] : []} />
      </FieldContent>
    </Field>
  );
}