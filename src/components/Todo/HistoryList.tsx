import { useState } from "react";
import type { TodoType } from "@/providers/TodoList/types";
import ChangedTypeTodo from "./ChangedTypeTodo";
import ChangedStatusTodo from "./ChangedStatusTodo";
import { ChevronDown, History } from "lucide-react";

export type PropsType = Pick<TodoType, "history">;

function HistoryList({ history }: PropsType) {
  const [isOpen, setIsOpen] = useState(false);

  if (history.length === 0) return null;

  return (
    <div className="w-full">
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 text-xs text-muted-foreground/70 hover:text-muted-foreground transition-colors cursor-pointer"
      >
        <History className="size-3" />
        <span className="font-medium">
          {history.length} change{history.length !== 1 && "s"}
        </span>
        <ChevronDown
          className={`size-3 transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
        />
      </button>

      {isOpen && (
        <div className="mt-3 flex flex-col gap-2">
          {history.map((item, index) => {
            switch (item.type) {
              case "changeTodo":
                return <ChangedTypeTodo {...item} key={index} />;
              case "changeStatusTodo":
                return <ChangedStatusTodo {...item} key={index} />;
              default:
                return null;
            }
          })}
        </div>
      )}
    </div>
  );
}

export default HistoryList;
