import Image from "next/image";
import Link from "next/link";
import { Car } from "lucide-react";
import { TierBadge } from "@/components/ui/tier-badge";
import { cn } from "@/lib/utils";
import type { Vehicle } from "@/types";

interface VehicleCardProps {
  car: Vehicle;
  className?: string;
}

export function VehicleCard({ car, className }: VehicleCardProps) {
  const isRented = car.status === "RENTED";

  return (
    <Link href={`/fleet/${car.id}`} className="block group">
      <article
        className={cn(
          "rounded-xl border border-border bg-card overflow-hidden flex flex-col",
          "shadow-sm transition-all duration-300 ease-out",
          "hover:-translate-y-1 hover:shadow-[0_8px_32px_rgba(0,0,0,0.10)]",
          className,
        )}
      >
        {/* Image */}
        <div className={cn("relative aspect-video bg-muted overflow-hidden", isRented && "opacity-60")}>
          {car.img ? (
            <Image
              src={car.img}
              alt={`${car.brand} ${car.model}`}
              fill
              className="object-cover"
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            />
          ) : (
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-2">
              <Car className="size-8 text-muted-foreground/40" strokeWidth={1} />
              <span className="text-xs font-medium text-muted-foreground/50">{car.brand}</span>
            </div>
          )}

          {/* Tier badge overlaid on image */}
          <div className="absolute top-3 left-3 z-10">
            <TierBadge tier={car.tier} className="backdrop-blur-sm bg-white/85 shadow-sm" />
          </div>

          {/* RENTED indicator */}
          {isRented && (
            <div className="absolute top-3 right-3 z-10 bg-background/90 backdrop-blur-sm border border-border rounded-full px-2.5 h-6 flex items-center text-[10px] font-semibold text-muted-foreground tracking-wide uppercase">
              Rented
            </div>
          )}
        </div>

        {/* Content */}
        <div className="flex flex-col gap-3 p-5 flex-1">
          <div>
            <h3 className="text-sm leading-snug">
              <span className="font-serif font-normal">{car.brand} {car.model}</span>
              <span className="text-muted-foreground font-sans font-normal"> {car.variant}</span>
            </h3>
          </div>

          <p className="text-xs text-muted-foreground font-mono">
            {car.year} · {car.engine.split(" ")[0]} · {car.power} HP
          </p>

          <div className="mt-auto pt-3 border-t border-border">
            {isRented ? (
              <span className="text-xs text-muted-foreground font-mono">Currently rented</span>
            ) : (
              <div className="flex items-baseline gap-1.5">
                <span className="text-base font-semibold font-mono">{car.credits}</span>
                <span className="text-xs text-muted-foreground">credits/day</span>
                <span className="text-xs text-muted-foreground font-mono ml-auto">≈ €{car.eur}/day</span>
              </div>
            )}
          </div>
        </div>
      </article>
    </Link>
  );
}
