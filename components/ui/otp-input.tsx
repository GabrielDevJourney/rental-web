"use client";

import { useRef, type KeyboardEvent, type ClipboardEvent } from "react";
import { cn } from "@/lib/utils";

interface OTPInputProps {
  value: string;
  onChange: (value: string) => void;
  error?: boolean;
  disabled?: boolean;
}

export function OTPInput({ value, onChange, error, disabled }: OTPInputProps) {
  const inputs = useRef<(HTMLInputElement | null)[]>([]);
  const digits = value.padEnd(6, "").split("").slice(0, 6);

  const focus = (i: number) => inputs.current[i]?.focus();

  const handleKey = (i: number, e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Backspace") {
      if (digits[i]) {
        const next = digits.map((d, idx) => (idx === i ? "" : d)).join("");
        onChange(next.replace(/ /g, ""));
      } else if (i > 0) {
        focus(i - 1);
        const next = digits.map((d, idx) => (idx === i - 1 ? "" : d)).join("");
        onChange(next.replace(/ /g, ""));
      }
      return;
    }
    if (e.key >= "0" && e.key <= "9") {
      const next = digits.map((d, idx) => (idx === i ? e.key : d)).join("");
      onChange(next.replace(/ /g, ""));
      if (i < 5) focus(i + 1);
    }
  };

  const handlePaste = (e: ClipboardEvent) => {
    e.preventDefault();
    const pasted = e.clipboardData.getData("text").replace(/\D/g, "").slice(0, 6);
    onChange(pasted);
    focus(Math.min(pasted.length, 5));
  };

  const done = value.length === 6;

  return (
    <div className="flex gap-2" role="group" aria-label="One-time password">
      {Array.from({ length: 6 }, (_, i) => (
        <input
          key={i}
          ref={(el) => {
            inputs.current[i] = el;
          }}
          type="text"
          inputMode="numeric"
          maxLength={1}
          value={digits[i] === " " ? "" : digits[i]}
          onChange={() => {}}
          onKeyDown={(e) => handleKey(i, e)}
          onPaste={handlePaste}
          disabled={disabled}
          aria-label={`Digit ${i + 1}`}
          className={cn(
            "w-12 h-16 text-center rounded-lg border text-2xl font-semibold font-sans outline-none transition-all duration-150",
            "bg-background text-foreground",
            !error &&
              !done &&
              "border-border focus:border-foreground focus:ring-1 focus:ring-foreground/20",
            done && !error && "border-foreground",
            error && "border-destructive ring-1 ring-destructive/20 animate-[shake_0.3s_ease]",
            disabled && "opacity-40 cursor-not-allowed",
          )}
        />
      ))}
    </div>
  );
}
