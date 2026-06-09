"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { MapPin, Calendar } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useApp } from "@/lib/context";
import { LOCATIONS } from "@/lib/data";
import { cn } from "@/lib/utils";
import type { Vehicle } from "@/types";

interface BookingWidgetProps {
  car: Vehicle;
}

export function BookingWidget({ car }: BookingWidgetProps) {
  const router = useRouter();
  const { isLoggedIn } = useApp();

  const today = new Date().toISOString().split("T")[0];
  const defaultEnd = new Date(Date.now() + 3 * 86400000).toISOString().split("T")[0];

  const [location, setLocation] = useState(car.loc);
  const [startDate, setStartDate] = useState(today);
  const [endDate, setEndDate] = useState(defaultEnd);

  const days = Math.max(
    1,
    Math.ceil((new Date(endDate).getTime() - new Date(startDate).getTime()) / 86400000),
  );
  const totalCredits = car.credits * days;
  const totalEur = car.eur * days;

  const handleBook = () => {
    if (!isLoggedIn) {
      router.push("/auth/login");
    } else {
      router.push("/dashboard");
    }
  };

  return (
    <div className="rounded-xl bg-card border border-border p-6 shadow-[0_4px_24px_rgba(0,0,0,0.07)]">
      <h2 className="text-lg font-semibold mb-1">Book this car</h2>
      <p className="text-xs text-muted-foreground mb-5">Pick-up & Return</p>

      {/* Location */}
      <div className="mb-3">
        <label className="text-xs text-muted-foreground mb-1.5 block font-medium">Pick-up location</label>
        <div className="relative">
          <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground pointer-events-none" />
          <select
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            className={cn(
              "w-full h-10 pl-9 pr-3 rounded-lg text-sm font-medium appearance-none",
              "bg-background border border-input text-foreground",
              "focus:outline-none focus:border-ring",
            )}
          >
            {LOCATIONS.map((loc) => (
              <option key={loc} value={loc}>
                {loc}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Dates */}
      <div className="grid grid-cols-2 gap-2 mb-5">
        {[
          { label: "Start date", value: startDate, set: setStartDate, min: today },
          { label: "End date", value: endDate, set: setEndDate, min: startDate },
        ].map(({ label, value, set, min }) => (
          <div key={label}>
            <label className="text-xs text-muted-foreground mb-1.5 block font-medium">{label}</label>
            <div className="relative">
              <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 size-3.5 text-muted-foreground pointer-events-none" />
              <input
                type="date"
                value={value}
                min={min}
                onChange={(e) => set(e.target.value)}
                className={cn(
                  "w-full h-10 pl-8 pr-2 rounded-lg text-xs font-mono",
                  "bg-background border border-input text-foreground",
                  "focus:outline-none focus:border-ring",
                )}
              />
            </div>
          </div>
        ))}
      </div>

      {/* Price summary */}
      <div className="border-t border-border pt-4 mb-5">
        <div key={totalCredits} className="transition-all duration-200 ease-out">
          <p className="text-3xl font-semibold font-mono tabular-nums">
            {totalCredits.toLocaleString()}
            <span className="text-base font-normal text-muted-foreground ml-1">credits</span>
          </p>
          <div className="flex items-center justify-between mt-2 text-xs font-mono text-muted-foreground">
            <span>
              {car.credits} cr × {days} {days === 1 ? "day" : "days"}
            </span>
            <span>≈ €{totalEur.toLocaleString()}</span>
          </div>
        </div>
      </div>

      <Button size="lg" className="w-full h-11 font-semibold" onClick={handleBook}>
        {isLoggedIn ? "Book Now" : "Sign in to Book"}
      </Button>
      <p className="text-xs text-muted-foreground text-center mt-2.5">
        Free cancellation · No charges until pickup
      </p>
    </div>
  );
}
