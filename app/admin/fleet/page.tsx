"use client";

import { useState } from "react";
import Image from "next/image";
import { Plus, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { DashShell } from "@/components/layout/dash-shell";
import { TierBadge } from "@/components/ui/tier-badge";
import { StatusChip } from "@/components/ui/status-chip";
import { EmptyState } from "@/components/ui/empty-state";
import { FLEET } from "@/lib/data";
import { cn } from "@/lib/utils";
import { toast } from "sonner";
import type { Vehicle, Tier } from "@/types";

const TIER_OPTIONS: Tier[] = ["DAILY", "SPORT", "TRACK", "EXCLUSIVE"];

function AddVehicleSheet({
  open,
  onOpenChange,
  onAdd,
}: {
  open: boolean;
  onOpenChange: (v: boolean) => void;
  onAdd: (f: Partial<Vehicle>) => void;
}) {
  const [form, setForm] = useState({
    brand: "",
    model: "",
    tier: "SPORT" as Tier,
    power: "",
    credits: "",
    eur: "",
  });
  const set = (k: string) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Add vehicle</DialogTitle>
        </DialogHeader>
        <div className="flex flex-col gap-4 mt-2">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <Label className="text-xs font-semibold tracking-[0.06em] uppercase mb-2 block">
                Brand
              </Label>
              <Input value={form.brand} onChange={set("brand")} placeholder="Porsche" />
            </div>
            <div>
              <Label className="text-xs font-semibold tracking-[0.06em] uppercase mb-2 block">
                Model
              </Label>
              <Input value={form.model} onChange={set("model")} placeholder="911 GT3" />
            </div>
          </div>
          <div>
            <Label className="text-xs font-semibold tracking-[0.06em] uppercase mb-2 block">
              Tier
            </Label>
            <div className="flex items-center gap-1 bg-muted p-1 rounded-lg">
              {TIER_OPTIONS.map((t) => (
                <button
                  key={t}
                  onClick={() => setForm((f) => ({ ...f, tier: t }))}
                  className={cn(
                    "flex-1 h-7 rounded-md text-[11px] font-semibold transition-all duration-150",
                    form.tier === t
                      ? "bg-background text-foreground shadow-sm"
                      : "text-muted-foreground hover:text-foreground",
                  )}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>
          <div className="grid grid-cols-3 gap-3">
            <div>
              <Label className="text-xs font-semibold tracking-[0.06em] uppercase mb-2 block">
                Power (HP)
              </Label>
              <Input type="number" value={form.power} onChange={set("power")} placeholder="510" />
            </div>
            <div>
              <Label className="text-xs font-semibold tracking-[0.06em] uppercase mb-2 block">
                Credits/day
              </Label>
              <Input
                type="number"
                value={form.credits}
                onChange={set("credits")}
                placeholder="250"
              />
            </div>
            <div>
              <Label className="text-xs font-semibold tracking-[0.06em] uppercase mb-2 block">
                €/day
              </Label>
              <Input type="number" value={form.eur} onChange={set("eur")} placeholder="180" />
            </div>
          </div>
          <Button
            className="w-full h-11 font-semibold mt-1"
            onClick={() => {
              onAdd({
                ...form,
                power: form.power ? parseInt(form.power, 10) : undefined,
                credits: form.credits ? parseInt(form.credits, 10) : undefined,
                eur: form.eur ? parseInt(form.eur, 10) : undefined,
              });
              onOpenChange(false);
            }}
            disabled={!form.brand || !form.model}
          >
            Add to fleet
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}

function Th({ children, right }: { children?: React.ReactNode; right?: boolean }) {
  return (
    <div
      className={cn(
        "text-[11px] font-semibold tracking-[0.07em] uppercase text-muted-foreground",
        right && "text-right",
      )}
    >
      {children}
    </div>
  );
}

export default function AdminFleetPage() {
  const [fleet, setFleet] = useState<Vehicle[]>(FLEET);
  const [sheetOpen, setSheetOpen] = useState(false);

  const cols = "52px 1.6fr 1fr 1.1fr 0.9fr 0.9fr 1fr";

  return (
    <DashShell
      title="Fleet Management"
      maxWidth={1080}
      action={
        <Button onClick={() => setSheetOpen(true)}>
          <Plus className="size-4 mr-2" />
          Add vehicle
        </Button>
      }
    >
      <p className="text-sm text-muted-foreground mb-5">
        <span className="font-mono font-semibold text-foreground">{fleet.length}</span> vehicles in
        fleet
      </p>

      <div className="rounded-xl border border-border overflow-hidden">
        {/* Header */}
        <div
          className="grid gap-3.5 px-5 py-3.5 bg-muted/60 border-b border-border items-center"
          style={{ gridTemplateColumns: cols }}
        >
          <Th />
          <Th>Vehicle</Th>
          <Th>Tier</Th>
          <Th>Status</Th>
          <Th>€/Day</Th>
          <Th>Credits</Th>
          <Th right>Actions</Th>
        </div>

        {fleet.map((c) => (
          <div
            key={c.id}
            className="grid gap-3.5 px-5 py-3 border-b border-border/60 last:border-0 items-center hover:bg-muted/30 transition-colors"
            style={{ gridTemplateColumns: cols }}
          >
            <div className="w-12 rounded overflow-hidden aspect-[4/3] bg-muted">
              {c.img ? (
                <Image
                  src={c.img}
                  alt=""
                  width={96}
                  height={72}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full bg-muted" />
              )}
            </div>
            <div className="min-w-0">
              <p className="text-sm font-semibold truncate">
                {c.brand} {c.model}
              </p>
              <p className="text-xs text-muted-foreground font-mono mt-0.5">
                {c.variant} · {c.year}
              </p>
            </div>
            <TierBadge tier={c.tier} />
            <StatusChip status={c.status} />
            <span className="text-sm font-semibold font-mono">€{c.eur}</span>
            <span className="text-sm font-semibold font-mono">{c.credits}</span>
            <div className="flex items-center gap-1 justify-end">
              <button className="text-xs text-muted-foreground hover:text-foreground transition-colors px-2 py-1">
                Edit
              </button>
              <button
                aria-label="Delete"
                onClick={() => {
                  setFleet((f) => f.filter((x) => x.id !== c.id));
                  toast.success(`${c.brand} ${c.model} removed`);
                }}
                className="size-8 flex items-center justify-center rounded-lg text-muted-foreground hover:text-destructive hover:bg-muted transition-colors"
              >
                <Trash2 className="size-3.5" />
              </button>
            </div>
          </div>
        ))}

        {fleet.length === 0 && (
          <EmptyState
            icon="Car"
            title="Fleet is empty"
            description="Add your first vehicle to get started."
          />
        )}
      </div>

      <AddVehicleSheet
        open={sheetOpen}
        onOpenChange={setSheetOpen}
        onAdd={(f) => {
          if (f.brand && f.model) {
            setFleet((fl) => [
              {
                id: `new_${Date.now()}`,
                brand: f.brand!,
                model: f.model!,
                variant: "",
                tier: (f.tier as Tier) || "SPORT",
                year: 2024,
                engine: "—",
                power: parseInt(String(f.power ?? 0), 10) || 0,
                topSpeed: 0,
                accel: 0,
                torque: 0,
                gearbox: "—",
                seats: 2,
                fuel: "Petrol",
                credits: parseInt(String(f.credits ?? 0), 10) || 0,
                eur: parseInt(String(f.eur ?? 0), 10) || 0,
                status: "AVAILABLE",
                img: null,
                loc: "Lisbon Central",
                blurb: "",
                desc: "",
                highlights: [],
              },
              ...fl,
            ]);
            toast.success("Vehicle added to fleet");
          }
        }}
      />
    </DashShell>
  );
}
