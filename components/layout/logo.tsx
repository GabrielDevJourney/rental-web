import { cn } from "@/lib/utils";

interface LogoProps {
  size?: "sm" | "md";
  className?: string;
}

export function Logo({ size = "md", className }: LogoProps) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <span
        className={cn(
          "shrink-0 rotate-45 border-[1.5px] border-current rounded-sm",
          size === "sm" ? "size-3.5" : "size-4",
        )}
      />
      <span
        className={cn(
          "font-serif leading-none tracking-[-0.01em]",
          "overflow-hidden whitespace-nowrap transition-[max-width,opacity] duration-500 ease-in-out",
          "group-data-[state=collapsed]:max-w-0 group-data-[state=collapsed]:opacity-0",
          size === "sm" ? "text-[15px] max-w-16" : "text-[19px] max-w-24",
        )}
      >
        Exodus
      </span>
    </span>
  );
}
