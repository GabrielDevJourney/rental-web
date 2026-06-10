"use client";

import { SidebarProvider, SidebarInset, SidebarTrigger } from "@/components/ui/sidebar";
import { DashSidebar } from "@/components/layout/dash-sidebar";
import { Logo } from "@/components/layout/logo";
import Link from "next/link";
import type { ReactNode } from "react";

interface DashShellProps {
  children: ReactNode;
}

export function DashShell({ children }: DashShellProps) {
  return (
    <SidebarProvider style={{ "--sidebar-width": "248px", "--sidebar-width-icon": "64px" } as React.CSSProperties}>
      <DashSidebar />
      <SidebarInset className="overflow-x-hidden">
        {/* Mobile top bar */}
        <div className="md:hidden flex items-center gap-3 px-4 py-3 border-b border-border sticky top-0 bg-background z-50">
          <SidebarTrigger />
          <Link href="/dashboard">
            <Logo size="sm" />
          </Link>
        </div>

        <div className="px-6 pt-10 pb-20 md:px-10">
          {children}
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
}
