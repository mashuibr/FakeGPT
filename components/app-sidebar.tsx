"use client";

import Link from "next/link";
import {
  Compass,
  MessageSquare,
  Plus,
  Search,
  Settings,
  Sparkles,
} from "lucide-react";

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInput,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarSeparator,
} from "@/components/ui/sidebar";
import { Button } from "@/components/ui/button";

const pinnedChats = [
  "Product brief: Habit companion",
  "Q1 metrics deep dive",
  "Launch plan for Spaces",
];

const recentChats = [
  "Rewrite onboarding email",
  "Create a logo moodboard",
  "Summarize sprint retro",
  "Customer interview notes",
  "MVP scope for assist bot",
];

export function AppSidebar() {
  return (
    <Sidebar collapsible="icon" variant="sidebar" className="border-r">
      <SidebarHeader>
        <div className="flex items-center gap-2 px-2 pt-1">
          <div className="flex size-9 items-center justify-center rounded-2xl bg-zinc-900 text-xs font-semibold text-white">
            OA
          </div>
          <div className="flex flex-col">
            <span className="text-sm font-semibold text-zinc-900">
              OpenAI Chat
            </span>
            <span className="text-xs text-zinc-500">Personal workspace</span>
          </div>
        </div>
        <div className="px-2">
          <Button className="w-full justify-center gap-2" size="sm">
            <Plus className="size-4" />
            New chat
          </Button>
        </div>
        <div className="px-2">
          <SidebarInput placeholder="Search chats" />
        </div>
      </SidebarHeader>

      <SidebarSeparator />

      <SidebarContent className="gap-4">
        <SidebarGroup>
          <SidebarGroupLabel>Navigation</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton asChild isActive>
                  <Link href="#">
                    <MessageSquare className="size-4" />
                    <span>Chats</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton asChild>
                  <Link href="#">
                    <Compass className="size-4" />
                    <span>Explore</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton asChild>
                  <Link href="#">
                    <Search className="size-4" />
                    <span>Search</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <SidebarGroup>
          <SidebarGroupLabel>Pinned</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {pinnedChats.map(chat => (
                <SidebarMenuItem key={chat}>
                  <SidebarMenuButton asChild>
                    <Link href="#">
                      <Sparkles className="size-4" />
                      <span>{chat}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <SidebarGroup>
          <SidebarGroupLabel>Recent</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {recentChats.map(chat => (
                <SidebarMenuItem key={chat}>
                  <SidebarMenuButton asChild>
                    <Link href="#">
                      <MessageSquare className="size-4" />
                      <span>{chat}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter>
        <div className="flex items-center gap-3 rounded-xl border border-zinc-200 bg-white px-3 py-2 text-sm shadow-sm">
          <div className="flex size-9 items-center justify-center rounded-full bg-zinc-900 text-xs font-semibold text-white">
            ME
          </div>
          <div className="flex flex-1 flex-col">
            <span className="text-sm font-medium text-zinc-900">You</span>
            <span className="text-xs text-zinc-500">Free plan</span>
          </div>
          <Settings className="size-4 text-zinc-500" />
        </div>
      </SidebarFooter>
    </Sidebar>
  );
}
