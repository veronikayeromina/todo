import { useState } from "react";
import {
  type TodoType,
  usersTodo,
  type UserType,
} from "../../providers/TodoList/types";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import UsersBadge from "../UsersBadge/UsersBadge";
import HistoryList from "./HistoryList";
import AlertDialogButton from "../AlertDialog/AlertDialog";
import StatusSelect from "./StatusSelect";
import TodoMeta from "./TodoMeta";
import { Check, X } from "lucide-react";

type PropsType = {
  todo: TodoType;
  onSave: (
    name: string,
    description: string,
    users: UserType["id"][],
  ) => void;
  onCancel: () => void;
  onDelete: () => void;
  onStatusChange: (status: TodoType["status"]) => void;
};

function TodoEdit({
  todo,
  onSave,
  onCancel,
  onDelete,
  onStatusChange,
}: PropsType) {
  const [name, setName] = useState(todo.name);
  const [description, setDescription] = useState(todo.description);
  const [users, setUsers] = useState(todo.users);

  function toggleUser(id: UserType["id"]) {
    setUsers(prev =>
      prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id],
    );
  }

  return (
    <li className="group rounded-xl border border-border/50 bg-card overflow-hidden transition-colors hover:border-border/80">
      <div className="flex items-start justify-between gap-4 px-5 pt-5 pb-0">
        <div className="flex-1 min-w-0">
          <Input
            value={name}
            onChange={e => setName(e.target.value)}
            placeholder="Task name..."
            className="h-9 text-sm rounded-lg bg-background/50 border-border/50 focus-visible:border-primary/50"
          />
        </div>
        <StatusSelect status={todo.status} onStatusChange={onStatusChange} />
      </div>

      <div className="px-5 pt-2 pb-0">
        <Textarea
          value={description}
          onChange={e => setDescription(e.target.value)}
          placeholder="Description..."
          className="min-h-[80px] resize-y text-sm rounded-lg bg-background/50 border-border/50 focus-visible:border-primary/50 mt-1"
        />
      </div>

      <TodoMeta author={todo.author} createdAt={todo.createdAt} />

      <div className="px-5 pt-3">
        <div className="flex flex-wrap gap-1.5">
          {usersTodo.map(user => (
            <UsersBadge
              user={user}
              isActive={users.includes(user.id)}
              key={user.id}
              onClick={() => toggleUser(user.id)}
            />
          ))}
        </div>
      </div>

      <div className="mx-5 mt-4 h-px bg-gradient-to-r from-transparent via-border to-transparent" />

      <div className="flex items-center justify-between px-5 py-3">
        <div className="flex items-center gap-2">
          <Button
            size="sm"
            onClick={() => onSave(name, description, users)}
            className="h-8 rounded-lg text-xs cursor-pointer gap-1.5"
          >
            <Check className="size-3.5" />
            Save
          </Button>
          <Button
            size="sm"
            variant="ghost"
            onClick={onCancel}
            className="h-8 rounded-lg text-xs cursor-pointer gap-1.5 text-muted-foreground"
          >
            <X className="size-3.5" />
            Cancel
          </Button>
        </div>
        <AlertDialogButton onDelete={onDelete} />
      </div>

      {todo.history.length > 0 && (
        <>
          <div className="mx-5 h-px bg-gradient-to-r from-transparent via-border to-transparent" />
          <div className="px-5 py-3">
            <HistoryList history={todo.history} />
          </div>
        </>
      )}
    </li>
  );
}

export default TodoEdit;
