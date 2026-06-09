import { cn } from "@/lib/utils";
import type { VehicleStatus } from "@/types";

const STATUS_STYLES: Record<VehicleStatus, { dot: string; label: string; chip: string }> = {
  AVAILABLE: {
    dot: "bg-success",
    label: "Available",
    chip: "bg-success-subtle text-success",
  },
  RENTED: {
    dot: "bg-info",
    label: "Rented",
    chip: "bg-info-subtle text-info",
  },
  MAINTENANCE: {
    dot: "bg-warning",
    label: "Maintenance",
    chip: "bg-warning-subtle text-warning",
  },
};

interface StatusChipProps {
  status: VehicleStatus;
  className?: string;
}

export function StatusChip({ status, className }: StatusChipProps) {
  const s = STATUS_STYLES[status];
  return (
    <span
      className={cn(
        "inline-flex h-6 items-center gap-1.5 rounded-full px-2.5 text-xs font-medium",
        s.chip,
        className,
      )}
    >
      <span className={cn("size-1.5 rounded-full flex-none", s.dot)} />
      {s.label}
    </span>
  );
}
