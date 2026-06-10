import { DashShell } from "@/components/layout/dash-shell";
import type { ReactNode } from "react";

export default function AdminLayout({ children }: { children: ReactNode }) {
  return <DashShell>{children}</DashShell>;
}
