import { type PropsWithChildren, useCallback, useMemo, useState } from "react";
import { TodoStateContext, TodoActionsContext } from "./context";
import type { TodoActionsType, TodoType } from "./types";
import { TodoStatus } from "./types";
import { generateDetailedTodos } from "@/generateTodos";

export function TodoListProvider({ children }: PropsWithChildren) {
  const [todos, setTodos] = useState<TodoType[]>(generateDetailedTodos);

  const addTodos: TodoActionsType["addTodos"] = useCallback(data => {
    setTodos(prev => [
      {
        ...data,
        id: crypto.randomUUID(),
        createdAt: new Date(),
        status: TodoStatus.todo,
        history: [],
      },
      ...prev,
    ]);
  }, []);

  const deleteTodos: TodoActionsType["deleteTodos"] = useCallback(id => {
    setTodos(prev => prev.filter(todo => todo.id !== id));
  }, []);

  const changeStatusTodo: TodoActionsType["changeStatusTodo"] = useCallback(
    (id, newStatus) => {
      setTodos(prev =>
        prev.map(todo => {
          if (todo.id !== id) return todo;

          return {
            ...todo,
            status: newStatus,
            history: [
              ...todo.history,
              {
                type: "changeStatusTodo",
                createdAt: Date.now(),
                oldStatus: todo.status,
                newStatus,
              },
            ],
          };
        }),
      );
    },
    [],
  );

  const changeTodo: TodoActionsType["changeTodo"] = useCallback(
    (id, name, description, users) => {
      setTodos(prev =>
        prev.map(todo => {
          if (todo.id !== id) return todo;

          return {
            ...todo,
            name,
            description,
            users,
            history: [
              ...todo.history,
              {
                type: "changeTodo",
                createdAt: Date.now(),
                oldData: {
                  name: todo.name,
                  description: todo.description,
                  users: todo.users,
                },
                newData: { name, description, users },
              },
            ],
          };
        }),
      );
    },
    [],
  );

  const actions = useMemo(
    () => ({ addTodos, deleteTodos, changeStatusTodo, changeTodo }),
    [addTodos, deleteTodos, changeStatusTodo, changeTodo],
  );

  return (
    <TodoStateContext.Provider value={todos}>
      <TodoActionsContext.Provider value={actions}>
        {children}
      </TodoActionsContext.Provider>
    </TodoStateContext.Provider>
  );
}
