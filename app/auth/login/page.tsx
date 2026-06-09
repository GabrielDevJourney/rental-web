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

export default function LoginPage() {
  const router = useRouter();
  const { login } = useApp();

  const [form, setForm] = useState({ email: "", password: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [showPassword, setShowPassword] = useState(false);
  const [busy, setBusy] = useState(false);

  const set = (k: string) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const er: Record<string, string> = {};
    if (!form.email) er.email = "Email is required";
    else if (!/^\S+@\S+\.\S+$/.test(form.email)) er.email = "Enter a valid email address";
    if (!form.password) er.password = "Password is required";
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
      <div className="w-full max-w-[384px]">
        <div className="text-center mb-8">
          <div className="inline-flex mb-6">
            <Link href="/">
              <Logo />
            </Link>
          </div>
          <h1 className="text-display-lg font-semibold leading-tight">Welcome back</h1>
          <p className="text-sm text-muted-foreground mt-1.5">Sign in to your account.</p>
        </div>

        <form onSubmit={submit} className="flex flex-col gap-4">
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
                className={cn(
                  "pl-9",
                  errors.email && "border-destructive focus-visible:ring-destructive/20",
                )}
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
                placeholder="Your password"
                className={cn(
                  "pr-10",
                  errors.password && "border-destructive focus-visible:ring-destructive/20",
                )}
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

          <Button type="submit" size="lg" className="w-full mt-1 font-semibold" loading={busy}>
            {busy ? "Signing in…" : "Sign in"}
          </Button>
        </form>

        <p className="text-sm text-center mt-6 text-muted-foreground">
          Don't have an account?{" "}
          <Link
            href="/auth/register"
            className="font-semibold text-foreground hover:underline underline-offset-2"
          >
            Register
          </Link>
        </p>
      </div>
    </div>
  );
}
