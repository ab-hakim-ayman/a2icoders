"use client";
import Link from "next/link";
import { Eye, EyeOff, LockKeyhole, Mail, Loader2 } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";
import I18n from "@/shared/components/I18n";
import { useLocale } from "next-intl";
import { useLogin } from "../hooks/useAuth";
import { useAuthStore } from "../store/auth.store";

export function LoginForm() {
  const locale = useLocale();
  const login = useLogin();
  const [error, setError] = useState<string | null>(null);

  const emailDraft = useAuthStore((state) => state.emailDraft);
  const rememberMe = useAuthStore((state) => state.rememberMe);
  const showPassword = useAuthStore((state) => state.showPassword);

  const setEmailDraft = useAuthStore((state) => state.setEmailDraft);
  const setRememberMe = useAuthStore((state) => state.setRememberMe);
  const togglePasswordVisibility = useAuthStore((state) => state.togglePasswordVisibility);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);
    const formData = new FormData(e.currentTarget);
    const email = formData.get("email") as string;
    const password = formData.get("password") as string;

    if (rememberMe) {
      setEmailDraft(email);
    } else {
      setEmailDraft("");
    }

    try {
      await login.mutateAsync({ email, password });
    } catch (err: any) {
      setError(err.message || "Login failed");
    }
  };

  return (
    <div className="w-full space-y-6 p-1 sm:p-2">
      <form onSubmit={handleSubmit} className="space-y-4">
        {}
        <div className="space-y-1.5">
          <label
            htmlFor="email"
            className="text-muted-foreground/80 text-xs font-bold tracking-wider uppercase"
          >
            <>
              <I18n>Email Address</I18n>
            </>
          </label>
          <div className="relative">
            <Mail className="text-muted-foreground/60 absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2" />
            <input
              type="email"
              name="email"
              id="email"
              required
              autoComplete="email"
              value={emailDraft}
              onChange={(e) => setEmailDraft(e.target.value)}
              className="border-border bg-muted/40 text-foreground placeholder:text-muted-foreground/60 shadow-3xs hover:border-border-strong focus:border-primary focus:bg-background focus:ring-primary/10 w-full rounded-xl border py-2.5 pr-4 pl-10 text-sm transition-all focus:ring-4 focus:outline-hidden disabled:cursor-not-allowed disabled:opacity-50"
              placeholder="name@company.com"
            />
          </div>
        </div>

        {}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between">
            <label
              htmlFor="password"
              className="text-muted-foreground/80 text-xs font-bold tracking-wider uppercase"
            >
              <>
                <I18n>Password</I18n>
              </>
            </label>
            <Link
              href={`/${locale}/forgot-password`}
              className="text-primary text-xs font-bold transition-colors hover:underline"
            >
              <>
                <I18n>Forgot password?</I18n>
              </>
            </Link>
          </div>
          <div className="relative">
            <LockKeyhole className="text-muted-foreground/60 absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2" />
            <input
              type={showPassword ? "text" : "password"}
              name="password"
              id="password"
              required
              autoComplete="current-password"
              className="border-border bg-muted/40 text-foreground shadow-3xs hover:border-border-strong focus:border-primary focus:bg-background focus:ring-primary/10 w-full rounded-xl border py-2.5 pr-11 pl-10 text-sm transition-all focus:ring-4 focus:outline-hidden disabled:cursor-not-allowed disabled:opacity-50"
              placeholder="••••••••"
            />
            <button
              type="button"
              onClick={togglePasswordVisibility}
              className="text-muted-foreground/70 hover:bg-muted hover:text-foreground absolute top-1/2 right-3 inline-flex h-8 w-8 -translate-y-1/2 cursor-pointer items-center justify-center rounded-none sm:rounded-lg transition-colors"
              aria-label={showPassword ? "Hide Password" : "Show Password"}
              aria-pressed={showPassword}
            >
              {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {}
        <div className="flex items-center pt-1">
          <label className="text-muted-foreground hover:text-foreground relative flex cursor-pointer items-center gap-2.5 text-xs font-semibold transition-colors select-none">
            <input
              type="checkbox"
              checked={rememberMe}
              onChange={(e) => setRememberMe(e.target.checked)}
              className="peer border-border bg-muted/40 text-primary checked:bg-primary focus:ring-primary/10 h-4 w-4 cursor-pointer rounded border transition-all duration-150 focus:ring-4 focus:outline-hidden"
            />
            <span>
              <>
                <I18n>Remember me</I18n>
              </>
            </span>
          </label>
        </div>

        {}
        {error && (
          <div className="border-destructive/20 bg-destructive/5 text-destructive animate-in fade-in-50 rounded-none sm:rounded-xl border px-4 py-3 text-xs font-semibold duration-200">
            {error}
          </div>
        )}

        {}
        <button
          type="submit"
          disabled={login.isPending}
          className="bg-primary text-primary-foreground hover:bg-primary/90 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold shadow-2xs transition-all disabled:pointer-events-none disabled:opacity-50"
        >
          {login.isPending && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
          <span>{login.isPending ? "Logging In..." : "Login"}</span>
        </button>
      </form>
    </div>
  );
}
