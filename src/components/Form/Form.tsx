import { useCallback, type KeyboardEvent } from "react";
import { useTodoActions } from "../../providers/TodoList/useTodos";
import { usersTodo, type UserType } from "../../providers/TodoList/types";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Form as ShadForm,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Textarea } from "@/components/ui/textarea";
import { Plus, Sparkles, Users } from "lucide-react";
import { toast } from "react-toastify";
import UsersBadge from "../UsersBadge/UsersBadge";

const schema = z.object({
  name: z
    .string()
    .min(1, "Task name is required")
    .max(100, "Task name must be under 100 characters"),
  description: z
    .string()
    .min(1, "Description is required")
    .max(1000, "Description must be under 1000 characters"),
  users: z.array(z.number()),
});

type FormSchema = z.infer<typeof schema>;

const AUTHOR = "Admin";

function Form() {
  const { addTodos } = useTodoActions();

  const form = useForm<FormSchema>({
    resolver: zodResolver(schema),
    defaultValues: {
      name: "",
      description: "",
      users: [],
    },
  });

  const {
    handleSubmit,
    setValue,
    getValues,
    control,
    reset,
    formState: { isValid, isSubmitting },
  } = form;

  const onSubmit = handleSubmit(data => {
    addTodos({
      name: data.name.trim(),
      description: data.description.trim(),
      author: AUTHOR,
      users: data.users,
      history: [],
    });
    reset();
    toast.success(`Task "${data.name}" created`);
  });

  const toggleUser = useCallback(
    (id: UserType["id"]) => {
      const users = getValues("users");
      setValue(
        "users",
        users.includes(id) ? users.filter(item => item !== id) : [...users, id],
      );
    },
    [getValues, setValue],
  );

  const handleKeyDown = useCallback(
    (e: KeyboardEvent<HTMLFormElement>) => {
      if ((e.ctrlKey || e.metaKey) && e.key === "Enter") {
        e.preventDefault();
        onSubmit();
      }
    },
    [onSubmit],
  );

  const selectedCount = form.watch("users").length;

  return (
    <div className="w-full rounded-2xl border border-border/60 bg-card overflow-hidden shadow-lg shadow-primary/5">
      <div className="relative px-7 pt-7 pb-5 bg-gradient-to-br from-primary/15 via-primary/5 to-transparent">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-primary/10 via-transparent to-transparent" />
        <div className="relative flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/20 text-primary">
            <Sparkles className="size-5" />
          </div>
          <div>
            <h2 className="text-lg font-semibold tracking-tight">
              Create New Task
            </h2>
            <p className="text-sm text-muted-foreground">
              Add a task and assign it to your team
            </p>
          </div>
        </div>
      </div>

      <div className="h-px bg-gradient-to-r from-transparent via-border to-transparent" />

      <div className="px-7 py-6">
        <ShadForm {...form}>
          <form
            onSubmit={onSubmit}
            onKeyDown={handleKeyDown}
            className="flex flex-col gap-6"
          >
            <FormField
              control={control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-sm font-medium text-foreground/80">
                    Task name
                  </FormLabel>
                  <FormControl>
                    <Input
                      placeholder="e.g. Design landing page"
                      autoComplete="off"
                      className="h-11 rounded-lg bg-background/50 border-border/50 placeholder:text-muted-foreground/50 focus-visible:bg-background focus-visible:border-primary/50"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={control}
              name="description"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-sm font-medium text-foreground/80">
                    Description
                  </FormLabel>
                  <FormControl>
                    <Textarea
                      className="min-h-[100px] resize-y rounded-lg bg-background/50 border-border/50 placeholder:text-muted-foreground/50 focus-visible:bg-background focus-visible:border-primary/50"
                      placeholder="Describe what needs to be done..."
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <div className="h-px bg-gradient-to-r from-transparent via-border to-transparent" />

            <Controller
              control={control}
              name="users"
              render={({ field: { value } }) => (
                <fieldset className="flex flex-col gap-3">
                  <div className="flex items-center justify-between">
                    <legend className="flex items-center gap-2 text-sm font-medium text-foreground/80">
                      <Users className="size-4 text-muted-foreground" />
                      Assign to
                    </legend>
                    {selectedCount > 0 && (
                      <span className="text-xs text-primary font-medium tabular-nums">
                        {selectedCount} selected
                      </span>
                    )}
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {usersTodo.map(user => (
                      <UsersBadge
                        onClick={() => toggleUser(user.id)}
                        isActive={value.includes(user.id)}
                        user={user}
                        key={user.id}
                      />
                    ))}
                  </div>
                </fieldset>
              )}
            />

            <div className="h-px bg-gradient-to-r from-transparent via-border to-transparent" />

            <div className="flex items-center justify-between gap-4">
              <p className="text-xs text-muted-foreground/60">
                Ctrl + Enter to submit
              </p>
              <Button
                type="submit"
                size="lg"
                disabled={!isValid || isSubmitting}
                className="cursor-pointer rounded-lg bg-gradient-to-r from-primary to-primary/80 hover:from-primary/90 hover:to-primary/70 shadow-md shadow-primary/20 transition-all hover:shadow-lg hover:shadow-primary/30"
              >
                <Plus className="size-4" />
                Create Task
              </Button>
            </div>
          </form>
        </ShadForm>
      </div>
    </div>
  );
}

export default Form;
