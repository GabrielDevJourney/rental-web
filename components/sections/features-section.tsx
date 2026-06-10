import { HugeiconsIcon } from "@hugeicons/react";
import { Wallet01Icon, Diamond01Icon, Tag01Icon } from "@hugeicons/core-free-icons";
import { RevealSection } from "@/components/primitives/reveal-section";
import { FEATURES } from "@/lib/data";

const FEATURE_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  Wallet: (props) => (
    <HugeiconsIcon
      icon={Wallet01Icon}
      size={20}
      color="currentColor"
      strokeWidth={1.5}
      {...props}
    />
  ),
  Diamond: (props) => (
    <HugeiconsIcon
      icon={Diamond01Icon}
      size={20}
      color="currentColor"
      strokeWidth={1.5}
      {...props}
    />
  ),
  Tag: (props) => (
    <HugeiconsIcon icon={Tag01Icon} size={20} color="currentColor" strokeWidth={1.5} {...props} />
  ),
};

export function FeaturesSection() {
  return (
    <section className="max-w-300 mx-auto px-6 md:px-8 mt-24" id="how">
      <h2 className="text-3xl font-serif font-normal leading-tight mb-16">
        Simple. Intentional. Yours.
      </h2>
      <RevealSection>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-12">
          {FEATURES.map((f) => {
            const Icon = FEATURE_ICONS[f.icon];
            return (
              <div key={f.title}>
                <div className="size-11 rounded-lg border border-border flex items-center justify-center mb-5">
                  {Icon && <Icon />}
                </div>
                <h3 className="text-xl font-serif font-normal mb-2">{f.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{f.desc}</p>
              </div>
            );
          })}
        </div>
      </RevealSection>
    </section>
  );
}
