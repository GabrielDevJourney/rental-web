"use client";

import Link from "next/link";
import Image from "next/image";
import { Wallet, Car, Calendar, Settings } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { TransactionRow } from "@/components/layout/transaction-row";
import { useApp } from "@/lib/context";
import { carById } from "@/lib/data";
import { cn } from "@/lib/utils";

function QuickAction({
  icon: Icon,
  title,
  sub,
  href,
}: {
  icon: React.ComponentType<{ className?: string; strokeWidth?: number }>;
  title: string;
  sub: string;
  href: string;
}) {
  return (
    <Link
      href={href}
      className={cn(
        "flex flex-col gap-2.5 p-4 rounded-xl border border-border bg-background",
        "hover:border-foreground/20 hover:shadow-sm transition-all duration-150 text-left",
      )}
    >
      <div className="size-9 rounded-lg border border-border flex items-center justify-center">
        <Icon className="size-4" strokeWidth={1.5} />
      </div>
      <div>
        <p className="text-sm font-medium text-foreground">{title}</p>
        <p className="text-xs text-muted-foreground mt-0.5">{sub}</p>
      </div>
    </Link>
  );
}

export default function DashboardPage() {
  const { user, balance, transactions, rentals, cancelRental } = useApp();
  const active = rentals.find((r) => r.status === "ACTIVE");
  const activeCar = active ? carById(active.carId) : null;
  const daysLeft = active
    ? Math.max(
        0,
        Math.round((new Date(active.end).getTime() - new Date("2026-06-09").getTime()) / 86400000),
      )
    : 0;
  const completed = rentals.filter((r) => r.status === "COMPLETED").length;

  return (
    <>
      {/* Welcome */}
      <div className="mb-7">
        <p className="text-xs font-medium tracking-[0.08em] uppercase text-muted-foreground">
          Welcome back
        </p>
        <h1 className="text-5xl font-medium leading-tight mt-1">{user.first}.</h1>
      </div>

      {/* Active rental */}
      {active && activeCar ? (
        <div className="bg-primary text-primary-foreground rounded-xl p-6 mb-6 flex gap-5 items-center flex-wrap shadow-[0_4px_20px_rgba(0,0,0,0.14)]">
          <div className="w-36 flex-none rounded-lg overflow-hidden aspect-16/10 bg-white/5">
            {activeCar.img ? (
              <Image
                src={activeCar.img}
                alt={activeCar.model}
                width={300}
                height={188}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center">
                <Car className="size-8 text-primary-foreground/30" strokeWidth={1} />
              </div>
            )}
          </div>
          <div className="flex-1 min-w-45">
            <div className="flex items-center gap-2 mb-1.5">
              <span className="inline-flex items-center gap-1.5 text-xs font-medium px-2.5 h-6 rounded-full bg-green-500/20 text-green-300">
                <span className="size-1.5 rounded-full bg-green-400" />
                Active
              </span>
              <span className="text-xs text-primary-foreground/50">{active.loc}</span>
            </div>
            <h3 className="text-lg font-medium text-primary-foreground">
              {activeCar.brand} {activeCar.model}
            </h3>
            <p className="text-sm text-primary-foreground/55 mt-1">
              {active.start} – {active.end} · {active.days} days
            </p>
          </div>
          <div className="text-right">
            <div className="text-[44px] text-primary-foreground leading-none font-medium tabular-nums">
              {daysLeft}
            </div>
            <div className="text-xs font-medium tracking-[0.08em] uppercase text-primary-foreground/50 mt-0.5">
              Days remaining
            </div>
            <button
              onClick={() => cancelRental(active.id, active.eur)}
              className="text-xs text-primary-foreground/70 hover:text-primary-foreground transition-colors mt-3 block ml-auto border border-primary-foreground/30 rounded-md px-2.5 py-1"
            >
              Cancel rental
            </button>
          </div>
        </div>
      ) : (
        <div className="rounded-xl border border-border bg-background p-5 mb-6 flex items-center justify-between gap-4">
          <div>
            <p className="text-sm font-medium">No active rental</p>
            <p className="text-xs text-muted-foreground mt-0.5">Your next drive is one tap away.</p>
          </div>
          <Link href="/fleet" className={cn(buttonVariants({ size: "sm" }))}>
            Browse Fleet
          </Link>
        </div>
      )}

      {/* Stats row — 2 cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
        <Link
          href="/dashboard/wallet"
          className={cn(
            "bg-background rounded-xl border border-foreground/20 ring-1 ring-foreground/5 p-5 flex flex-col gap-2 min-h-35 justify-between",
            "hover:border-foreground/30 transition-colors cursor-pointer",
          )}
        >
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-medium tracking-widest uppercase text-muted-foreground">
              Wallet balance
            </span>
            <Wallet className="size-4 text-muted-foreground" strokeWidth={1.5} />
          </div>
          <div>
            <div className="text-4xl font-medium leading-none tabular-nums">
              €{balance.toLocaleString()}
            </div>
          </div>
        </Link>

        <Link
          href="/dashboard/rentals"
          className={cn(
            "bg-background rounded-xl border border-border p-5 flex flex-col gap-2 min-h-35 justify-between",
            "hover:border-foreground/30 transition-colors cursor-pointer",
          )}
        >
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-medium tracking-widest uppercase text-muted-foreground">
              Total rentals
            </span>
            <Car className="size-4 text-muted-foreground" strokeWidth={1.5} />
          </div>
          <div>
            <div className="text-4xl font-medium leading-none tabular-nums">{completed}</div>
          </div>
        </Link>
      </div>

      {/* Quick actions */}
      <h2 className="text-base font-medium mb-4">Quick actions</h2>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-8">
        <QuickAction icon={Car} title="Book a car" sub="Browse the fleet" href="/fleet" />
        <QuickAction
          icon={Wallet}
          title="Add funds"
          sub="Top up your wallet"
          href="/dashboard/wallet"
        />
        <QuickAction
          icon={Calendar}
          title="My rentals"
          sub="Active & past trips"
          href="/dashboard/rentals"
        />
        <QuickAction
          icon={Settings}
          title="Settings"
          sub="Profile & security"
          href="/dashboard/settings"
        />
      </div>

      {/* Recent activity */}
      <div className="flex items-center justify-between mb-2">
        <h2 className="text-base font-medium">Recent activity</h2>
        <Link
          href="/dashboard/wallet"
          className="text-xs font-medium text-foreground hover:text-muted-foreground transition-colors"
        >
          View all transactions
        </Link>
      </div>
      <div>
        {transactions.slice(0, 5).map((tx) => (
          <TransactionRow key={tx.id} tx={tx} />
        ))}
      </div>
    </>
  );
}
