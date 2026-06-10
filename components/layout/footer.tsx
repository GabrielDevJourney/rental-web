import Link from "next/link";
import { Logo } from "@/components/layout/logo";

const COLS = [
  {
    heading: "Fleet",
    links: [
      { label: "All Cars", href: "/fleet" },
      { label: "Daily", href: "/fleet?tier=DAILY" },
      { label: "Sport", href: "/fleet?tier=SPORT" },
      { label: "Exclusive", href: "/fleet?tier=EXCLUSIVE" },
    ],
  },
  {
    heading: "Company",
    links: [
      { label: "About", href: "#" },
      { label: "Locations", href: "#" },
      { label: "Careers", href: "#" },
      { label: "Press", href: "#" },
    ],
  },
  {
    heading: "Support",
    links: [
      { label: "Help Centre", href: "#" },
      { label: "Contact", href: "#" },
      { label: "Insurance", href: "#" },
      { label: "Terms", href: "#" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="mt-24 border-t border-border">
      <div className="max-w-7xl mx-auto px-8 py-14">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-[1.4fr_repeat(3,1fr)]">
          <div>
            <Logo />
            <p className="text-sm text-muted-foreground mt-3 max-w-55 leading-relaxed">
              The luxury rental platform, without the complexity.
            </p>
          </div>
          {COLS.map(({ heading, links }) => (
            <div key={heading} className="flex flex-col gap-3">
              <span className="text-[10.5px] font-semibold tracking-widest uppercase text-muted-foreground">
                {heading}
              </span>
              {links.map(({ label, href }) => (
                <Link
                  key={label}
                  href={href}
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors duration-150"
                >
                  {label}
                </Link>
              ))}
            </div>
          ))}
        </div>
        <div className="mt-10 pt-6">
          <span className="text-xs text-muted-foreground">
            © 2026 Driveline. A fictional luxury rental concept.
          </span>
        </div>
      </div>
    </footer>
  );
}
