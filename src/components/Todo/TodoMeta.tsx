import { memo } from "react";
import type { TodoType } from "../../providers/TodoList/types";
import { Calendar, User as UserIcon } from "lucide-react";
import { formatDate } from "./todoHelpers";

type PropsType = {
  author: TodoType["author"];
  createdAt: TodoType["createdAt"];
  className?: string;
};

function TodoMeta({ author, createdAt, className = "text-muted-foreground/70" }: PropsType) {
  return (
    <div className={`flex items-center gap-4 px-5 pt-3 pb-0 text-xs ${className}`}>
      <span className="inline-flex items-center gap-1.5">
        <UserIcon className="size-3" />
        {author}
      </span>
      <span className="inline-flex items-center gap-1.5">
        <Calendar className="size-3" />
        {formatDate(createdAt)}
      </span>
    </div>
  );
}

export default memo(TodoMeta);
