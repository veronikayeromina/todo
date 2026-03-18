import { memo, useCallback, useState } from "react";
import type { TodoType } from "../../providers/TodoList/types";
import { useTodoActions } from "../../providers/TodoList/useTodos";
import TodoView from "./TodoView";
import TodoEdit from "./TodoEdit";

type PropsType = {
  todo: TodoType;
};

function Todo({ todo }: PropsType) {
  const { deleteTodos, changeStatusTodo, changeTodo } = useTodoActions();
  const [isEdit, setIsEdit] = useState(false);

  const handleEdit = useCallback(() => setIsEdit(true), []);
  const handleCancel = useCallback(() => setIsEdit(false), []);
  const handleDelete = useCallback(
    () => deleteTodos(todo.id),
    [deleteTodos, todo.id],
  );
  const handleStatusChange = useCallback(
    (status: TodoType["status"]) => changeStatusTodo(todo.id, status),
    [changeStatusTodo, todo.id],
  );
  const handleSave = useCallback(
    (name: string, description: string, users: TodoType["users"]) => {
      changeTodo(todo.id, name, description, users);
      setIsEdit(false);
    },
    [changeTodo, todo.id],
  );

  if (isEdit) {
    return (
      <TodoEdit
        todo={todo}
        onSave={handleSave}
        onCancel={handleCancel}
        onDelete={handleDelete}
        onStatusChange={handleStatusChange}
      />
    );
  }

  return (
    <TodoView
      todo={todo}
      onEdit={handleEdit}
      onDelete={handleDelete}
      onStatusChange={handleStatusChange}
    />
  );
}

export default memo(Todo);
