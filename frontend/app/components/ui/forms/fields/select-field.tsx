import { Controller } from "react-hook-form";
import type { Control, FieldError, FieldValues } from "react-hook-form";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import {
  Field,
  FieldContent,
  FieldError as UIFieldError,
  FieldLabel,
} from "@/components/ui/field";

import type { SelectFormField } from "../types/shared-types";
import { Link } from "react-router";
import React from "react";
import { Separator } from "../../separator";

type SelectFieldProps<T extends FieldValues> = {
  field: SelectFormField<T>;
  control: Control<T>;
  error?: FieldError;
};

export default function SelectField<T extends FieldValues>({
  field,
  control,
  error,
}: SelectFieldProps<T>) {
  return (
    <Field>
      <FieldLabel>{field.label}</FieldLabel>

      <FieldContent>
        <Controller
          name={field.name}
          control={control}
          render={({ field: controllerField }) => (
            <Select
              value={controllerField.value}
              onValueChange={controllerField.onChange}
                onOpenChange={(open) => {
                if (open && field.onFocus) {
                  field.onFocus(); 
                }
              }}
            >
              <SelectTrigger className="w-full">
                <SelectValue placeholder={field.placeholder} />
              </SelectTrigger>

              <SelectContent position="popper" className="mt-1">
                {field.options.length === 0 ? (
                  <div className="flex flex-col p-2 gap-1">
                    <p className="text-base select-none">
                      No existing teachers.
                    </p>

                    <Link
                      to="/teachers?view=create"
                      className=" text-base text-left text-link-purple "
                    >
                      Add a teacher
                    </Link>
                  </div>
                ) : (
                  field.options.map((option, index) => (
                    <React.Fragment key={option.value}>
                      <SelectItem value={option.value}>
                        {option.label}
                      </SelectItem>

                      {index < field.options.length - 1 && (
                        <Separator className="my-1" />
                      )}
                    </React.Fragment>
                  ))
                )}
              </SelectContent>
            </Select>
          )}
        />

        <UIFieldError errors={error ? [error] : []} />
      </FieldContent>
    </Field>
  );
}
