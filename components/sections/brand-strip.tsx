import { BRANDS } from "@/lib/data";

export function BrandStrip() {
  return (
    <section className="border-t border-b border-border overflow-hidden">
      <div className="flex w-max gap-16 py-7 animate-marquee motion-reduce:animate-none hover:paused">
        {[...BRANDS, ...BRANDS].map((b, i) => (
          <span
            key={i}
            className="font-serif text-[21px] text-muted-foreground/40 whitespace-nowrap tracking-[-0.01em] transition-colors duration-500 hover:text-foreground cursor-default select-none"
          >
            {b}
          </span>
        ))}
      </div>
    </section>
  );
}
