import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

interface EmptyStateProps {
  type: "classes" | "teachers";
  buttonText: string;
  onAction: () => void;
}

export function EmptyDataState({ type, buttonText, onAction }: EmptyStateProps) {
  return (
    <Card className="w-full border-gray-100 shadow-[0_2px_6px_0_rgba(0,0,0,0.2)]" role="status">
      <CardContent className="min-h-100 flex flex-col items-center justify-center p-8 text-center">
        <p className="text-lg font-bold mb-6">
          There are no existing {type} yet.
        </p>

        <Button
          onClick={onAction}
          className="cursor-pointer font-semibold group bg-nav-blue text-primary-foreground hover:bg-nav-blue/90 shadow-md transition-all active:scale-95
                     rounded-lg px-4 py-3 gap-2 h-auto"
        >
          <Plus className="w-4 h-4 stroke-[2.5px]" aria-hidden="true" />
          <span className="text-base">{buttonText}</span>
        </Button>
      </CardContent>
    </Card>
  );
}
