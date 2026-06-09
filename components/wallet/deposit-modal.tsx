"use client";

import { useState, useEffect } from "react";
import { ArrowRight, Check } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { OTPInput } from "@/components/ui/otp-input";
import { cn } from "@/lib/utils";

const QUICK_AMOUNTS = [100, 250, 500, 1000];

interface DepositModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  email: string;
  onDone: (amount: number) => void;
}

export function DepositModal({ open, onOpenChange, email, onDone }: DepositModalProps) {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [amount, setAmount] = useState(500);
  const [amountInput, setAmountInput] = useState("500");
  const [otp, setOtp] = useState("");
  const [otpError, setOtpError] = useState(false);
  const [resend, setResend] = useState(45);

  useEffect(() => {
    if (step !== 2) return;
    setResend(45);
    const i = setInterval(() => setResend((r) => (r > 0 ? r - 1 : 0)), 1000);
    return () => clearInterval(i);
  }, [step]);

  useEffect(() => {
    if (!open) {
      setTimeout(() => {
        setStep(1);
        setAmount(500);
        setAmountInput("500");
        setOtp("");
        setOtpError(false);
      }, 300);
    }
  }, [open]);

  const handleOtpComplete = (code: string) => {
    if (code.length < 6) return;
    if (code === "000000") {
      setOtpError(true);
      setTimeout(() => {
        setOtpError(false);
        setOtp("");
      }, 800);
      return;
    }
    setStep(3);
  };

  const handleAmountChange = (val: string) => {
    setAmountInput(val);
    const n = parseInt(val, 10);
    if (!isNaN(n)) setAmount(n);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        {step === 1 && (
          <div>
            <DialogHeader>
              <DialogTitle className="text-xl font-semibold">Add credits to wallet</DialogTitle>
            </DialogHeader>
            <p className="text-sm text-muted-foreground mt-1 mb-5">
              How many credits would you like to add?
            </p>

            <div className="mb-2">
              <label className="text-xs font-semibold tracking-[0.06em] uppercase text-muted-foreground block mb-2">
                Amount
              </label>
              <div className="relative">
                <input
                  type="number"
                  min={50}
                  value={amountInput}
                  onChange={(e) => handleAmountChange(e.target.value)}
                  className={cn(
                    "w-full h-11 px-3 pr-20 rounded-lg border border-input bg-background",
                    "text-base font-semibold font-mono tabular-nums",
                    "focus:outline-none focus:ring-2 focus:ring-ring/20 focus:border-foreground",
                  )}
                />
                <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-muted-foreground pointer-events-none">
                  credits
                </span>
              </div>
              <p className="text-xs font-mono text-muted-foreground mt-1.5">
                ≈ €{(amount * 0.9).toFixed(2)}
              </p>
            </div>

            <div className="flex gap-2 mt-4 mb-6 flex-wrap">
              {QUICK_AMOUNTS.map((q) => (
                <button
                  key={q}
                  onClick={() => {
                    setAmount(q);
                    setAmountInput(String(q));
                  }}
                  className={cn(
                    "h-8 px-4 rounded-full text-xs font-semibold font-mono transition-all duration-150 border",
                    amount === q
                      ? "bg-primary text-primary-foreground border-primary"
                      : "bg-background text-muted-foreground border-border hover:border-foreground/30 hover:text-foreground",
                  )}
                >
                  {q}
                </button>
              ))}
            </div>

            <Button
              className="w-full h-11 font-semibold"
              disabled={!amount || amount < 50}
              onClick={() => setStep(2)}
            >
              Continue
              <ArrowRight className="size-4 ml-2" />
            </Button>
          </div>
        )}

        {step === 2 && (
          <div>
            <DialogHeader>
              <DialogTitle className="text-xl font-semibold">Check your email</DialogTitle>
            </DialogHeader>
            <p className="text-sm text-muted-foreground mt-1 mb-5">
              We sent a 6-digit code to{" "}
              <span className="font-semibold text-foreground">{email}</span>.
            </p>

            <OTPInput
              value={otp}
              onChange={(v) => {
                setOtp(v);
                if (v.length === 6) handleOtpComplete(v);
              }}
              error={otpError}
            />

            {otpError && (
              <p className="text-sm text-destructive mt-3">That code didn't match. Try again.</p>
            )}

            <p className="text-sm text-muted-foreground mt-5">
              Didn't receive it?{" "}
              {resend > 0 ? (
                <span className="font-mono text-foreground">
                  Resend in 0:{String(resend).padStart(2, "0")}
                </span>
              ) : (
                <button
                  className="font-semibold text-foreground underline-offset-2 hover:underline"
                  onClick={() => setResend(45)}
                >
                  Resend code
                </button>
              )}
            </p>

            <p className="text-xs text-muted-foreground/60 mt-3">
              Demo: enter any 6 digits to continue (000000 to see the error state).
            </p>
          </div>
        )}

        {step === 3 && (
          <div className="text-center py-2">
            <div className="size-16 rounded-full bg-muted flex items-center justify-center mx-auto mb-5">
              <Check className="size-7 text-foreground" strokeWidth={2.5} />
            </div>
            <h2 className="text-xl font-semibold mb-1">Credits added</h2>
            <p className="text-sm text-muted-foreground">
              <span className="font-semibold font-mono text-foreground">
                {amount.toLocaleString()}
              </span>{" "}
              credits have been added to your wallet.
            </p>
            <Button
              className="w-full h-11 font-semibold mt-6"
              onClick={() => {
                onDone(amount);
                onOpenChange(false);
              }}
            >
              Done
            </Button>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
