import type { UserType } from "@/providers/TodoList/types";
import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from "@radix-ui/react-hover-card";
import { MapPin, User, Check } from "lucide-react";
import { cn } from "@/lib/utils";

type PropsType = {
  onClick?: () => void;
  isActive?: boolean;
  user: UserType;
};

const AVATAR_COLORS = [
  "from-violet-500 to-indigo-500",
  "from-sky-500 to-cyan-500",
  "from-amber-500 to-orange-500",
  "from-emerald-500 to-teal-500",
  "from-rose-500 to-pink-500",
] as const;

function getAvatarColor(id: number) {
  return AVATAR_COLORS[id % AVATAR_COLORS.length];
}

function UsersBadge({ onClick, isActive, user }: PropsType) {
  const initial = user.name.charAt(0).toUpperCase();
  const colorClass = getAvatarColor(user.id);

  return (
    <HoverCard>
      <HoverCardTrigger asChild>
        <button
          type="button"
          onClick={onClick}
          className={cn(
            "group flex items-center gap-2 rounded-full py-1.5 pl-1.5 pr-3.5 text-sm font-medium transition-all duration-200 cursor-pointer select-none border",
            isActive
              ? "bg-primary/15 border-primary/40 text-primary shadow-sm shadow-primary/10"
              : "bg-secondary/50 border-border/50 text-muted-foreground hover:bg-secondary hover:border-border hover:text-foreground",
          )}
        >
          <span
            className={cn(
              "relative flex h-7 w-7 items-center justify-center rounded-full text-xs font-bold text-white bg-gradient-to-br shadow-sm transition-transform duration-200 group-hover:scale-105",
              colorClass,
            )}
          >
            {isActive ? <Check className="size-3.5" strokeWidth={3} /> : initial}
          </span>
          {user.name}
        </button>
      </HoverCardTrigger>
      <HoverCardContent
        side="top"
        sideOffset={8}
        className="w-auto rounded-xl border border-border/60 bg-popover p-4 shadow-xl"
      >
        <div className="flex items-start gap-3">
          <span
            className={cn(
              "flex h-9 w-9 items-center justify-center rounded-full text-sm font-bold text-white bg-gradient-to-br shadow-sm",
              colorClass,
            )}
          >
            {initial}
          </span>
          <div className="flex flex-col gap-1">
            <p className="font-semibold text-sm leading-none">{user.name}</p>
            <div className="flex items-center gap-1.5 text-xs text-muted-foreground mt-0.5">
              <MapPin className="size-3" />
              {user.country}
            </div>
            <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
              <User className="size-3" />
              {user.age} y.o. &middot; {user.sex}
            </div>
          </div>
        </div>
      </HoverCardContent>
    </HoverCard>
  );
}

export default UsersBadge;
