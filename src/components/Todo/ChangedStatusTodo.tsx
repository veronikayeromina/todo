import type { HistoryStatusType } from "@/providers/TodoList/types";
import { ArrowRight } from "lucide-react";

export type PropsType = HistoryStatusType;

function ChangedStatusTodo({ oldStatus, newStatus }: PropsType) {
  return (
    <div className="flex items-center gap-2 rounded-lg bg-muted/30 px-3 py-2 text-xs">
      <span className="font-medium text-muted-foreground">Status</span>
      <span className="rounded-md bg-muted px-1.5 py-0.5 text-muted-foreground">
        {oldStatus}
      </span>
      <ArrowRight className="size-3 text-muted-foreground/50" />
      <span className="rounded-md bg-primary/15 px-1.5 py-0.5 text-primary font-medium">
        {newStatus}
      </span>
    </div>
  );
}

export default ChangedStatusTodo;
