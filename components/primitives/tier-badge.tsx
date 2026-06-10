import { cn } from "@/lib/utils";
import type { Tier } from "@/types";

const TIER_STYLES: Record<Tier, string> = {
  DAILY: "border-border text-muted-foreground",
  SPORT: "border-border text-foreground",
  TRACK: "border-foreground/40 text-foreground",
  EXCLUSIVE: "border-foreground text-foreground",
};

interface TierBadgeProps {
  tier: Tier;
  className?: string;
}

export function TierBadge({ tier, className }: TierBadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex h-5.5 items-center rounded-full border px-2 text-[10.5px] font-medium tracking-[0.06em] uppercase whitespace-nowrap",
        TIER_STYLES[tier],
        className,
      )}
    >
      {tier}
    </span>
  );
}
