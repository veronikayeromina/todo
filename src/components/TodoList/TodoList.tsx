import { memo } from "react";
import { TodoStatus, type TodoType } from "../../providers/TodoList/types";
import ArchivedTodo from "../ArchivedTodo/ArchivedTodo";
import Todo from "../Todo/Todo";
import { ClipboardList } from "lucide-react";

type PropsType = {
  todos: TodoType[];
};

function TodoList({ todos }: PropsType) {
  if (todos.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16 gap-4">
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-muted/50 text-muted-foreground/40">
          <ClipboardList className="size-7" />
        </div>
        <div className="text-center">
          <p className="text-sm font-medium text-muted-foreground">
            No tasks found
          </p>
          <p className="text-xs text-muted-foreground/60 mt-1">
            Try adjusting your search or filters
          </p>
        </div>
      </div>
    );
  }

  return (
    <ul className="flex flex-col gap-3 w-full">
      {todos.map(todo =>
        todo.status === TodoStatus.archived ? (
          <ArchivedTodo todo={todo} key={todo.id} />
        ) : (
          <Todo todo={todo} key={todo.id} />
        ),
      )}
    </ul>
  );
}

export default memo(TodoList);
