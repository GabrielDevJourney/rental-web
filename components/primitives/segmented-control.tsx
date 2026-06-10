"use client";

import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

interface SegmentedControlOption {
  key: string;
  label: string;
}

interface SegmentedControlProps {
  id: string;
  options: SegmentedControlOption[];
  value: string;
  onChange: (key: string) => void;
  className?: string;
}

export function SegmentedControl({
  id,
  options,
  value,
  onChange,
  className,
}: SegmentedControlProps) {
  return (
    <AnimatePresence initial={false}>
      <div
        className={cn(
          "inline-flex border border-border bg-muted/60 p-1 rounded-lg",
          className,
        )}
      >
        {options.map((opt) => {
          const isActive = value === opt.key;
          return (
            <button
              key={opt.key}
              onClick={() => onChange(opt.key)}
              className={cn(
                "relative h-8 px-4 rounded-md text-xs font-medium transition-colors z-10",
                isActive ? "text-foreground" : "text-muted-foreground hover:text-foreground",
              )}
            >
              {isActive && (
                <motion.div
                  layoutId={id}
                  className="absolute inset-0 bg-background rounded-md shadow-sm"
                  style={{ zIndex: -1 }}
                  transition={{ type: "spring", stiffness: 400, damping: 30 }}
                />
              )}
              {opt.label}
            </button>
          );
        })}
      </div>
    </AnimatePresence>
  );
}
