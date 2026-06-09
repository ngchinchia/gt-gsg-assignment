// app/components/EmptyState.tsx
import { Plus, School, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty";

interface EmptyStateProps {
  type: "classes" | "teachers";
  buttonText: string;
  onAction: () => void;
}

export function EmptyDataState({
  type,
  buttonText,
  onAction,
}: EmptyStateProps) {
  const TopIcon = type === "classes" ? School : Users;

  return (
    <Card
      className="w-full border-gray-100 shadow-[0_2px_6px_0_rgba(0,0,0,0.2)]"
      role="status"
    >
      <CardContent className="min-h-100 flex flex-col items-center justify-center p-8 text-center">
        <Empty className="flex flex-col items-center">
          <EmptyHeader className="flex flex-col items-center">
            <EmptyDescription className="text-lg text-black font-extrabold">
              There are no existing {type} yet.
            </EmptyDescription>
          </EmptyHeader>

          <EmptyContent>
            <Button
              onClick={onAction}
              className="cursor-pointer font-semibold group bg-nav-blue text-primary-foreground hover:bg-nav-blue/90 shadow-md transition-all active:scale-95
                         rounded-lg px-4 py-3 gap-2 h-auto"
            >
              <Plus className="w-4 h-4 stroke-[2.5px]" aria-hidden="true" />
              <span className="text-base">{buttonText}</span>
            </Button>
          </EmptyContent>
        </Empty>
      </CardContent>
    </Card>
  );
}
