"use client";

import Link from "next/link";
import {
  LayoutGridIcon,
  Car01Icon,
  Calendar01Icon,
  Wallet01Icon,
  Settings01Icon,
  Menu01Icon,
  UserIcon,
} from "@hugeicons/core-free-icons";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import { Logo } from "@/components/layout/logo";
import { SidebarNavGroup } from "./sidebar-nav-group";
import { SidebarUser } from "./sidebar-user";
import type { NavItem } from "./sidebar-nav-group";

const NAV_MAIN: NavItem[] = [
  { label: "Overview",   icon: LayoutGridIcon, href: "/dashboard" },
  { label: "Fleet",      icon: Car01Icon,       href: "/fleet" },
  { label: "My Rentals", icon: Calendar01Icon,  href: "/dashboard/rentals" },
  { label: "Wallet",     icon: Wallet01Icon,    href: "/dashboard/wallet" },
  { label: "Settings",   icon: Settings01Icon,  href: "/dashboard/settings" },
];

const NAV_ADMIN: NavItem[] = [
  { label: "Fleet Mgmt", icon: Menu01Icon, href: "/admin/fleet" },
  { label: "Accounts",   icon: UserIcon,   href: "/admin/accounts" },
];

export function DashSidebar() {
  return (
    <Sidebar collapsible="icon" className="border-r border-sidebar-border">
      <SidebarHeader className="h-14 relative flex-row items-center justify-between px-3">
        <Link
          href="/dashboard"
          className="flex items-center transition-opacity duration-200 group-data-[state=collapsed]:opacity-0 group-data-[state=collapsed]:pointer-events-none"
        >
          <Logo size="sm" />
        </Link>
        <SidebarTrigger className="shrink-0 group-data-[state=collapsed]:absolute group-data-[state=collapsed]:inset-0 group-data-[state=collapsed]:m-auto group-data-[state=collapsed]:size-8" />
      </SidebarHeader>

      <SidebarContent>
        <SidebarNavGroup items={NAV_MAIN} />
        <SidebarNavGroup items={NAV_ADMIN} label="Operations" />
      </SidebarContent>

      <SidebarFooter className="border-t border-sidebar-border">
        <SidebarUser />
      </SidebarFooter>
    </Sidebar>
  );
}
