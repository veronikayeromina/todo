import { memo, useCallback } from "react";
import { Archive } from "lucide-react";
import { type TodoType, usersMap } from "../../providers/TodoList/types";
import { useTodoActions } from "../../providers/TodoList/useTodos";
import UsersBadge from "../UsersBadge/UsersBadge";
import AlertDialogButton from "../AlertDialog/AlertDialog";
import StatusSelect from "../Todo/StatusSelect";
import TodoMeta from "../Todo/TodoMeta";

type PropsType = {
  todo: TodoType;
};

function ArchivedTodo({ todo }: PropsType) {
  const { deleteTodos, changeStatusTodo } = useTodoActions();

  const handleDelete = useCallback(
    () => deleteTodos(todo.id),
    [deleteTodos, todo.id],
  );

  const handleStatusChange = useCallback(
    (status: TodoType["status"]) => changeStatusTodo(todo.id, status),
    [changeStatusTodo, todo.id],
  );

  return (
    <li className="rounded-xl border border-border/30 bg-card/50 overflow-hidden opacity-70 hover:opacity-90 transition-opacity">
      <div className="flex items-start justify-between gap-4 px-5 pt-5 pb-0">
        <div className="flex items-center gap-2 min-w-0">
          <Archive className="size-3.5 text-muted-foreground/50 shrink-0" />
          <h3 className="font-semibold text-sm leading-snug truncate text-muted-foreground">
            {todo.name}
          </h3>
        </div>
        <StatusSelect
          status={todo.status}
          onStatusChange={handleStatusChange}
        />
      </div>

      <p className="px-5 pt-2 text-sm text-muted-foreground/60 leading-relaxed line-clamp-2">
        {todo.description}
      </p>

      <TodoMeta
        author={todo.author}
        createdAt={todo.createdAt}
        className="text-muted-foreground/50"
      />

      {todo.users.length > 0 && (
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
      )}

      <div className="mx-5 mt-4 h-px bg-gradient-to-r from-transparent via-border to-transparent" />
      <div className="flex items-center justify-end px-5 py-3">
        <AlertDialogButton onDelete={handleDelete} />
      </div>
    </li>
  );
}

export default memo(ArchivedTodo);
