import { HeroSection } from "@/components/sections/hero-section";
import { BrandStrip } from "@/components/sections/brand-strip";
import { FleetPreview } from "@/components/sections/fleet-preview";
import { FeaturesSection } from "@/components/sections/features-section";
import { ProcessSection } from "@/components/sections/process-section";
import { StatsSection } from "@/components/sections/stats-section";
import { TestimonialsSection } from "@/components/sections/testimonials-section";
import { CtaSection } from "@/components/sections/cta-section";

export default function LandingPage() {
  return (
    <div>
      <HeroSection />
      <BrandStrip />
      <FleetPreview />
      <FeaturesSection />
      <ProcessSection />
      <StatsSection />
      <TestimonialsSection />
      <CtaSection />
    </div>
  );
}
