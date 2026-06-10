import Link from "next/link";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  Compass01Icon,
  Car01Icon,
  Calendar01Icon,
  FilterHorizontalIcon,
  Shield01Icon,
  Key01Icon,
} from "@hugeicons/core-free-icons";
import { RevealSection } from "@/components/primitives/reveal-section";
import { STEPS } from "@/lib/data";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const STEP_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  Compass: (props) => (
    <HugeiconsIcon
      icon={Compass01Icon}
      size={20}
      color="currentColor"
      strokeWidth={1.5}
      {...props}
    />
  ),
  Car: (props) => (
    <HugeiconsIcon icon={Car01Icon} size={20} color="currentColor" strokeWidth={1.5} {...props} />
  ),
  Calendar: (props) => (
    <HugeiconsIcon
      icon={Calendar01Icon}
      size={20}
      color="currentColor"
      strokeWidth={1.5}
      {...props}
    />
  ),
  SlidersHorizontal: (props) => (
    <HugeiconsIcon
      icon={FilterHorizontalIcon}
      size={20}
      color="currentColor"
      strokeWidth={1.5}
      {...props}
    />
  ),
  Shield: (props) => (
    <HugeiconsIcon
      icon={Shield01Icon}
      size={20}
      color="currentColor"
      strokeWidth={1.5}
      {...props}
    />
  ),
  Key: (props) => (
    <HugeiconsIcon icon={Key01Icon} size={20} color="currentColor" strokeWidth={1.5} {...props} />
  ),
};

export function ProcessSection() {
  return (
    <section className="max-w-300 mx-auto px-6 md:px-8 pt-24" id="pricing">
      <h2 className="text-3xl font-serif font-normal leading-tight mb-16">
        Simple. Fast. Hassle-free.
      </h2>

      <div className="relative">
        <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px bg-border -translate-x-1/2" />

        <div className="flex flex-col gap-0">
          {STEPS.map((s, i) => {
            const Icon = STEP_ICONS[s.icon];
            const isLeft = i % 2 === 0;
            return (
              <RevealSection key={s.title} delay={i * 80}>
                <div
                  className={cn(
                    "relative flex items-center gap-6 py-8",
                    isLeft ? "md:flex-row" : "md:flex-row-reverse",
                  )}
                >
                  <div
                    className={cn(
                      "flex-1 max-w-full md:max-w-xs",
                      isLeft ? "md:mr-auto" : "md:ml-auto",
                    )}
                  >
                    <div className="flex items-center justify-between mb-3">{Icon && <Icon />}</div>
                    <h3 className="text-lg font-light mb-1.5">{s.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">{s.desc}</p>
                  </div>

                  <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 size-2.5 rounded-full bg-foreground ring-4 ring-background z-10" />
                  <div className="hidden md:block flex-1 max-w-xs" />
                </div>
              </RevealSection>
            );
          })}
        </div>
      </div>

      <RevealSection delay={STEPS.length * 80 + 100}>
        <div className="flex justify-center mt-14">
          <Link
            href="/fleet"
            className={cn(buttonVariants({ size: "lg" }), "px-16 h-14 text-base")}
          >
            Start booking
          </Link>
        </div>
      </RevealSection>
    </section>
  );
}
