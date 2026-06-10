import Link from "next/link";
import { VehicleCard } from "@/components/layout/vehicle-card";
import { FEATURED } from "@/lib/data";

export function FleetPreview() {
  return (
    <section className="max-w-300 mx-auto px-6 md:px-8 pt-24">
      <div className="flex items-end justify-between mb-7">
        <h2 className="text-3xl font-serif font-normal leading-tight">
          Handpicked for performance and precision.
        </h2>
        <Link
          href="/fleet"
          className="text-sm font-medium text-foreground hover:text-muted-foreground transition-colors"
        >
          View all cars
        </Link>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {FEATURED.map((car) => (
          <VehicleCard key={car.id} car={car} />
        ))}
      </div>
    </section>
  );
}
