"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ChevronDown, ChevronUp, Car, ArrowRight } from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import { DashShell } from "@/components/layout/dash-shell";

import { EmptyState } from "@/components/ui/empty-state";
import { useApp } from "@/lib/context";
import { carById } from "@/lib/data";
import { cn } from "@/lib/utils";
import type { Rental, RentalStatus as RentalStatusType } from "@/types";

const TABS: RentalStatusType[] = ["ACTIVE", "COMPLETED", "CANCELLED"];

const STATUS_STYLES: Record<RentalStatusType, string> = {
  ACTIVE: "bg-green-500/10 text-green-700",
  COMPLETED: "bg-blue-500/10 text-blue-700",
  CANCELLED: "bg-muted text-muted-foreground",
};

function RentalCard({ r }: { r: Rental }) {
  const { cancelRental } = useApp();
  const car = carById(r.carId);
  const [open, setOpen] = useState(false);
  if (!car) return null;

  return (
    <div className="bg-card rounded-xl border border-border p-5 mb-3">
      <div className="flex gap-5 items-center flex-wrap">
        <div className="w-[110px] flex-none rounded-lg overflow-hidden aspect-[16/10] bg-muted">
          {car.img ? (
            <Image
              src={car.img}
              alt={car.model}
              width={220}
              height={138}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center">
              <Car className="size-6 text-muted-foreground/30" strokeWidth={1} />
            </div>
          )}
        </div>
        <div className="flex-1 min-w-[180px]">
          <div className="flex items-center justify-between mb-1.5 gap-3 flex-wrap">
            <h3 className="text-sm font-semibold">
              {car.brand} {car.model}{" "}
              <span className="text-muted-foreground font-normal">{car.variant}</span>
            </h3>
            <span
              className={cn(
                "text-xs font-semibold px-2.5 h-6 inline-flex items-center rounded-full",
                STATUS_STYLES[r.status],
              )}
            >
              {r.status.charAt(0) + r.status.slice(1).toLowerCase()}
            </span>
          </div>
          <p className="text-xs font-mono text-muted-foreground">
            {r.start} – {r.end} · {r.days} days
          </p>
          <p className="text-xs font-mono text-muted-foreground mt-0.5">
            {r.credits.toLocaleString()} credits · €{r.eur.toLocaleString()}
          </p>
        </div>
        <div className="flex items-center gap-2">
          {r.status === "ACTIVE" && (
            <Button
              variant="destructive"
              size="sm"
              onClick={() => cancelRental(r.id, r.credits)}
              className="text-xs h-8"
            >
              Cancel
            </Button>
          )}
          <button
            onClick={() => setOpen((o) => !o)}
            className="flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground transition-colors"
          >
            {open ? "Hide" : "View"} details
            {open ? <ChevronUp className="size-3.5" /> : <ChevronDown className="size-3.5" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="mt-4 pt-4 border-t border-border/60 grid grid-cols-1 sm:grid-cols-3 gap-4">
          {[
            { label: "Pickup location", value: r.loc },
            { label: "Return date", value: r.end, mono: true },
            {
              label: "Credits debited",
              value: `${r.credits.toLocaleString()} credits`,
              mono: true,
            },
          ].map(({ label, value, mono }) => (
            <div key={label}>
              <p className="text-[10px] font-semibold tracking-[0.1em] uppercase text-muted-foreground mb-1">
                {label}
              </p>
              <p className={cn("text-sm font-medium text-foreground", mono && "font-mono")}>
                {value}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default function RentalsPage() {
  const { rentals } = useApp();
  const [tab, setTab] = useState<RentalStatusType>("ACTIVE");
  const list = rentals.filter((r) => r.status === tab);
  const counts = Object.fromEntries(
    TABS.map((t) => [t, rentals.filter((r) => r.status === t).length]),
  );

  return (
    <DashShell title="My Rentals" maxWidth={860}>
      {/* Tab bar */}
      <div className="flex items-center gap-1 bg-muted p-1 rounded-lg mb-7 w-fit">
        {TABS.map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={cn(
              "h-8 px-4 rounded-md text-xs font-semibold transition-all duration-150",
              tab === t
                ? "bg-background text-foreground shadow-sm"
                : "text-muted-foreground hover:text-foreground",
            )}
          >
            {t.charAt(0) + t.slice(1).toLowerCase()}{" "}
            <span className="font-mono opacity-60">{counts[t]}</span>
          </button>
        ))}
      </div>

      {list.length === 0 ? (
        <EmptyState
          icon="Calendar"
          title={`No ${tab.toLowerCase()} rentals`}
          description={
            tab === "ACTIVE"
              ? "Your active rentals will appear here once you book a car."
              : `You have no ${tab.toLowerCase()} rentals yet.`
          }
          action={
            tab === "ACTIVE" ? (
              <Link href="/fleet" className={buttonVariants()}>
                Browse Fleet
                <ArrowRight className="size-3.5 ml-1.5" />
              </Link>
            ) : undefined
          }
        />
      ) : (
        list.map((r) => <RentalCard key={r.id} r={r} />)
      )}
    </DashShell>
  );
}
