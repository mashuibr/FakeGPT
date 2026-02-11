import * as React from "react";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

type User = {
  name: string;
  email: string;
  avatar: string;
};

export function NavUser({ user }: { user: User }) {
  const initials = user.name
    .split(" ")
    .map(part => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <div className="flex items-center gap-3 rounded-md px-2 py-2 text-sm">
      <Avatar className="h-9 w-9">
        <AvatarImage src={user.avatar} alt={user.name} />
        <AvatarFallback>{initials}</AvatarFallback>
      </Avatar>
      <div className="min-w-0">
        <div className="truncate font-medium text-zinc-900 dark:text-zinc-100">
          {user.name}
        </div>
        <div className="truncate text-xs text-zinc-500 dark:text-zinc-400">
          {user.email}
        </div>
      </div>
    </div>
  );
}
