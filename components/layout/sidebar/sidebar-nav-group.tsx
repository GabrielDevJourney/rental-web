"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { HugeiconsIcon } from "@hugeicons/react";
import type { IconSvgElement } from "@hugeicons/react";
import {
  SidebarGroup,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "@/components/ui/sidebar";
import { cn } from "@/lib/utils";

export interface NavItem {
  label: string;
  icon: IconSvgElement;
  href: string;
}

interface SidebarNavGroupProps {
  items: NavItem[];
  label?: string;
  className?: string;
}

export function SidebarNavGroup({ items, label, className }: SidebarNavGroupProps) {
  const pathname = usePathname();
  const { isMobile, setOpenMobile } = useSidebar();

  return (
    <SidebarGroup className={className}>
      {label && <SidebarGroupLabel>{label}</SidebarGroupLabel>}
      <SidebarMenu>
        {items.map((item) => {
          const active = pathname === item.href;
          return (
            <SidebarMenuItem key={item.href}>
              <SidebarMenuButton
                render={
                  <Link
                    href={item.href}
                    onClick={() => { if (isMobile) setOpenMobile(false); }}
                  />
                }
                isActive={active}
                tooltip={item.label}
                className={cn(
                  "h-9 rounded-lg font-medium",
                  active
                    ? "bg-background border border-border text-foreground hover:bg-background"
                    : "text-muted-foreground border border-transparent hover:bg-sidebar-accent hover:text-foreground",
                )}
              >
                <HugeiconsIcon
                  icon={item.icon}
                  size={16}
                  strokeWidth={active ? 1.8 : 1.5}
                  color="currentColor"
                />
                <span>{item.label}</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
          );
        })}
      </SidebarMenu>
    </SidebarGroup>
  );
}
