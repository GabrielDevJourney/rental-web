"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { LayoutGrid, Car, Calendar, Wallet, Settings, List, Users, ChevronDown, LogOut } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarTrigger,
  useSidebar,
} from "@/components/ui/sidebar";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Logo } from "@/components/layout/logo";
import { useApp } from "@/lib/context";
import { cn } from "@/lib/utils";

const NAV_USER = [
  { label: "Overview", icon: LayoutGrid, href: "/dashboard" },
  { label: "Fleet", icon: Car, href: "/fleet" },
  { label: "My Rentals", icon: Calendar, href: "/dashboard/rentals" },
  { label: "Wallet", icon: Wallet, href: "/dashboard/wallet" },
  { label: "Settings", icon: Settings, href: "/dashboard/settings" },
];

const NAV_ADMIN = [
  { label: "Fleet Mgmt", icon: List, href: "/admin/fleet" },
  { label: "Accounts", icon: Users, href: "/admin/accounts" },
];

export function DashSidebar() {
  const { user, logout } = useApp();
  const router = useRouter();
  const pathname = usePathname();
  const [adminOpen, setAdminOpen] = useState(true);
  const { state } = useSidebar();

  const showAdmin = adminOpen || state === "collapsed";

  return (
    <Sidebar collapsible="icon" className="bg-background border-r border-border">
      <SidebarHeader className="relative px-4 py-5">
        <div className="flex items-center justify-between">
          <Link href="/dashboard">
            <Logo size="sm" />
          </Link>
          <SidebarTrigger className="hidden md:flex shrink-0
            group-data-[state=collapsed]:absolute
            group-data-[state=collapsed]:left-full
            group-data-[state=collapsed]:-translate-x-1/2
            group-data-[state=collapsed]:top-1/2
            group-data-[state=collapsed]:-translate-y-1/2
            group-data-[state=collapsed]:z-20
            group-data-[state=collapsed]:bg-background
            group-data-[state=collapsed]:border
            group-data-[state=collapsed]:border-border/60
            group-data-[state=collapsed]:shadow-sm" />
        </div>
      </SidebarHeader>

      <SidebarContent className="px-2 py-3">
        <SidebarGroup className="p-0">
          <SidebarMenu className="gap-0.5">
            {NAV_USER.map((item) => {
              const active = pathname === item.href;
              return (
                <SidebarMenuItem key={item.href}>
                  <SidebarMenuButton
                    render={<Link href={item.href} />}
                    className={cn(
                      "h-9 text-sm font-medium rounded-lg transition-colors hover:bg-transparent",
                      active
                        ? "border border-border text-foreground"
                        : "border border-transparent text-muted-foreground hover:border-border/50 hover:text-foreground",
                    )}
                  >
                    <item.icon className="size-4 flex-none" strokeWidth={active ? 1.8 : 1.5} />
                    <span>{item.label}</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              );
            })}
          </SidebarMenu>
        </SidebarGroup>

        <SidebarGroup className="p-0 mt-4">
          <button
            onClick={() => setAdminOpen((o) => !o)}
            className="flex items-center justify-between w-full px-2 h-7 mb-1 group-data-[state=collapsed]:hidden"
          >
            <span className="text-[10px] font-medium tracking-widest uppercase text-muted-foreground">
              Operations
            </span>
            <motion.span
              animate={{ rotate: adminOpen ? 0 : -90 }}
              transition={{ type: "spring", stiffness: 400, damping: 30 }}
            >
              <ChevronDown className="size-3 text-muted-foreground" />
            </motion.span>
          </button>

          <AnimatePresence initial={false}>
            {showAdmin && (
              <motion.div
                key="admin-nav"
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
                className="overflow-hidden"
              >
                <SidebarMenu className="gap-0.5">
                  {NAV_ADMIN.map((item) => {
                    const active = pathname === item.href;
                    return (
                      <SidebarMenuItem key={item.href}>
                        <SidebarMenuButton
                          render={<Link href={item.href} />}
                          className={cn(
                            "h-9 text-sm font-medium rounded-lg transition-colors hover:bg-transparent",
                            active
                              ? "border border-border text-foreground"
                              : "border border-transparent text-muted-foreground hover:border-border/50 hover:text-foreground",
                          )}
                        >
                          <item.icon className="size-4 flex-none" strokeWidth={active ? 1.8 : 1.5} />
                          <span>{item.label}</span>
                        </SidebarMenuButton>
                      </SidebarMenuItem>
                    );
                  })}
                </SidebarMenu>
              </motion.div>
            )}
          </AnimatePresence>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="py-4 px-3">
        <div className="flex items-center gap-2.5">
          <Avatar className="size-8 shrink-0">
            <AvatarFallback className="text-xs font-medium bg-muted text-foreground">
              {user.initials}
            </AvatarFallback>
          </Avatar>
          <div className="flex-1 min-w-0 overflow-hidden max-w-40 transition-[max-width,opacity] duration-500 ease-in-out group-data-[state=collapsed]:max-w-0 group-data-[state=collapsed]:opacity-0">
            <p className="text-sm font-medium truncate">{user.name}</p>
            <button
              onClick={() => { logout(); router.push("/"); }}
              className="flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground transition-colors duration-150 mt-0.5"
            >
              <LogOut className="size-3" strokeWidth={1.5} />
              Sign out
            </button>
          </div>
        </div>
      </SidebarFooter>
    </Sidebar>
  );
}
