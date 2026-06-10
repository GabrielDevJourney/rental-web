import { TESTIMONIALS } from "@/lib/data";

export function TestimonialsSection() {
  return (
    <section className="pt-8 pb-20">
      <div className="max-w-300 mx-auto px-6 md:px-8 mb-10">
        <h2 className="text-3xl font-serif font-normal leading-tight">Trusted by drivers.</h2>
      </div>
      <div className="overflow-hidden">
        <div className="flex w-max gap-5 animate-marquee-slow motion-reduce:animate-none hover:paused">
          {[...TESTIMONIALS, ...TESTIMONIALS].map((t, i) => (
            <div
              key={i}
              className="w-72 shrink-0 bg-card rounded-xl p-6 flex flex-col gap-3 transition-transform duration-300 hover:scale-[1.03] cursor-default"
            >
              <div className="flex gap-0.5">
                {Array.from({ length: t.rating }).map((_, j) => (
                  <svg key={j} className="size-3 fill-foreground" viewBox="0 0 24 24">
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                  </svg>
                ))}
              </div>
              <p className="text-sm font-serif leading-normal text-foreground flex-1">
                &ldquo;{t.quote}&rdquo;
              </p>
              <div>
                <p className="text-sm font-semibold text-foreground">{t.name}</p>
                <p className="text-xs text-muted-foreground">{t.loc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
