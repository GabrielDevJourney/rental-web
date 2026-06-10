"use client";

import { useState } from "react";
import { Trash2 } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { ACCOUNTS } from "@/lib/data";
import { cn } from "@/lib/utils";
import { toast } from "sonner";
import type { Account, AccountStatus } from "@/types";

const STATUS_STYLES: Record<AccountStatus, string> = {
  ACTIVE: "text-success",
  SUSPENDED: "text-destructive",
};

function Th({ children, right }: { children?: React.ReactNode; right?: boolean }) {
  return (
    <div
      className={cn(
        "text-[11px] font-medium tracking-[0.07em] uppercase text-muted-foreground",
        right && "text-right",
      )}
    >
      {children}
    </div>
  );
}

export default function AdminAccountsPage() {
  const [accounts, setAccounts] = useState<Account[]>(ACCOUNTS);
  const cols = "40px 1.3fr 1.6fr 1fr 1fr 1fr 0.8fr";

  return (
    <>
      <p className="text-sm text-muted-foreground mb-5">
        <span className="font-medium text-foreground">{accounts.length}</span>{" "}
        registered accounts
      </p>

      <div className="rounded-xl border border-border overflow-hidden">
        {/* Header */}
        <div
          className="grid gap-3.5 px-5 py-3.5 bg-background border-b border-border items-center"
          style={{ gridTemplateColumns: cols }}
        >
          <Th />
          <Th>Name</Th>
          <Th>Email</Th>
          <Th>Role</Th>
          <Th>Status</Th>
          <Th>Member since</Th>
          <Th right>Actions</Th>
        </div>

        {accounts.map((a, i) => (
          <div
            key={i}
            className="grid gap-3.5 px-5 py-3 border-b border-border/60 last:border-0 items-center hover:bg-muted/30 transition-colors"
            style={{ gridTemplateColumns: cols }}
          >
            <Avatar className="size-8">
              <AvatarFallback className="text-xs font-semibold bg-muted text-foreground">
                {a.name
                  .split(" ")
                  .map((w) => w[0])
                  .join("")}
              </AvatarFallback>
            </Avatar>
            <p className="text-sm font-medium truncate">{a.name}</p>
            <p className="text-xs text-muted-foreground truncate">{a.email}</p>
            <div>
              {a.role === "ADMIN" ? (
                <Badge variant="default">{a.role}</Badge>
              ) : (
                <Badge variant="outline">{a.role}</Badge>
              )}
            </div>
            <div className="flex items-center gap-1.5">
              <span
                className={cn(
                  "size-1.5 rounded-full flex-none",
                  a.status === "ACTIVE" ? "bg-success" : "bg-destructive",
                )}
              />
              <span className={cn("text-xs font-medium", STATUS_STYLES[a.status])}>
                {a.status === "ACTIVE" ? "Active" : "Suspended"}
              </span>
            </div>
            <span className="text-xs text-muted-foreground">{a.since}</span>
            <div className="flex items-center gap-1 justify-end">
              <button className="text-xs text-muted-foreground hover:text-foreground transition-colors px-2 py-1">
                Edit
              </button>
              <button
                aria-label="Delete account"
                onClick={() => {
                  setAccounts((ac) => ac.filter((_, j) => j !== i));
                  toast.success(`${a.name} removed`);
                }}
                className="size-8 flex items-center justify-center rounded-lg text-muted-foreground hover:text-destructive hover:bg-muted transition-colors"
              >
                <Trash2 className="size-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
