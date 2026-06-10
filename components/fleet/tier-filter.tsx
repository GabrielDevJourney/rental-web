"use client";

import { cn } from "@/lib/utils";
import type { Tier } from "@/types";

const TIERS: { value: Tier | "ALL"; label: string }[] = [
  { value: "ALL", label: "All" },
  { value: "DAILY", label: "Daily" },
  { value: "SPORT", label: "Sport" },
  { value: "TRACK", label: "Track" },
  { value: "EXCLUSIVE", label: "Exclusive" },
];

interface TierFilterProps {
  active: Tier | "ALL";
  onChange: (tier: Tier | "ALL") => void;
}

export function TierFilter({ active, onChange }: TierFilterProps) {
  return (
    <div className="flex items-center gap-2 flex-wrap">
      {TIERS.map(({ value, label }) => (
        <button
          key={value}
          onClick={() => onChange(value)}
          className={cn(
            "h-8 px-3.5 rounded-full text-xs font-medium tracking-[0.04em] transition-all duration-150 border",
            active === value
              ? "border-foreground text-foreground"
              : "bg-background text-muted-foreground border-border hover:border-foreground/30 hover:text-foreground",
          )}
        >
          {label}
        </button>
      ))}
    </div>
  );
}
