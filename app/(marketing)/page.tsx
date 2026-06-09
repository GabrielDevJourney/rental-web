import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  Wallet01Icon,
  Diamond01Icon,
  Tag01Icon,
  Compass01Icon,
  Car01Icon,
  Calendar01Icon,
  FilterHorizontalIcon,
  Shield01Icon,
  Key01Icon,
} from "@hugeicons/core-free-icons";
import { buttonVariants } from "@/components/ui/button";
import { VehicleCard } from "@/components/layout/vehicle-card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { BRANDS, FEATURES, FLEET, STEPS, STATS, TESTIMONIALS, carById } from "@/lib/data";
import { cn } from "@/lib/utils";

const STEP_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  Compass: (props) => <HugeiconsIcon icon={Compass01Icon} size={20} color="currentColor" strokeWidth={1.5} {...props} />,
  Car: (props) => <HugeiconsIcon icon={Car01Icon} size={20} color="currentColor" strokeWidth={1.5} {...props} />,
  Calendar: (props) => <HugeiconsIcon icon={Calendar01Icon} size={20} color="currentColor" strokeWidth={1.5} {...props} />,
  SlidersHorizontal: (props) => <HugeiconsIcon icon={FilterHorizontalIcon} size={20} color="currentColor" strokeWidth={1.5} {...props} />,
  Shield: (props) => <HugeiconsIcon icon={Shield01Icon} size={20} color="currentColor" strokeWidth={1.5} {...props} />,
  Key: (props) => <HugeiconsIcon icon={Key01Icon} size={20} color="currentColor" strokeWidth={1.5} {...props} />,
};

const FEATURE_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  Wallet: (props) => <HugeiconsIcon icon={Wallet01Icon} size={20} color="currentColor" strokeWidth={1.5} {...props} />,
  Diamond: (props) => <HugeiconsIcon icon={Diamond01Icon} size={20} color="currentColor" strokeWidth={1.5} {...props} />,
  Tag: (props) => <HugeiconsIcon icon={Tag01Icon} size={20} color="currentColor" strokeWidth={1.5} {...props} />,
};

const FEATURED = ["amggt", "f296", "taycan"].map((id) => carById(id)!);
const availableNow = FLEET.filter((c) => c.status === "AVAILABLE").length;

export default function LandingPage() {
  return (
    <div>
      {/* HERO */}
      <section className="max-w-[1200px] mx-auto px-6 md:px-8 pt-20 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-[1.05fr_0.95fr] gap-12 items-center">
          <div>
            <p className="text-xs font-mono text-muted-foreground tracking-widest mb-5">
              Lisbon · Porto · Faro · Madrid · Geneva
            </p>
            <h1 className="font-serif text-display-2xl leading-[0.96] tracking-tight font-normal">
              Drive the cars
              <br />
              you've only seen
              <br />
              in posters.
            </h1>
            <p className="text-lg text-muted-foreground mt-7 max-w-[430px] leading-relaxed">
              Curated performance machines, booked in credits and delivered to your door. No card
              forms. No friction.
            </p>
            <div className="flex gap-3 mt-8 flex-wrap">
              <Link href="/fleet" className={buttonVariants({ size: "lg" })}>
                Browse Fleet
              </Link>
              <Link href="#how" className={cn(buttonVariants({ size: "lg", variant: "ghost" }))}>
                How it works
                <ArrowRight className="size-4 ml-2" />
              </Link>
            </div>
            <div className="flex items-center gap-3 mt-7 text-xs font-mono text-muted-foreground flex-wrap">
              <span className="flex items-center gap-1">
                <span className="text-amber-500">★</span> 4.9 / 5.0
              </span>
              <span className="opacity-40">·</span>
              <span>1,200+ drivers</span>
              <span className="opacity-40">·</span>
              <span className="flex items-center gap-1.5">
                <span className="size-1.5 rounded-full bg-green-500 animate-pulse" />
                {availableNow} cars available now
              </span>
            </div>
          </div>

          {/* Hero image */}
          <div className="relative aspect-square rounded-2xl overflow-hidden">
            <div
              className="absolute left-1/2 bottom-[2%] -translate-x-1/2 w-[78%] h-8 rounded-full z-10"
              style={{
                background:
                  "radial-gradient(ellipse at center, rgba(20,18,10,0.20), transparent 70%)",
                filter: "blur(10px)",
              }}
            />
            <Image
              src="https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=1200&q=85&auto=format&fit=crop"
              alt="Porsche 911 GT3 — flagship"
              width={600}
              height={600}
              className="w-full h-full object-cover"
              priority
            />
            {/* HUD overlay card */}
            <div className="absolute bottom-6 left-4 bg-background/50 backdrop-blur-md border border-border rounded-xl p-3 shadow-lg">
              <p className="text-[10px] font-mono text-muted-foreground uppercase tracking-wider mb-1">
                Featured
              </p>
              <p className="text-sm font-semibold leading-none">Porsche 911 GT3</p>
              <div className="flex items-center gap-2 mt-1.5 text-xs font-mono text-muted-foreground">
                <span>510 hp</span>
                <span className="opacity-40">·</span>
                <span>0–100: 3.4s</span>
                <span className="opacity-40">·</span>
                <span>TRACK</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* BRAND STRIP */}
      <section className="border-t border-b border-border">
        <div className="max-w-[1200px] mx-auto px-6 md:px-8 py-7">
          <p className="text-xs font-semibold tracking-[0.1em] uppercase text-muted-foreground text-center mb-5">
            Partnered with the world's finest manufacturers
          </p>
          <div className="flex justify-between items-center gap-6 flex-wrap">
            {BRANDS.map((b) => (
              <span
                key={b}
                className="font-serif text-[21px] text-muted-foreground/40 flex-[1_1_auto] text-center whitespace-nowrap tracking-[-0.01em]"
              >
                {b}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* FLEET PREVIEW */}
      <section className="max-w-[1200px] mx-auto px-6 md:px-8 pt-20">
        <div className="flex items-end justify-between mb-7">
          <div>
            <h2 className="text-display-xl font-serif font-normal leading-tight">
              Handpicked for
              <br />
              performance and precision.
            </h2>
          </div>
          <Link
            href="/fleet"
            className="text-sm font-semibold text-foreground hover:text-muted-foreground transition-colors"
          >
            View all cars →
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {FEATURED.map((car) => (
            <VehicleCard key={car.id} car={car} />
          ))}
        </div>
      </section>

      {/* FEATURES */}
      <section className="bg-muted/40 border-t border-b border-border mt-20" id="how">
        <div className="max-w-[1200px] mx-auto px-6 md:px-8 py-20">
          <div className="text-center mb-14">
            <h2 className="text-display-xl font-serif font-normal leading-tight">
              Simple. Intentional. Yours.
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-12">
            {FEATURES.map((f) => {
              const Icon = FEATURE_ICONS[f.icon];
              return (
                <div key={f.title}>
                  <div className="size-11 rounded-lg border border-border bg-background flex items-center justify-center mb-5">
                    {Icon && <Icon />}
                  </div>
                  <h3 className="text-base font-semibold mb-2">{f.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed max-w-[300px]">
                    {f.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section className="max-w-[1200px] mx-auto px-6 md:px-8 pt-20" id="pricing">
        <div className="flex items-end justify-between mb-9">
          <div>
            <h2 className="text-display-xl font-serif font-normal leading-tight">
              Simple. Fast.
              <br />
              Hassle-free.
            </h2>
          </div>
          <Link href="/fleet" className={buttonVariants({ variant: "secondary" })}>
            Start booking
            <ArrowRight className="size-4 ml-2" />
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 border border-border rounded-xl overflow-hidden divide-x divide-y divide-border">
          {STEPS.map((s, i) => {
            const Icon = STEP_ICONS[s.icon];
            return (
              <div key={s.title} className="bg-background p-7">
                <div className="flex items-center justify-between mb-5">
                  {Icon && <Icon />}
                  <span className="text-xs font-mono text-muted-foreground/50">0{i + 1}</span>
                </div>
                <h3 className="text-sm font-semibold mb-1.5">{s.title}</h3>
                <p className="text-xs text-muted-foreground leading-relaxed">{s.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* STATS */}
      <section className="mt-20">
        <div className="bg-primary text-primary-foreground">
          <div className="max-w-[1200px] mx-auto px-6 md:px-8 py-16 grid grid-cols-2 lg:grid-cols-4 gap-0">
            {STATS.map((s, i) => (
              <div
                key={s.label}
                className="text-center px-4 py-6 lg:py-0"
                style={{ borderLeft: i ? "1px solid rgba(255,255,255,0.12)" : undefined }}
              >
                <div className="font-mono text-display-xl font-semibold text-primary-foreground leading-none">
                  {s.value}
                </div>
                <div className="text-xs font-semibold tracking-[0.08em] uppercase text-primary-foreground/50 mt-2">
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="max-w-[1200px] mx-auto px-6 md:px-8 pt-20">
        <div className="flex items-end justify-between mb-7">
          <h2 className="text-display-xl font-serif font-normal leading-tight">Trusted by drivers.</h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {TESTIMONIALS.map((t, i) => (
            <div
              key={i}
              className="bg-card rounded-xl border border-border p-6 flex flex-col gap-4"
            >
              <div className="flex gap-0.5">
                {Array.from({ length: t.rating }).map((_, j) => (
                  <svg key={j} className="size-4 fill-foreground" viewBox="0 0 24 24">
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                  </svg>
                ))}
              </div>
              <p className="text-base font-serif leading-[1.5] text-foreground flex-1">
                &ldquo;{t.quote}&rdquo;
              </p>
              <div className="flex items-center gap-3 mt-auto pt-2 border-t border-border/60">
                <Avatar className="size-9">
                  <AvatarFallback className="text-xs font-semibold bg-muted text-foreground">
                    {t.name
                      .split(" ")
                      .map((w) => w[0])
                      .join("")}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <p className="text-sm font-semibold text-foreground">{t.name}</p>
                  <p className="text-xs text-muted-foreground">{t.loc}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-[1200px] mx-auto px-6 md:px-8 pt-20 pb-20">
        <div className="bg-primary rounded-2xl px-12 py-16 text-center">
          <h2 className="text-display-xl font-semibold text-primary-foreground leading-tight">
            Your dream car is waiting.
          </h2>
          <p className="text-base text-primary-foreground/60 max-w-[420px] mx-auto mt-4 mb-8 leading-relaxed">
            Deposit once. Drive anything. Cancel any plans you had for an ordinary weekend.
          </p>
          <div className="flex gap-3 justify-center flex-wrap">
            <Link
              href="/auth/register"
              className={cn(
                buttonVariants({ size: "lg" }),
                "bg-primary-foreground text-primary hover:bg-primary-foreground/90 font-semibold",
              )}
            >
              Get Started
            </Link>
            <Link
              href="/fleet"
              className={cn(
                buttonVariants({ size: "lg", variant: "ghost" }),
                "text-primary-foreground hover:text-primary-foreground/80 hover:bg-white/10",
              )}
            >
              Browse Fleet
              <ArrowRight className="size-4 ml-2" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
