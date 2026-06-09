"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { LayoutGrid, Car, Calendar, Wallet, Settings, List, Users, LogOut } from "lucide-react";
import { Logo } from "@/components/layout/logo";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";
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

function NavItem({
  label,
  icon: Icon,
  href,
}: {
  label: string;
  icon: React.ComponentType<{ className?: string; strokeWidth?: number }>;
  href: string;
}) {
  const pathname = usePathname();
  const active = pathname === href || (href === "/dashboard" && pathname === "/dashboard");

  return (
    <Link
      href={href}
      aria-current={active ? "page" : undefined}
      className={cn(
        "flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-sm font-medium transition-all duration-150",
        active
          ? "bg-muted text-foreground shadow-[inset_3px_0_0_var(--color-foreground)] font-semibold"
          : "text-muted-foreground hover:bg-muted hover:text-foreground",
      )}
    >
      <Icon className="size-4 flex-none" strokeWidth={active ? 1.8 : 1.5} />
      {label}
    </Link>
  );
}

export function DashSidebar() {
  const { user, logout } = useApp();
  const router = useRouter();

  const handleSignOut = () => {
    logout();
    router.push("/");
  };

  return (
    <aside
      style={{ width: "var(--sidebar-width)" }}
      className="flex-none h-screen sticky top-0 bg-card border-r border-border flex flex-col py-5 px-4"
    >
      <div className="px-2 pb-5">
        <Link href="/dashboard">
          <Logo size="sm" />
        </Link>
      </div>

      <nav className="flex flex-col gap-1">
        {NAV_USER.map((item) => (
          <NavItem key={item.href} {...item} />
        ))}
      </nav>

      <div className="mt-4 px-3.5 pt-1">
        <p className="text-[10px] font-semibold tracking-[0.1em] uppercase text-muted-foreground mb-1.5">
          Operations
        </p>
      </div>
      <nav className="flex flex-col gap-1">
        {NAV_ADMIN.map((item) => (
          <NavItem key={item.href} {...item} />
        ))}
      </nav>

      <div className="mt-auto flex flex-col gap-3">
        <Separator />
        <div className="flex items-center gap-2.5 px-1">
          <Avatar className="size-8">
            <AvatarFallback className="text-xs font-semibold bg-muted text-foreground">
              {user.initials}
            </AvatarFallback>
          </Avatar>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-semibold truncate">{user.name}</p>
            <button
              onClick={handleSignOut}
              className="flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground transition-colors duration-150 mt-0.5"
            >
              <LogOut className="size-3" strokeWidth={1.5} />
              Sign out
            </button>
          </div>
        </div>
      </div>
    </aside>
  );
}
