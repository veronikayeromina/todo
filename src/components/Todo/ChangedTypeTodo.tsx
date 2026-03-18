import type { HistoryChangeType } from "@/providers/TodoList/types";
import { ArrowRight } from "lucide-react";

export type PropsType = HistoryChangeType;

function ChangedTypeTodo({ oldData, newData }: PropsType) {
  const nameChanged = oldData.name !== newData.name;
  const descChanged = oldData.description !== newData.description;
  const usersChanged =
    oldData.users.length !== newData.users.length ||
    oldData.users.some((user, index) => user !== newData.users[index]);

  return (
    <div className="flex flex-col gap-1.5 rounded-lg bg-muted/30 px-3 py-2 text-xs">
      <span className="font-medium text-muted-foreground mb-0.5">
        Task edited
      </span>

      {nameChanged && (
        <div className="flex items-center gap-2">
          <span className="text-muted-foreground/70 w-16 shrink-0">Name</span>
          <span className="rounded-md bg-muted px-1.5 py-0.5 text-muted-foreground truncate max-w-[140px]">
            {oldData.name}
          </span>
          <ArrowRight className="size-3 text-muted-foreground/50 shrink-0" />
          <span className="rounded-md bg-primary/15 px-1.5 py-0.5 text-primary font-medium truncate max-w-[140px]">
            {newData.name}
          </span>
        </div>
      )}

      {descChanged && (
        <div className="flex items-center gap-2">
          <span className="text-muted-foreground/70 w-16 shrink-0">Desc</span>
          <span className="rounded-md bg-muted px-1.5 py-0.5 text-muted-foreground truncate max-w-[140px]">
            {oldData.description.slice(0, 30)}
            {oldData.description.length > 30 && "..."}
          </span>
          <ArrowRight className="size-3 text-muted-foreground/50 shrink-0" />
          <span className="rounded-md bg-primary/15 px-1.5 py-0.5 text-primary font-medium truncate max-w-[140px]">
            {newData.description.slice(0, 30)}
            {newData.description.length > 30 && "..."}
          </span>
        </div>
      )}

      {usersChanged && (
        <div className="flex items-center gap-2">
          <span className="text-muted-foreground/70 w-16 shrink-0">Users</span>
          <span className="rounded-md bg-muted px-1.5 py-0.5 text-muted-foreground">
            {oldData.users.length} assigned
          </span>
          <ArrowRight className="size-3 text-muted-foreground/50 shrink-0" />
          <span className="rounded-md bg-primary/15 px-1.5 py-0.5 text-primary font-medium">
            {newData.users.length} assigned
          </span>
        </div>
      )}
    </div>
  );
}

export default ChangedTypeTodo;
