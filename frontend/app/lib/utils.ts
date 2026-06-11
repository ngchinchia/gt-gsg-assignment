import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import type { FieldValues, UseFormReturn } from "react-hook-form";
import { handleError } from "@/lib/error-handler";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface SubmitOptions<T extends FieldValues> {
  endpoint: string;
  data: T;
  form: UseFormReturn<T, any, any>;
  onSuccess: () => void;
}

export async function submitForm<T extends FieldValues>({
  endpoint,
  data,
  form,
  onSuccess,
}: SubmitOptions<T>) {
  try {
    const baseUrl = import.meta.env.VITE_API_URL || "";

    const response = await fetch(`${baseUrl}${endpoint}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      await handleError(response);
      return;
    }

    form.reset();
    onSuccess();
  } catch (error) {
    const errorObject =
      error instanceof Error ? error : new Error("Unknown error occurred");
    await handleError(errorObject);
  }
}

export async function fetchData<T>(endpoint: string): Promise<T | null> {
  try {
    const baseUrl = import.meta.env.VITE_API_URL || "";
    const response = await fetch(`${baseUrl}${endpoint}`);

    if (!response.ok) {
      await handleError(response);
      return null;
    }

    return await response.json();
  } catch (error) {
    const errorObject = error instanceof Error ? error : new Error("Unknown error occurred");
    await handleError(errorObject);
    return null;
  }
}

