"use client";

import { useState } from "react";
import { Menu } from "lucide-react";
import { DashSidebar } from "@/components/layout/dash-sidebar";
import { Sheet, SheetContent } from "@/components/ui/sheet";
import { Logo } from "@/components/layout/logo";
import Link from "next/link";
import type { ReactNode } from "react";

interface DashShellProps {
  children: ReactNode;
  title?: string;
  action?: ReactNode;
  maxWidth?: number;
}

export function DashShell({ children, title, action, maxWidth = 1080 }: DashShellProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="flex min-h-screen bg-background">
      {/* Desktop sidebar */}
      <div className="hidden md:block">
        <DashSidebar />
      </div>

      {/* Mobile sheet sidebar */}
      <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
        <SheetContent side="left" className="p-0 w-[var(--sidebar-width)]">
          <DashSidebar />
        </SheetContent>
      </Sheet>

      <main className="flex-1 min-w-0 overflow-x-hidden">
        {/* Mobile top bar */}
        <div className="md:hidden flex items-center gap-3 px-4 py-3 border-b border-border sticky top-0 bg-background z-[50]">
          <button
            aria-label="Open sidebar"
            onClick={() => setMobileOpen(true)}
            className="p-1 -ml-1 text-foreground"
          >
            <Menu size={20} />
          </button>
          <Link href="/dashboard">
            <Logo size="sm" />
          </Link>
        </div>

        <div style={{ maxWidth }} className="mx-auto px-6 pt-10 pb-20 md:px-10">
          {(title || action) && (
            <div className="flex items-center justify-between mb-7">
              {title && <h1 className="text-display-lg font-semibold leading-tight">{title}</h1>}
              {action}
            </div>
          )}
          {children}
        </div>
      </main>
    </div>
  );
}
