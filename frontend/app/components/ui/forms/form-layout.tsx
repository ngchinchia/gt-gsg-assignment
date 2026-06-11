import { type ReactNode } from "react";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "../card";

interface FormLayoutProps {
  formId: string;
  submitButtonText: string;
  isSubmitting: boolean;
  onBackClick: () => void;
  children: ReactNode;
}

export function FormLayout({
  formId,
  submitButtonText,
  isSubmitting,
  onBackClick,
  children,
}: FormLayoutProps) {
  return (
    <div className="space-y-4">
      <Card
        className="w-full border-gray-100 shadow-[0_2px_6px_0_rgba(0,0,0,0.2)]"
        role="status"
      >
        <CardContent className="max-w-2xl flex flex-col p-8 text-left">
          {children}
        </CardContent>
      </Card>

      <div className="mt-4 flex justify-end gap-4">
        <Button
          type="button"
          variant="outline"
          disabled={isSubmitting}
          onClick={onBackClick}
          className="flex cursor-pointer items-center text-nav-blue hover:text-nav-blue gap-2 py-3 px-4 rounded-lg border border-nav-blue"
        >
          <ArrowLeft className="h-4 w-4" color="#135BB4" />
          Back
        </Button>

        <Button
          type="submit"
          disabled={isSubmitting}
          form={formId}
          className="flex cursor-pointer items-center bg-nav-blue hover:bg-nav-blue/90 gap-2 py-3 px-4 rounded-lg border border-nav-blue"
        >
          {submitButtonText}
        </Button>
      </div>
    </div>
  );
}
