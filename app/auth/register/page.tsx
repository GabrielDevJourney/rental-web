"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Mail, Eye, EyeOff } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Logo } from "@/components/layout/logo";
import { useApp } from "@/lib/context";
import { cn } from "@/lib/utils";

export default function RegisterPage() {
  const router = useRouter();
  const { login } = useApp();

  const [form, setForm] = useState({
    first: "",
    last: "",
    email: "",
    password: "",
    age: "",
    phone: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [showPassword, setShowPassword] = useState(false);
  const [busy, setBusy] = useState(false);

  const set = (k: string) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const er: Record<string, string> = {};
    if (!form.first) er.first = "Required";
    if (!form.last) er.last = "Required";
    if (!form.email) er.email = "Email is required";
    else if (!/^\S+@\S+\.\S+$/.test(form.email)) er.email = "Enter a valid email address";
    if (!form.password) er.password = "Password is required";
    else if (form.password.length < 8) er.password = "Use at least 8 characters";
    setErrors(er);
    if (Object.keys(er).length) return;

    setBusy(true);
    setTimeout(() => {
      login();
      router.push("/dashboard");
    }, 700);
  }

  return (
    <div className="min-h-[calc(100vh-var(--nav-height))] flex items-center justify-center px-5 py-12">
      <div className="w-full max-w-[460px]">
        <div className="text-center mb-8">
          <div className="inline-flex mb-6">
            <Link href="/">
              <Logo />
            </Link>
          </div>
          <h1 className="text-display-lg font-semibold leading-tight">Create your account</h1>
          <p className="text-sm text-muted-foreground mt-1.5">
            Join 1,200+ drivers who&apos;ve already booked with Driveline.
          </p>
        </div>

        <form onSubmit={submit} className="flex flex-col gap-4">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <Label className="text-xs font-semibold tracking-[0.06em] uppercase mb-2 block">
                First name
              </Label>
              <Input
                value={form.first}
                onChange={set("first")}
                placeholder="Andrea"
                className={cn(errors.first && "border-destructive")}
              />
              {errors.first && <p className="text-xs text-destructive mt-1.5">{errors.first}</p>}
            </div>
            <div>
              <Label className="text-xs font-semibold tracking-[0.06em] uppercase mb-2 block">
                Last name
              </Label>
              <Input
                value={form.last}
                onChange={set("last")}
                placeholder="Vasquez"
                className={cn(errors.last && "border-destructive")}
              />
              {errors.last && <p className="text-xs text-destructive mt-1.5">{errors.last}</p>}
            </div>
          </div>

          <div>
            <Label className="text-xs font-semibold tracking-[0.06em] uppercase mb-2 block">
              Email address
            </Label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground pointer-events-none" />
              <Input
                type="email"
                value={form.email}
                onChange={set("email")}
                placeholder="you@email.com"
                className={cn("pl-9", errors.email && "border-destructive")}
              />
            </div>
            {errors.email && <p className="text-xs text-destructive mt-1.5">{errors.email}</p>}
          </div>

          <div>
            <Label className="text-xs font-semibold tracking-[0.06em] uppercase mb-2 block">
              Password
            </Label>
            <div className="relative">
              <Input
                type={showPassword ? "text" : "password"}
                value={form.password}
                onChange={set("password")}
                placeholder="At least 8 characters"
                className={cn("pr-10", errors.password && "border-destructive")}
              />
              <button
                type="button"
                onClick={() => setShowPassword((v) => !v)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
              >
                {showPassword ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
              </button>
            </div>
            {errors.password && (
              <p className="text-xs text-destructive mt-1.5">{errors.password}</p>
            )}
          </div>

          <div className="pt-1 border-t border-border">
            <p className="text-xs text-muted-foreground mb-3">
              Optional — you can complete your profile later
            </p>
            <div className="grid grid-cols-[1fr_1.4fr] gap-3">
              <div>
                <Label className="text-xs font-semibold tracking-[0.06em] uppercase mb-2 block">
                  Age
                </Label>
                <Input type="number" value={form.age} onChange={set("age")} placeholder="31" />
                <p className="text-[10px] text-muted-foreground mt-1">Required for rental agreement</p>
              </div>
              <div>
                <Label className="text-xs font-semibold tracking-[0.06em] uppercase mb-2 block">
                  Phone
                </Label>
                <Input value={form.phone} onChange={set("phone")} placeholder="+351 912 345 678" />
                <p className="text-[10px] text-muted-foreground mt-1">For pickup coordination</p>
              </div>
            </div>
          </div>

          <Button type="submit" size="lg" className="w-full mt-1 font-semibold" loading={busy}>
            {busy ? "Creating account…" : "Create account"}
          </Button>
        </form>

        <p className="text-sm text-center mt-6 text-muted-foreground">
          Already have an account?{" "}
          <Link
            href="/auth/login"
            className="font-semibold text-foreground hover:underline underline-offset-2"
          >
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
}
