import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { ChevronLeft, Zap, Gauge, Clock, Users, Fuel, GitFork, MapPin } from "lucide-react";
import { TierBadge } from "@/components/primitives/tier-badge";
import { StatusChip } from "@/components/primitives/status-chip";
import { BookingWidget } from "@/components/fleet/booking-widget";
import { FLEET, carById } from "@/lib/data";

export function generateStaticParams() {
  return FLEET.map((c) => ({ id: c.id }));
}

export default function VehicleDetailPage({ params }: { params: { id: string } }) {
  const car = carById(params.id);
  if (!car) notFound();

  return (
    <div className="max-w-300 mx-auto px-6 md:px-8 pt-7 pb-20">
      <Link
        href="/fleet"
        className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors mb-6"
      >
        <ChevronLeft className="size-4" />
        Fleet
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-[1.85fr_1fr] gap-10 items-start">
        {/* LEFT — Detail */}
        <div>
          <div className="flex items-center gap-3 mb-3">
            <TierBadge tier={car.tier} />
            <span className="text-xs font-mono text-muted-foreground">{car.year}</span>
          </div>

          <h1 className="font-serif text-display-lg leading-tight">
            {car.brand} {car.model} <span className="text-muted-foreground/60">{car.variant}</span>
          </h1>
          <p className="text-lg text-muted-foreground mt-3 max-w-130 leading-relaxed">
            {car.blurb}
          </p>

          {/* Car image */}
          <div className="mt-6 relative rounded-2xl overflow-hidden aspect-video bg-muted">
            {car.img ? (
              <Image
                src={car.img}
                alt={`${car.brand} ${car.model}`}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 700px"
                priority
              />
            ) : (
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-muted-foreground/30 text-sm font-medium">
                  {car.brand} {car.model}
                </span>
              </div>
            )}
          </div>

          {/* Specs */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-5 mt-7 py-6 border-t border-b border-border">
            {[
              { icon: Zap, value: `${car.power} hp`, label: "Power" },
              { icon: Gauge, value: `${car.topSpeed}`, label: "Top km/h" },
              { icon: Clock, value: `${car.accel}s`, label: "0–100 km/h" },
              {
                icon: GitFork,
                value: car.torque ? `${car.torque} Nm` : car.engine.split(" ")[0],
                label: car.torque ? "Torque" : "Engine",
              },
            ].map(({ icon: Icon, value, label }) => (
              <div key={label}>
                <Icon className="size-4 text-muted-foreground mb-2" strokeWidth={1.5} />
                <div className="text-base font-semibold font-mono tabular-nums">{value}</div>
                <div className="text-xs text-muted-foreground mt-0.5">{label}</div>
              </div>
            ))}
          </div>

          {/* Chips */}
          <div className="flex gap-2 flex-wrap mt-5">
            <StatusChip status={car.status} />
            {[
              { icon: Users, label: `${car.seats} seats` },
              { icon: Fuel, label: car.fuel },
              { icon: GitFork, label: car.gearbox },
              { icon: MapPin, label: car.loc },
            ].map(({ icon: Icon, label }) => (
              <span
                key={label}
                className="inline-flex items-center gap-1.5 h-7 px-3 rounded-full border border-border text-xs font-medium text-muted-foreground"
              >
                <Icon className="size-3.5" strokeWidth={1.5} />
                {label}
              </span>
            ))}
          </div>

          {/* Description */}
          <div className="mt-8 max-w-140">
            <h2 className="text-base font-semibold mb-3">About this car</h2>
            <p className="text-sm text-muted-foreground leading-relaxed">{car.desc}</p>
          </div>

          {/* Highlights */}
          <div className="mt-8">
            <h2 className="text-base font-semibold mb-4">Highlights</h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {car.highlights.map(([title, desc], i) => (
                <div key={i} className="bg-card rounded-xl border border-border p-4">
                  <div className="text-sm font-semibold mb-1">{title}</div>
                  <div className="text-xs text-muted-foreground">{desc}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* RIGHT — Booking widget */}
        <div className="sticky top-[calc(var(--nav-height)+24px)]">
          <BookingWidget car={car} />
        </div>
      </div>
    </div>
  );
}
