"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Settings01Icon, Logout01Icon, ArrowDown01Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { Popover } from "@base-ui/react/popover";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";
import { useApp } from "@/lib/context";

export function SidebarUser() {
  const { user, logout } = useApp();
  const router = useRouter();
  const [open, setOpen] = useState(false);

  return (
    <Popover.Root open={open} onOpenChange={setOpen}>
      <SidebarMenu>
        <SidebarMenuItem>
          <SidebarMenuButton
            size="lg"
            render={<Popover.Trigger />}
            className="group-data-[collapsible=icon]:p-0!"
          >
            <Avatar className="size-8 shrink-0">
              <AvatarFallback className="text-xs font-medium bg-muted text-foreground">
                {user.initials}
              </AvatarFallback>
            </Avatar>
            <div className="flex min-w-0 flex-col overflow-hidden max-w-40 transition-[max-width,opacity] duration-200 ease-in-out group-data-[state=collapsed]:max-w-0 group-data-[state=collapsed]:opacity-0">
              <span className="truncate text-sm font-medium">{user.name}</span>
              <span className="truncate text-xs text-muted-foreground">{user.email}</span>
            </div>
            <HugeiconsIcon
              icon={ArrowDown01Icon}
              size={16}
              strokeWidth={1.5}
              color="currentColor"
              className="ml-auto shrink-0 text-muted-foreground overflow-hidden max-w-4 transition-[max-width,opacity] duration-200 ease-in-out group-data-[state=collapsed]:max-w-0 group-data-[state=collapsed]:opacity-0"
            />
          </SidebarMenuButton>
        </SidebarMenuItem>
      </SidebarMenu>

      <Popover.Portal>
        <Popover.Positioner side="top" align="start" sideOffset={8}>
          <Popover.Popup className="z-50 w-52 rounded-lg bg-popover p-1 text-sm text-popover-foreground shadow-md ring-1 ring-border data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95 data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-95 origin-bottom-left">
            <Link
              href="/dashboard/settings"
              onClick={() => setOpen(false)}
              className="flex items-center gap-2 rounded-md px-2 py-2 hover:bg-sidebar-accent transition-colors"
            >
              <HugeiconsIcon icon={Settings01Icon} size={16} strokeWidth={1.5} color="currentColor" className="shrink-0 text-muted-foreground" />
              Settings
            </Link>
            <button
              type="button"
              onClick={() => { setOpen(false); logout(); router.push("/"); }}
              className="flex w-full items-center gap-2 rounded-md px-2 py-2 hover:bg-sidebar-accent transition-colors"
            >
              <HugeiconsIcon icon={Logout01Icon} size={16} strokeWidth={1.5} color="currentColor" className="shrink-0 text-muted-foreground" />
              Sign out
            </button>
          </Popover.Popup>
        </Popover.Positioner>
      </Popover.Portal>
    </Popover.Root>
  );
}
