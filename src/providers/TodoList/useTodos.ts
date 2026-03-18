import { use } from "react";
import { TodoStateContext, TodoActionsContext } from "./context";

export function useTodoState() {
  const state = use(TodoStateContext);

  if (state === undefined) {
    throw new Error("useTodoState must be used within TodoListProvider");
  }

  return state;
}

export function useTodoActions() {
  const actions = use(TodoActionsContext);

  if (actions === undefined) {
    throw new Error("useTodoActions must be used within TodoListProvider");
  }

  return actions;
}
