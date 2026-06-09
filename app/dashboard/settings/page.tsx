"use client";

import { useState } from "react";
import { Pencil } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { DashShell } from "@/components/layout/dash-shell";
import { useApp } from "@/lib/context";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

function EditRow({
  label,
  value,
  onSave,
  type = "text",
}: {
  label: string;
  value: string | number;
  onSave: (v: string) => void;
  type?: string;
}) {
  const [editing, setEditing] = useState(false);
  const [v, setV] = useState(String(value));

  return (
    <div className="flex items-center gap-4 py-4 border-b border-border/60 last:border-0">
      <div className="text-[10px] font-semibold tracking-[0.1em] uppercase text-muted-foreground w-28 flex-none">
        {label}
      </div>
      {editing ? (
        <div className="flex-1 flex items-center gap-2">
          <Input
            type={type}
            value={v}
            onChange={(e) => setV(e.target.value)}
            className="h-9 text-sm"
            autoFocus
          />
          <Button
            size="sm"
            className="h-9 text-xs font-semibold"
            onClick={() => {
              onSave(v);
              setEditing(false);
            }}
          >
            Save
          </Button>
          <Button
            size="sm"
            variant="ghost"
            className="h-9 text-xs"
            onClick={() => {
              setV(String(value));
              setEditing(false);
            }}
          >
            Cancel
          </Button>
        </div>
      ) : (
        <>
          <div className="flex-1 text-sm font-medium text-foreground font-mono">{value}</div>
          <button
            onClick={() => setEditing(true)}
            aria-label={`Edit ${label}`}
            className="size-8 flex items-center justify-center rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
          >
            <Pencil className="size-3.5" />
          </button>
        </>
      )}
    </div>
  );
}

function SettingsSection({
  title,
  desc,
  children,
}: {
  title: string;
  desc?: string;
  children: React.ReactNode;
}) {
  return (
    <section className="mb-9">
      <h2 className="text-base font-semibold mb-1">{title}</h2>
      {desc && <p className="text-xs text-muted-foreground mb-4">{desc}</p>}
      {children}
    </section>
  );
}

export default function SettingsPage() {
  const { user, updateUser } = useApp();
  const [lang, setLang] = useState("EN");
  const [pwModal, setPwModal] = useState(false);

  const upd = (k: string) => (val: string) => {
    updateUser({ [k]: k === "age" ? parseInt(val, 10) : val });
  };

  return (
    <DashShell title="Settings" maxWidth={640}>
      <SettingsSection title="Profile">
        <div className="bg-card rounded-xl border border-border px-5 pt-1 pb-1">
          <EditRow label="First name" value={user.first} onSave={upd("first")} />
          <EditRow label="Last name" value={user.last} onSave={upd("last")} />
          <EditRow label="Email" value={user.email} onSave={upd("email")} type="email" />
          <EditRow label="Age" value={user.age} onSave={upd("age")} type="number" />
          <div className="flex items-center gap-4 py-4">
            <div className="text-[10px] font-semibold tracking-[0.1em] uppercase text-muted-foreground w-28 flex-none">
              Phone
            </div>
            <div className="flex-1 text-sm font-medium text-foreground font-mono">{user.phone}</div>
            <button
              className="size-8 flex items-center justify-center rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
              onClick={() => toast.info("Phone editing coming soon")}
            >
              <Pencil className="size-3.5" />
            </button>
          </div>
        </div>
      </SettingsSection>

      <SettingsSection title="Language">
        <div className="flex items-center gap-1 bg-muted p-1 rounded-lg w-fit">
          {[
            ["EN", "English"],
            ["PT", "Português"],
          ].map(([k, l]) => (
            <button
              key={k}
              onClick={() => {
                setLang(k);
                toast.success(`Language set to ${l}`);
              }}
              className={cn(
                "h-8 px-4 rounded-md text-xs font-semibold transition-all duration-150",
                lang === k
                  ? "bg-background text-foreground shadow-sm"
                  : "text-muted-foreground hover:text-foreground",
              )}
            >
              {l}
            </button>
          ))}
        </div>
      </SettingsSection>

      <SettingsSection title="Security">
        <div className="bg-card rounded-xl border border-border p-5 flex items-center justify-between gap-4">
          <div>
            <p className="text-sm font-semibold text-foreground">Password</p>
            <p className="text-xs text-muted-foreground mt-0.5">Last changed 3 months ago</p>
          </div>
          <Button variant="secondary" size="sm" onClick={() => setPwModal(true)}>
            Change password
          </Button>
        </div>
      </SettingsSection>

      <SettingsSection title="Danger zone">
        <div className="bg-card rounded-xl border border-destructive/30 p-5">
          <div className="flex items-start justify-between gap-4 flex-wrap">
            <div className="flex-1 min-w-[220px]">
              <p className="text-sm font-semibold text-foreground">Deactivate account</p>
              <p className="text-xs text-muted-foreground mt-1 max-w-sm">
                Permanently disable your account and forfeit your remaining credit balance. This
                cannot be undone.
              </p>
            </div>
            <Button
              variant="destructive"
              size="sm"
              onClick={() => toast.info("Account deactivation is disabled in this demo")}
            >
              Deactivate
            </Button>
          </div>
        </div>
      </SettingsSection>

      {/* Password modal */}
      <Dialog open={pwModal} onOpenChange={setPwModal}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Change password</DialogTitle>
          </DialogHeader>
          <div className="flex flex-col gap-4 mt-2">
            {[
              { label: "Current password", placeholder: "••••••••" },
              { label: "New password", placeholder: "At least 8 characters" },
              { label: "Confirm new password", placeholder: "Re-enter new password" },
            ].map(({ label, placeholder }) => (
              <div key={label}>
                <label className="text-xs font-semibold tracking-[0.06em] uppercase text-muted-foreground block mb-2">
                  {label}
                </label>
                <Input type="password" placeholder={placeholder} />
              </div>
            ))}
            <Button
              className="w-full h-11 font-semibold mt-1"
              onClick={() => {
                setPwModal(false);
                toast.success("Password changed");
              }}
            >
              Update password
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </DashShell>
  );
}
