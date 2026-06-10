"use client";

import { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { ChevronLeft, ChevronRight, SlidersHorizontal, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Breadcrumb,
  BreadcrumbList,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbSeparator,
  BreadcrumbPage,
} from "@/components/primitives/breadcrumb";
import { VehicleCard } from "@/components/layout/vehicle-card";
import { TierFilter } from "@/components/fleet/tier-filter";
import { EmptyState } from "@/components/primitives/empty-state";
import { FLEET } from "@/lib/data";
import { cn } from "@/lib/utils";
import type { Tier } from "@/types";

const SORTS = [
  { value: "price-asc", label: "Price: low to high" },
  { value: "price-desc", label: "Price: high to low" },
  { value: "power-desc", label: "Power: high to low" },
  { value: "year-desc", label: "Newest first" },
] as const;

type SortKey = (typeof SORTS)[number]["value"];
const PER = 9;

function SortMenu({ value, onChange }: { value: SortKey; onChange: (v: SortKey) => void }) {
  const [open, setOpen] = useState(false);
  const cur = SORTS.find((s) => s.value === value);

  return (
    <div className="relative">
      <button
        onClick={() => setOpen((o) => !o)}
        className={cn(
          "h-8 px-3 flex items-center gap-2 rounded-lg border border-border text-xs font-semibold",
          "text-muted-foreground hover:text-foreground hover:border-foreground/30 transition-colors",
        )}
      >
        <SlidersHorizontal className="size-3.5" />
        {cur?.label ?? "Sort"}
      </button>
      {open && (
        <>
          <div className="fixed inset-0 z-30" onClick={() => setOpen(false)} />
          <div className="absolute right-0 top-[calc(100%+8px)] z-40 w-56 rounded-xl border border-border bg-background shadow-[0_4px_20px_rgba(0,0,0,0.08)] p-1.5">
            {SORTS.map((s) => (
              <button
                key={s.value}
                onClick={() => {
                  onChange(s.value);
                  setOpen(false);
                }}
                className={cn(
                  "w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-sm transition-colors",
                  s.value === value
                    ? "font-semibold text-foreground bg-muted"
                    : "font-medium text-muted-foreground hover:bg-muted hover:text-foreground",
                )}
              >
                {s.label}
                {s.value === value && <Check className="size-3.5" />}
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

const VALID_TIERS: Array<Tier | "ALL"> = ["ALL", "DAILY", "SPORT", "TRACK", "EXCLUSIVE"];

function FleetPageInner() {
  const searchParams = useSearchParams();
  const [tier, setTier] = useState<Tier | "ALL">("ALL");
  const [sort, setSort] = useState<SortKey>("price-asc");
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const t = searchParams.get("tier") as Tier | null;
    setTier(t && VALID_TIERS.includes(t) ? t : "ALL");
  }, [searchParams]);

  useEffect(() => {
    setLoading(true);
    const t = setTimeout(() => setLoading(false), 500);
    return () => clearTimeout(t);
  }, [tier]);

  useEffect(() => {
    setPage(1);
  }, [tier, sort]);

  let cars = FLEET.filter((c) => tier === "ALL" || c.tier === tier);
  cars = [...cars].sort((a, b) => {
    if (sort === "price-asc") return a.eur - b.eur;
    if (sort === "price-desc") return b.eur - a.eur;
    if (sort === "power-desc") return b.power - a.power;
    if (sort === "year-desc") return b.year - a.year;
    return 0;
  });

  const total = cars.length;
  const pages = Math.max(1, Math.ceil(total / PER));
  const shown = cars.slice((page - 1) * PER, page * PER);

  return (
    <div className="max-w-300 mx-auto px-6 md:px-8 pt-9 pb-20">
      {/* Breadcrumb */}
      <Breadcrumb className="mb-5">
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink href="/">Home</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>Fleet</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <div className="mb-7">
        <p className="text-sm text-muted-foreground mt-2">
          <span className="font-mono font-medium text-foreground">{total}</span> cars available
          {tier !== "ALL" && (
            <>
              {" "}
              in <span className="font-medium text-foreground">{tier.charAt(0) + tier.slice(1).toLowerCase()}</span>
            </>
          )}
        </p>
      </div>

      {/* Filter bar */}
      <div className="sticky top-(--nav-height) z-40 bg-background/95 backdrop-blur-sm py-3 mb-7 flex items-center justify-between gap-4 flex-wrap">
        <TierFilter active={tier} onChange={setTier} />
        <SortMenu value={sort} onChange={setSort} />
      </div>

      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="rounded-xl bg-muted animate-pulse aspect-4/3" />
          ))}
        </div>
      ) : total === 0 ? (
        <EmptyState
          icon="Car"
          title={`No ${tier} cars available right now.`}
          description="Check back soon, or browse the full fleet — new keys arrive weekly."
          action={
            <Button variant="secondary" onClick={() => setTier("ALL")}>
              Browse full fleet
            </Button>
          }
        />
      ) : (
        <>
          <div
            key={`grid-${tier}-${sort}-${page}`}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {shown.map((car, i) => (
              <div
                key={car.id}
                className="animate-in fade-in slide-in-from-bottom-3 fill-mode-backwards"
                style={{ animationDuration: "420ms", animationDelay: `${i * 50}ms` }}
              >
                <VehicleCard car={car} />
              </div>
            ))}
          </div>

          {pages > 1 && (
            <div className="flex items-center justify-center gap-1.5 mt-12">
              <button
                disabled={page === 1}
                onClick={() => setPage((p) => p - 1)}
                aria-label="Previous page"
                className="size-9 flex items-center justify-center rounded-lg border border-border text-muted-foreground hover:text-foreground hover:border-foreground/30 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
              >
                <ChevronLeft className="size-4" />
              </button>
              {Array.from({ length: pages }).map((_, i) => (
                <button
                  key={i}
                  onClick={() => setPage(i + 1)}
                  className={cn(
                    "size-9 rounded-lg font-semibold font-mono text-sm transition-colors",
                    page === i + 1
                      ? "bg-primary text-primary-foreground"
                      : "border border-border text-muted-foreground hover:text-foreground hover:border-foreground/30",
                  )}
                >
                  {i + 1}
                </button>
              ))}
              <button
                disabled={page === pages}
                onClick={() => setPage((p) => p + 1)}
                aria-label="Next page"
                className="size-9 flex items-center justify-center rounded-lg border border-border text-muted-foreground hover:text-foreground hover:border-foreground/30 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
              >
                <ChevronRight className="size-4" />
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}

export default function FleetPage() {
  return (
    <Suspense>
      <FleetPageInner />
    </Suspense>
  );
}
