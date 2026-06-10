import { STATS } from "@/lib/data";

export function StatsSection() {
  return (
    <section className="max-w-300 mx-auto px-6 md:px-8 py-24 mt-16">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
        {STATS.map((s) => (
          <div key={s.label} className="text-center py-6">
            <div className="font-serif text-3xl font-normal text-foreground leading-none">
              {s.value}
            </div>
            <div className="mt-3 text-[11px] font-sans font-medium uppercase tracking-[0.12em] text-muted-foreground">
              {s.label}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
