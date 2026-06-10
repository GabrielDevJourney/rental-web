import Image from "next/image";
import Link from "next/link";
import { Car } from "lucide-react";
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
          "rounded-xl overflow-hidden flex flex-col border border-border",
          "shadow-sm transition-all duration-300 ease-out",
          "hover:-translate-y-1 hover:shadow-[0_8px_32px_rgba(0,0,0,0.10)]",
          className,
        )}
      >
        {/* Header */}
        <div className="px-6 pt-6 pb-5">
          <span className="text-[12px] uppercase tracking-wider font-sans font-medium text-muted-foreground">
            {car.tier}
          </span>

          <h3 className="mt-2.5 text-2xl font-serif font-normal">
            {car.brand} {car.model}
          </h3>

          {car.variant && (
            <p className="mt-1 text-sm text-muted-foreground font-sans">{car.variant}</p>
          )}

          <p className="mt-4 text-xs font-medium text-muted-foreground font-sans tracking-wide">
            {car.engine.split(" ")[0]}&nbsp;&nbsp;·&nbsp;&nbsp;{car.power}{" "}
            HP&nbsp;&nbsp;·&nbsp;&nbsp;{car.accel}s 0–100
          </p>
        </div>

        {/* Image */}
        <div
          className={cn(
            "relative mx-4 rounded-lg overflow-hidden aspect-video",
            "bg-linear-to-b from-muted/30 to-muted/70",
            isRented && "opacity-50",
          )}
        >
          {car.img ? (
            <Image
              src={car.img}
              alt={`${car.brand} ${car.model}`}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            />
          ) : (
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-2">
              <Car className="size-8 text-muted-foreground/40" strokeWidth={1} />
              <span className="text-xs text-muted-foreground/50">{car.brand}</span>
            </div>
          )}

          {isRented && (
            <div className="absolute top-3 right-3 z-10 bg-background/90 backdrop-blur-sm border border-border rounded-full px-2.5 h-6 flex items-center text-[10px] font-semibold text-muted-foreground tracking-wide uppercase">
              Rented
            </div>
          )}
        </div>

        {/* Price */}
        <div className="px-6 pt-5 pb-6">
          {isRented ? (
            <span className="text-xs text-muted-foreground font-sans">Currently rented</span>
          ) : (
            <span className="text-base font-medium font-sans">
              €{car.eur}&nbsp;
              <span className="text-xs font-normal text-muted-foreground">/ day</span>
            </span>
          )}
        </div>
      </article>
    </Link>
  );
}
