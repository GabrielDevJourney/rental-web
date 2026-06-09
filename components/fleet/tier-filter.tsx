"use client";

import { cn } from "@/lib/utils";
import type { Tier } from "@/types";

const TIERS: { value: Tier | "ALL"; label: string; sub?: string }[] = [
  { value: "ALL", label: "All" },
  { value: "DAILY", label: "DAILY", sub: "Everyday" },
  { value: "SPORT", label: "SPORT", sub: "Performance" },
  { value: "TRACK", label: "TRACK", sub: "Circuit" },
  { value: "EXCLUSIVE", label: "EXCLUSIVE", sub: "Rare" },
];

const ACTIVE_STYLES: Record<Tier | "ALL", string> = {
  ALL: "bg-primary text-primary-foreground",
  DAILY: "bg-[#EDECEA] text-[#525252] border border-[#D8D5D0]",
  SPORT: "bg-[#FFF7ED] text-[#C2410C] border border-[#FED7AA]",
  TRACK: "bg-primary text-primary-foreground",
  EXCLUSIVE: "bg-primary text-[#D4AF37]",
};

interface TierFilterProps {
  active: Tier | "ALL";
  onChange: (tier: Tier | "ALL") => void;
}

export function TierFilter({ active, onChange }: TierFilterProps) {
  return (
    <div className="flex items-center gap-2 flex-wrap">
      {TIERS.map(({ value, label, sub }) => (
        <button
          key={value}
          onClick={() => onChange(value)}
          className={cn(
            "h-8 px-3.5 rounded-full text-xs font-semibold tracking-[0.04em] transition-all duration-150 border",
            active === value
              ? ACTIVE_STYLES[value]
              : "bg-background text-muted-foreground border-border hover:border-foreground/30 hover:text-foreground",
          )}
        >
          {label}
          {sub && <span className="font-normal opacity-50 ml-1">· {sub}</span>}
        </button>
      ))}
    </div>
  );
}
