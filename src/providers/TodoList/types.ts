export type UserType = {
  id: number;
  name: string;
  country: string;
  age: number;
  sex: string;
};

export const TodoStatus = {
  todo: "todo",
  ["in-progress"]: "in-progress",
  canceled: "canceled",
  archived: "archived",
} as const;

export type TodoStatusType = (typeof TodoStatus)[keyof typeof TodoStatus];

export const TodoStatusValue = Object.values(TodoStatus);

export type ChangeTypeEntry = {
  name: TodoType["name"];
  description: TodoType["description"];
  users: TodoType["users"];
};

export type HistoryStatusType = {
  type: "changeStatusTodo";
  oldStatus: string;
  newStatus: string;
  createdAt: number;
};

export type HistoryChangeType = {
  type: "changeTodo";
  oldData: ChangeTypeEntry;
  newData: ChangeTypeEntry;
  createdAt: number;
};

export type HistoryType = HistoryStatusType | HistoryChangeType;

export type TodoType = {
  id: string;
  name: string;
  description: string;
  author: string;
  createdAt: Date;
  status: TodoStatusType;
  users: UserType["id"][];
  history: HistoryType[];
};

export type TodoActionsType = {
  addTodos: (todo: Omit<TodoType, "id" | "createdAt" | "status">) => void;
  deleteTodos: (id: TodoType["id"]) => void;
  changeStatusTodo: (id: TodoType["id"], status: TodoType["status"]) => void;
  changeTodo: (
    id: TodoType["id"],
    name: TodoType["name"],
    description: TodoType["description"],
    users: TodoType["users"],
  ) => void;
};

export const usersTodo: UserType[] = [
  { id: 1, name: "Alex", country: "USA", sex: "male", age: 45 },
  { id: 2, name: "John", country: "Portugal", sex: "male", age: 35 },
  { id: 3, name: "Bill", country: "Germany", sex: "male", age: 38 },
  { id: 4, name: "Kate", country: "Paris", sex: "female", age: 25 },
  { id: 5, name: "Kris", country: "Italy", sex: "female", age: 20 },
];

export const usersMap = new Map(usersTodo.map(user => [user.id, user]));
