"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Menu, X } from "lucide-react";
import { Logo } from "@/components/layout/logo";
import { Button, buttonVariants } from "@/components/ui/button";
import { useApp } from "@/lib/context";
import { cn } from "@/lib/utils";

const NAV_LINKS = [{ label: "Fleet", href: "/fleet" }];

export function TopNav() {
  const router = useRouter();
  const { isLoggedIn } = useApp();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener("scroll", onScroll);
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const ctaHref = isLoggedIn ? "/dashboard" : "/auth/register";
  const ctaLabel = isLoggedIn ? "Dashboard →" : "Start Driving →";

  return (
    <header
      style={{ height: "var(--nav-height)" }}
      className={cn(
        "sticky top-0 z-[100] flex items-center transition-all duration-200",
        scrolled
          ? "bg-background/80 backdrop-blur-sm border-b border-border"
          : "bg-background border-b border-transparent",
      )}
    >
      <div className="w-full max-w-[1280px] mx-auto px-8 flex items-center justify-between">
        <Link href="/" aria-label="Driveline home">
          <Logo />
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-8" aria-label="Main navigation">
          {NAV_LINKS.map(({ label, href }) => (
            <Link
              key={label}
              href={href}
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors duration-150"
            >
              {label}
            </Link>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-3">
          {!isLoggedIn && (
            <button
              onClick={() => router.push("/auth/login")}
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors duration-150 px-1"
            >
              Log in
            </button>
          )}
          <Link href={ctaHref} className={cn(buttonVariants({ size: "sm" }))}>
            {ctaLabel}
          </Link>
        </div>

        {/* Mobile burger */}
        <button
          className="md:hidden p-2 -mr-2 text-foreground relative size-9 flex items-center justify-center"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((o) => !o)}
        >
          <Menu
            size={20}
            className={cn(
              "absolute transition-all duration-200",
              open ? "opacity-0 rotate-90 scale-75" : "opacity-100 rotate-0 scale-100",
            )}
          />
          <X
            size={20}
            className={cn(
              "absolute transition-all duration-200",
              open ? "opacity-100 rotate-0 scale-100" : "opacity-0 -rotate-90 scale-75",
            )}
          />
        </button>
      </div>

      {/* Mobile menu overlay */}
      {open && (
        <div className="fixed inset-0 z-[200] bg-background flex flex-col md:hidden">
          <div className="flex items-center justify-between px-6 py-4 border-b border-border">
            <Logo />
            <button
              aria-label="Close menu"
              onClick={() => setOpen(false)}
              className="p-2 -mr-2 text-foreground"
            >
              <X size={20} />
            </button>
          </div>
          <nav className="flex flex-col px-6 pt-8 gap-1">
            {NAV_LINKS.map(({ label, href }) => (
              <Link
                key={label}
                href={href}
                onClick={() => setOpen(false)}
                className="text-2xl font-serif py-3 text-foreground border-b border-border/50"
              >
                {label}
              </Link>
            ))}
          </nav>
          <div className="px-6 pt-8 flex flex-col gap-3">
            {!isLoggedIn && (
              <Button
                variant="outline"
                onClick={() => {
                  router.push("/auth/login");
                  setOpen(false);
                }}
              >
                Log in
              </Button>
            )}
            <Button
              onClick={() => {
                router.push(ctaHref);
                setOpen(false);
              }}
            >
              {ctaLabel}
            </Button>
          </div>
        </div>
      )}
    </header>
  );
}
