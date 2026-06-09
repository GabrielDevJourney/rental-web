"use client";

import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface BalanceCardProps {
  balance: number;
  onAddCredits: () => void;
  className?: string;
}

export function BalanceCard({ balance, onAddCredits, className }: BalanceCardProps) {
  const eur = Math.round(balance * 0.75);

  return (
    <div
      className={cn(
        "rounded-2xl bg-primary text-primary-foreground px-6 py-14 text-center",
        "shadow-[0_12px_48px_rgba(0,0,0,0.22)]",
        className,
      )}
    >
      <p className="text-xs font-semibold tracking-[0.12em] uppercase text-primary-foreground/50 mb-2">
        Your balance
      </p>
      <p className="font-mono tabular-nums leading-none text-[clamp(56px,9vw,88px)] font-semibold text-primary-foreground">
        {balance.toLocaleString()}
      </p>
      <p className="text-lg font-medium text-primary-foreground/50 mt-1">credits</p>
      <p className="font-mono text-sm text-primary-foreground/40 mt-1">≈ €{eur.toLocaleString()}</p>
      <div className="mt-6">
        <Button
          onClick={onAddCredits}
          className="bg-primary-foreground text-primary hover:bg-primary-foreground/90 w-48 h-11 font-semibold"
        >
          <Plus className="size-4 mr-2" />
          Add credits
        </Button>
      </div>
    </div>
  );
}
