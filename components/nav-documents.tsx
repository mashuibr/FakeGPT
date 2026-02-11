import * as React from "react";
import type { LucideIcon } from "lucide-react";

import {
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";

type DocumentItem = {
  name: string;
  url: string;
  icon?: LucideIcon;
};

export function NavDocuments({ items }: { items: DocumentItem[] }) {
  return (
    <div className="mt-6">
      <div className="px-2 text-xs font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
        Documents
      </div>
      <SidebarMenu className="mt-2">
        {items.map(item => (
          <SidebarMenuItem key={item.name}>
            <SidebarMenuButton asChild>
              <a href={item.url}>
                {item.icon ? <item.icon className="size-4" /> : null}
                <span>{item.name}</span>
              </a>
            </SidebarMenuButton>
          </SidebarMenuItem>
        ))}
      </SidebarMenu>
    </div>
  );
}
