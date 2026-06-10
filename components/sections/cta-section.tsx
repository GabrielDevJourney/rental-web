import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function CtaSection() {
  return (
    <section className="max-w-300 mx-auto px-6 md:px-8 pb-20">
      <div className="bg-primary rounded-2xl px-12 py-16 text-center">
        <h2 className="text-3xl font-semibold text-primary-foreground leading-tight">
          Your dream car is waiting.
        </h2>
        <p className="text-base text-primary-foreground/60 max-w-105 mx-auto mt-4 mb-8 leading-relaxed">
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
          </Link>
        </div>
      </div>
    </section>
  );
}
