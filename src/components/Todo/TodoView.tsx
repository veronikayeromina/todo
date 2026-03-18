import { memo } from "react";
import { type TodoType, usersMap } from "../../providers/TodoList/types";
import { Button } from "@/components/ui/button";
import UsersBadge from "../UsersBadge/UsersBadge";
import HistoryList from "./HistoryList";
import AlertDialogButton from "../AlertDialog/AlertDialog";
import StatusSelect from "./StatusSelect";
import TodoMeta from "./TodoMeta";
import { Pencil } from "lucide-react";

type PropsType = {
  todo: TodoType;
  onEdit: () => void;
  onDelete: () => void;
  onStatusChange: (status: TodoType["status"]) => void;
};

function TodoView({ todo, onEdit, onDelete, onStatusChange }: PropsType) {
  return (
    <li className="group rounded-xl border border-border/50 bg-card overflow-hidden transition-colors hover:border-border/80">
      <div className="flex items-start justify-between gap-4 px-5 pt-5 pb-0">
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-sm leading-snug truncate">
            {todo.name}
          </h3>
        </div>
        <StatusSelect status={todo.status} onStatusChange={onStatusChange} />
      </div>

      <div className="px-5 pt-2 pb-0">
        <p className="text-sm text-muted-foreground leading-relaxed line-clamp-3">
          {todo.description}
        </p>
      </div>

      <TodoMeta author={todo.author} createdAt={todo.createdAt} />

      <div className="px-5 pt-3">
        <div className="flex flex-wrap gap-1.5">
          {todo.users.map(userId => {
            const user = usersMap.get(userId);
            return user ? (
              <UsersBadge key={user.id} user={user} isActive />
            ) : null;
          })}
        </div>
      </div>

      <div className="mx-5 mt-4 h-px bg-gradient-to-r from-transparent via-border to-transparent" />

      <div className="flex items-center justify-between px-5 py-3">
        <Button
          size="sm"
          variant="ghost"
          onClick={onEdit}
          className="h-8 rounded-lg text-xs cursor-pointer gap-1.5 text-muted-foreground hover:text-foreground"
        >
          <Pencil className="size-3.5" />
          Edit
        </Button>
        <AlertDialogButton onDelete={onDelete} />
      </div>

      {todo.history.length > 0 && (
        <>
          <div className="mx-5 h-px bg-gradient-to-r from-transparent via-border to-transparent" />
          <div className="px-5 py-3">
            <HistoryList history={todo.history} />
          </div>
        </>
      )}
    </li>
  );
}

export default memo(TodoView);
