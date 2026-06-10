// shared-types.ts

import type { FieldValues, Path } from "react-hook-form";

export type SelectOption = {
  label: string;
  value: string;
};

export type InputFormField<T extends FieldValues> = {
  type: "text";
  name: Path<T>;
  label: string;
  placeholder?: string;
};

export type SelectFormField<T extends FieldValues> = {
  type: "select";
  name: Path<T>;
  label: string;
  placeholder?: string;
  options: SelectOption[];
  onFocus?: () => void;
};

export type FormField<T extends FieldValues> =
  | InputFormField<T>
  | SelectFormField<T>;