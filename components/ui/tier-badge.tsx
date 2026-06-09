import { cn } from "@/lib/utils";
import type { Tier } from "@/types";

const TIER_STYLES: Record<Tier, string> = {
  DAILY: "bg-[#EDECEA] text-[#525252] border border-[#D8D5D0]",
  SPORT: "bg-[#FFF7ED] text-[#C2410C] border border-[#FED7AA]",
  TRACK: "bg-primary text-primary-foreground",
  EXCLUSIVE: "bg-primary text-[#D4AF37]",
};

interface TierBadgeProps {
  tier: Tier;
  className?: string;
}

export function TierBadge({ tier, className }: TierBadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex h-[22px] items-center rounded-full px-2 text-[10.5px] font-semibold tracking-[0.06em] uppercase whitespace-nowrap",
        TIER_STYLES[tier],
        className,
      )}
    >
      {tier}
    </span>
  );
}
