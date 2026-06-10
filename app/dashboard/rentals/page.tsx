"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Car, ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Button, buttonVariants } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { SegmentedControl } from "@/components/primitives/segmented-control";
import { EmptyState } from "@/components/primitives/empty-state";
import { useApp } from "@/lib/context";
import { carById } from "@/lib/data";
import { cn } from "@/lib/utils";
import type { Rental, RentalStatus as RentalStatusType } from "@/types";

const TABS: RentalStatusType[] = ["ACTIVE", "COMPLETED", "CANCELLED"];

function StatusBadge({ status }: { status: RentalStatusType }) {
  if (status === "ACTIVE") {
    return (
      <Badge variant="outline" className="h-7 px-2.5 text-xs border-green-300 bg-green-50 text-green-700">
        Active
      </Badge>
    );
  }
  if (status === "COMPLETED") {
    return (
      <Badge variant="outline" className="h-7 px-2.5 text-xs border-blue-300 bg-blue-50 text-blue-700">
        Completed
      </Badge>
    );
  }
  return (
    <Badge variant="outline" className="h-7 px-2.5 text-xs border-red-300 bg-red-50 text-red-700">
      Cancelled
    </Badge>
  );
}

function RentalCard({ r }: { r: Rental }) {
  const { cancelRental } = useApp();
  const car = carById(r.carId);
  const [open, setOpen] = useState(false);
  const [confirmOpen, setConfirmOpen] = useState(false);
  if (!car) return null;

  return (
    <div className="relative bg-background rounded-xl border border-border p-5 mb-3">
      {/* Status badge — top right */}
      <div className="absolute top-4 right-4">
        <StatusBadge status={r.status} />
      </div>

      <div className="flex gap-5 items-start flex-wrap pr-28">
        <div className="w-27.5 flex-none rounded-lg overflow-hidden aspect-16/10 bg-muted">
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
        <div className="flex-1 min-w-40">
          <h3 className="text-2xl font-medium font-serif leading-tight">
            {car.brand} {car.model}
          </h3>
          <p className="text-sm text-muted-foreground mt-0.5">{car.variant}</p>
          <p className="text-xs text-muted-foreground mt-2">
            {r.start} – {r.end} · {r.days} days
          </p>
        </div>
      </div>

      {/* Actions row */}
      <div className="flex items-center gap-3 mt-4">
        {r.status === "ACTIVE" && (
          <button
            onClick={() => setConfirmOpen(true)}
            className={cn(
              "text-xs h-7 px-3 rounded-md border border-border text-foreground",
              "hover:text-destructive hover:border-destructive/40 transition-colors",
            )}
          >
            Cancel rental
          </button>
        )}
        <button
          onClick={() => setOpen((o) => !o)}
          className="flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground transition-colors"
        >
          View details
          <motion.span
            animate={{ rotate: open ? 180 : 0 }}
            transition={{ type: "spring", stiffness: 400, damping: 30 }}
            className="inline-flex"
          >
            <ChevronDown className="size-3.5" />
          </motion.span>
        </button>
      </div>

      {/* Animated details panel */}
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            key="details"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className="overflow-hidden"
          >
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-4">
              {[
                { label: "Pickup location", value: r.loc },
                { label: "Total charged", value: `€${r.eur.toLocaleString()}` },
                { label: "Engine", value: car.engine },
                { label: "Power", value: `${car.power} HP` },
                { label: "Fuel", value: car.fuel },
                { label: "Seats", value: `${car.seats}` },
              ].map(({ label, value }) => (
                <div key={label}>
                  <p className="text-[10px] font-medium tracking-widest uppercase text-muted-foreground mb-1">
                    {label}
                  </p>
                  <p className="text-sm font-medium text-foreground">{value}</p>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Cancel confirmation dialog */}
      <Dialog open={confirmOpen} onOpenChange={setConfirmOpen}>
        <DialogContent className="sm:max-w-sm">
          <DialogHeader>
            <DialogTitle>Cancel rental</DialogTitle>
            <DialogDescription>
              Are you sure you want to cancel your{" "}
              <span className="text-foreground font-medium">
                {car.brand} {car.model}
              </span>
              ? The amount of €{r.eur.toLocaleString()} will be refunded to your wallet.
            </DialogDescription>
          </DialogHeader>
          <div className="flex items-center gap-2 justify-end mt-2">
            <Button variant="ghost" size="sm" onClick={() => setConfirmOpen(false)}>
              Keep rental
            </Button>
            <Button
              variant="destructive"
              size="sm"
              onClick={() => {
                cancelRental(r.id, r.eur);
                setConfirmOpen(false);
              }}
            >
              Yes, cancel
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}

export default function RentalsPage() {
  const { rentals } = useApp();
  const [tab, setTab] = useState<RentalStatusType>("ACTIVE");
  const list = rentals.filter((r) => r.status === tab);

  return (
    <>
      <SegmentedControl
        id="rentals-tabs"
        options={TABS.map((t) => ({
          key: t,
          label: t.charAt(0) + t.slice(1).toLowerCase(),
        }))}
        value={tab}
        onChange={(k) => setTab(k as RentalStatusType)}
        className="mb-7"
      />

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
              </Link>
            ) : undefined
          }
        />
      ) : (
        list.map((r) => <RentalCard key={r.id} r={r} />)
      )}
    </>
  );
}
