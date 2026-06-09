"use client";

import Link from "next/link";
import Image from "next/image";
import { Wallet, Car, Shield, Calendar, Settings, ArrowRight } from "lucide-react";
import { buttonVariants, Button } from "@/components/ui/button";
import { DashShell } from "@/components/layout/dash-shell";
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
      <div className="size-9 rounded-lg border border-border bg-muted flex items-center justify-center">
        <Icon className="size-4" strokeWidth={1.5} />
      </div>
      <div>
        <p className="text-sm font-semibold text-foreground">{title}</p>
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
    <DashShell>
      {/* Welcome */}
      <div className="mb-7">
        <p className="text-xs font-semibold tracking-[0.08em] uppercase text-muted-foreground">
          Welcome back
        </p>
        <h1 className="text-display-lg font-semibold leading-tight mt-1">{user.first}.</h1>
      </div>

      {/* Active rental */}
      {active && activeCar ? (
        <div className="bg-primary text-primary-foreground rounded-xl p-6 mb-6 flex gap-5 items-center flex-wrap shadow-[0_4px_20px_rgba(0,0,0,0.14)]">
          <div className="w-36 flex-none rounded-lg overflow-hidden aspect-[16/10] bg-white/5">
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
          <div className="flex-1 min-w-[180px]">
            <div className="flex items-center gap-2 mb-1.5">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 h-6 rounded-full bg-green-500/20 text-green-300">
                <span className="size-1.5 rounded-full bg-green-400" />
                Active
              </span>
              <span className="text-xs font-mono text-primary-foreground/50">{active.loc}</span>
            </div>
            <h3 className="text-lg font-semibold text-primary-foreground">
              {activeCar.brand} {activeCar.model}
            </h3>
            <p className="text-sm font-mono text-primary-foreground/55 mt-1">
              {active.start} – {active.end} · {active.days} days
            </p>
          </div>
          <div className="text-right">
            <div className="font-mono text-[44px] text-primary-foreground leading-none font-semibold tabular-nums">
              {daysLeft}
            </div>
            <div className="text-xs font-semibold tracking-[0.08em] uppercase text-primary-foreground/50 mt-0.5">
              Days remaining
            </div>
            <button
              onClick={() => cancelRental(active.id, active.credits)}
              className="text-xs text-primary-foreground/70 hover:text-primary-foreground transition-colors mt-3 block ml-auto"
            >
              Cancel rental
            </button>
          </div>
        </div>
      ) : (
        <div className="rounded-xl border border-border bg-background p-5 mb-6 flex items-center justify-between gap-4">
          <div>
            <p className="text-sm font-semibold">No active rental</p>
            <p className="text-xs text-muted-foreground mt-0.5">Your next drive is one tap away.</p>
          </div>
          <Link href="/fleet" className={cn(buttonVariants({ size: "sm" }))}>
            Browse Fleet
            <ArrowRight className="size-3.5 ml-1.5" />
          </Link>
        </div>
      )}

      {/* Stats row */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
        {[
          {
            label: "Wallet balance",
            icon: Wallet,
            primary: balance.toLocaleString(),
            sub: `≈ €${Math.round(balance * 0.75).toLocaleString()}`,
            link: { href: "/dashboard/wallet", label: "Add credits" },
            isPrimary: true,
          },
          {
            label: "Total rentals",
            icon: Car,
            primary: completed,
            sub: "trips completed",
            link: { href: "/dashboard/rentals", label: "View history" },
            isPrimary: false,
          },
          {
            label: "Member since",
            icon: Shield,
            primary: user.since,
            isMono: false,
            sub: "account active",
            link: { href: "/dashboard/settings", label: "Account settings" },
            isPrimary: false,
          },
        ].map(({ label, icon: Icon, primary, sub, link, isMono = true, isPrimary }) => (
          <div
            key={label}
            className={cn(
              "bg-card rounded-xl border p-5 flex flex-col gap-2 min-h-[140px] justify-between",
              isPrimary ? "border-foreground/20 ring-1 ring-foreground/5" : "border-border",
            )}
          >
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-semibold tracking-[0.1em] uppercase text-muted-foreground">
                {label}
              </span>
              <Icon className="size-4 text-muted-foreground" strokeWidth={1.5} />
            </div>
            <div>
              <div
                className={cn(
                  "text-4xl font-semibold leading-none",
                  isMono && "font-mono tabular-nums",
                )}
              >
                {primary}
              </div>
              <div className="text-xs text-muted-foreground mt-1.5">{sub}</div>
            </div>
            {isPrimary ? (
              <Link href={link.href} className={cn(buttonVariants({ size: "sm", variant: "outline" }), "w-fit")}>
                {link.label}
                <ArrowRight className="size-3.5 ml-1" />
              </Link>
            ) : (
              <Link
                href={link.href}
                className="text-xs font-semibold text-foreground hover:text-muted-foreground transition-colors"
              >
                {link.label} →
              </Link>
            )}
          </div>
        ))}
      </div>

      {/* Quick actions */}
      <h2 className="text-base font-semibold mb-4">Quick actions</h2>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-8">
        <QuickAction icon={Car} title="Book a car" sub="Browse the fleet" href="/fleet" />
        <QuickAction
          icon={Wallet}
          title="Add credits"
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
        <h2 className="text-base font-semibold">Recent activity</h2>
        <Link
          href="/dashboard/wallet"
          className="text-xs font-semibold text-foreground hover:text-muted-foreground transition-colors"
        >
          View all transactions
        </Link>
      </div>
      <div>
        {transactions.slice(0, 5).map((tx) => (
          <TransactionRow key={tx.id} tx={tx} />
        ))}
      </div>
    </DashShell>
  );
}
