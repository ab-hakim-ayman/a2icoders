"use client";

import { useState } from "react";
import Link from "next/link";
import { Mail, Loader2, ArrowLeft, CheckCircle2 } from "lucide-react";
import I18n from "@/shared/components/I18n";
import { useLocale } from "next-intl";
import { useForgotPassword } from "../hooks/useAuth";

export function ForgotPasswordForm() {
  const locale = useLocale();
  const forgotPassword = useForgotPassword();
  const [email, setEmail] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);
    const trimmedEmail = email.trim();
    if (!trimmedEmail) {
      setError("Email is required");
      return;
    }

    try {
      await forgotPassword.mutateAsync({ email: trimmedEmail });
      setSuccess(true);
    } catch (err: any) {
      setError(err?.message || "Failed to send reset link");
    }
  };

  if (success) {
    return (
      <div className="animate-in fade-in-50 w-full space-y-5 p-1 text-center duration-300">
        <div className="bg-success/10 text-success mx-auto flex h-12 w-12 items-center justify-center rounded-full">
          <CheckCircle2 className="h-6 w-6 stroke-[2]" />
        </div>
        <div className="space-y-1.5">
          <p className="text-muted-foreground text-sm leading-relaxed font-medium">
            <>
              <I18n>Check your inbox</I18n>
            </>
          </p>
        </div>
        <Link
          href={`/${locale}/login`}
          className="bg-primary text-primary-foreground hover:bg-primary/90 inline-flex w-full items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold shadow-2xs transition-all"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>
            <>
              <I18n>Back to login</I18n>
            </>
          </span>
        </Link>
      </div>
    );
  }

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
              id="email"
              name="email"
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              className="border-border bg-muted/40 text-foreground placeholder:text-muted-foreground/60 shadow-3xs hover:border-border-strong focus:border-primary focus:bg-background focus:ring-primary/10 w-full rounded-xl border py-2.5 pr-4 pl-10 text-sm transition-all focus:ring-4 focus:outline-hidden disabled:cursor-not-allowed disabled:opacity-50"
              autoComplete="email"
              placeholder="name@company.com"
            />
          </div>
        </div>

        {}
        {error && (
          <div className="border-destructive/20 bg-destructive/5 text-destructive rounded-none sm:rounded-xl border px-4 py-3 text-xs font-semibold">
            {error}
          </div>
        )}

        {}
        <button
          type="submit"
          disabled={forgotPassword.isPending}
          className="bg-primary text-primary-foreground hover:bg-primary/90 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold shadow-2xs transition-all disabled:pointer-events-none disabled:opacity-50"
        >
          {forgotPassword.isPending && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
          <span>{forgotPassword.isPending ? "Sending Reset Link..." : "Send Reset Link"}</span>
        </button>
      </form>
    </div>
  );
}
