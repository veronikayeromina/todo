import { createContext } from "react";
import type { TodoActionsType, TodoType } from "./types";

export const TodoStateContext = createContext<TodoType[] | undefined>(
  undefined,
);

export const TodoActionsContext = createContext<TodoActionsType | undefined>(
  undefined,
);
