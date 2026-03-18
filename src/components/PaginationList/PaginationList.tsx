import { useCallback, useDeferredValue, useMemo, useState } from "react";
import { PaginationDemo } from "../Pagination";
import TodoList from "../TodoList/TodoList";
import { useTodoState } from "@/providers/TodoList/useTodos";
import { Input } from "../ui/input";
import {
  TodoStatusValue,
  type TodoStatusType,
} from "@/providers/TodoList/types";
import { ListChecks, Search, X } from "lucide-react";

const PAGE_SIZE = 10;
const MIN_PAGE = 1;

const STATUS_META: Record<string, { label: string; dot: string }> = {
  all: { label: "All", dot: "bg-foreground/50" },
  todo: { label: "Todo", dot: "bg-sky-400" },
  "in-progress": { label: "In Progress", dot: "bg-amber-400" },
  canceled: { label: "Canceled", dot: "bg-red-400" },
  archived: { label: "Archived", dot: "bg-muted-foreground/50" },
};

function PaginationList() {
  const [currentPage, setCurrentPage] = useState(MIN_PAGE);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<TodoStatusType | "all">(
    "all",
  );

  const state = useTodoState();

  const filteredTodos = useMemo(() => {
    const query = search.toLowerCase();

    return state.filter(item => {
      const matchesSearch =
        !query ||
        item.name.toLowerCase().includes(query) ||
        item.description.toLowerCase().includes(query);
      const matchesStatus =
        statusFilter === "all" || item.status === statusFilter;
      return matchesSearch && matchesStatus;
    });
  }, [state, search, statusFilter]);

  const deferredTodos = useDeferredValue(filteredTodos);

  const quantityPage = Math.ceil(deferredTodos.length / PAGE_SIZE);
  const lastTodoIndex = currentPage * PAGE_SIZE;
  const firstTodoIndex = lastTodoIndex - PAGE_SIZE;
  const slicedTodos = deferredTodos.slice(firstTodoIndex, lastTodoIndex);

  const onChangeCurrentPage = useCallback(
    (pageNumber: number) => {
      setCurrentPage(Math.max(Math.min(pageNumber, quantityPage), MIN_PAGE));
    },
    [quantityPage],
  );

  const clickNextPage = useCallback(() => {
    setCurrentPage(prev =>
      Math.max(Math.min(prev + 1, quantityPage), MIN_PAGE),
    );
  }, [quantityPage]);

  const clickPreviousPage = useCallback(() => {
    setCurrentPage(prev =>
      Math.max(Math.min(prev - 1, quantityPage), MIN_PAGE),
    );
  }, [quantityPage]);

  const handleStatusChange = useCallback((status: TodoStatusType | "all") => {
    setStatusFilter(status);
    setCurrentPage(MIN_PAGE);
  }, []);

  const handleSearchChange = useCallback((value: string) => {
    setSearch(value);
    setCurrentPage(MIN_PAGE);
  }, []);

  const statusCounts = useMemo(() => {
    const counts: Record<string, number> = { all: state.length };
    for (const todo of state) {
      counts[todo.status] = (counts[todo.status] ?? 0) + 1;
    }
    return counts;
  }, [state]);

  return (
    <div className="w-full flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/15 text-primary">
            <ListChecks className="size-4.5" />
          </div>
          <div>
            <h2 className="text-base font-semibold tracking-tight">Tasks</h2>
            <p className="text-xs text-muted-foreground">
              {deferredTodos.length} task{deferredTodos.length !== 1 && "s"}
              {statusFilter !== "all" &&
                ` in ${STATUS_META[statusFilter]?.label.toLowerCase()}`}
            </p>
          </div>
        </div>
      </div>

      <div className="relative">
        <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 size-4 text-muted-foreground/60 pointer-events-none" />
        <Input
          value={search}
          onChange={e => handleSearchChange(e.target.value)}
          placeholder="Search tasks by name or description..."
          className="h-11 pl-10 pr-10 rounded-xl bg-card border-border/50 placeholder:text-muted-foreground/40 focus-visible:bg-card focus-visible:border-primary/50"
        />
        {search && (
          <button
            type="button"
            onClick={() => handleSearchChange("")}
            className="absolute right-3.5 top-1/2 -translate-y-1/2 text-muted-foreground/60 hover:text-foreground transition-colors cursor-pointer"
          >
            <X className="size-4" />
          </button>
        )}
      </div>

      <div className="flex flex-wrap gap-2">
        {(["all", ...TodoStatusValue] as const).map(status => {
          const meta = STATUS_META[status];
          if (!meta) return null;
          const isActive = statusFilter === status;
          const count = statusCounts[status] ?? 0;
          return (
            <button
              key={status}
              type="button"
              onClick={() => handleStatusChange(status)}
              className={`flex items-center gap-2 rounded-lg px-3 py-1.5 text-xs font-medium transition-all cursor-pointer border ${
                isActive
                  ? "bg-primary/15 border-primary/40 text-primary"
                  : "bg-secondary/40 border-border/40 text-muted-foreground hover:bg-secondary hover:text-foreground hover:border-border"
              }`}
            >
              <span className={`size-2 rounded-full ${meta.dot}`} />
              {meta.label}
              <span
                className={`tabular-nums ${isActive ? "text-primary/70" : "text-muted-foreground/50"}`}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>

      <TodoList todos={slicedTodos} />

      {quantityPage > 1 && (
        <PaginationDemo
          onNext={clickNextPage}
          onPrevious={clickPreviousPage}
          quantityPage={quantityPage}
          page={currentPage}
          onChange={onChangeCurrentPage}
        />
      )}
    </div>
  );
}

export default PaginationList;
