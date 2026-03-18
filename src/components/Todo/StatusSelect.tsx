import { memo } from "react";
import {
  TodoStatusValue,
  type TodoType,
} from "../../providers/TodoList/types";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { STATUS_STYLES } from "./todoHelpers";

type PropsType = {
  status: TodoType["status"];
  onStatusChange: (status: TodoType["status"]) => void;
};

function StatusSelect({ status, onStatusChange }: PropsType) {
  const style = STATUS_STYLES[status] ?? STATUS_STYLES.todo;

  return (
    <div className="flex items-center gap-2 shrink-0">
      <span
        className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-medium ${style.bg} ${style.text}`}
      >
        <span className={`size-1.5 rounded-full ${style.dot}`} />
        {status}
      </span>

      <Select
        defaultValue={status}
        onValueChange={value =>
          onStatusChange(value as TodoType["status"])
        }
      >
        <SelectTrigger className="h-7 w-auto text-xs rounded-md border-border/50 bg-transparent px-2 gap-1">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {TodoStatusValue.map(s => (
            <SelectItem key={s} value={s}>
              {s}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}

export default memo(StatusSelect);
