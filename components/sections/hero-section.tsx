import Link from "next/link";
import Image from "next/image";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function HeroSection() {
  return (
    <section className="max-w-300 mx-auto px-6 md:px-8 pt-20 pb-16">
      <div className="grid grid-cols-1 lg:grid-cols-[1.05fr_0.95fr] gap-12 items-center">
        <div>
          <h1 className="font-serif tracking-tight font-normal text-5xl">
            Drive the cars you've only seen in posters.
          </h1>
          <p className="text-lg text-muted-foreground mt-7 max-w-108 leading-relaxed">
            Curated performance machines, booked in minutes and delivered to your door. No card
            forms. No friction.
          </p>
          <div className="flex gap-3 mt-8 flex-wrap">
            <Link href="/fleet" className={buttonVariants({ size: "lg" })}>
              Browse Fleet
            </Link>
            <Link href="#how" className={cn(buttonVariants({ size: "lg", variant: "ghost" }))}>
              How it works
            </Link>
          </div>
        </div>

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
          <div className="absolute bottom-6 left-4 bg-background/50 backdrop-blur-md border border-border rounded-xl p-3 shadow-lg">
            <p className="text-[10px] text-muted-foreground uppercase tracking-wider mb-1">
              Featured
            </p>
            <p className="text-sm font-semibold leading-none">Porsche 911 GT3</p>
            <div className="flex items-center gap-2 mt-1.5 text-xs font-sans tracking-wide text-muted-foreground">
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
  );
}
