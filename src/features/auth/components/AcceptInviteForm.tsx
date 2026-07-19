"use client";

import { useState } from "react";
import { Eye, EyeOff, KeyRound, Loader2, Phone, UserRound, ShieldAlert } from "lucide-react";
import I18n from "@/shared/components/I18n";
import { useAcceptInvite } from "../hooks/useAuth";

interface AcceptInviteFormProps {
  initialToken?: string;
}

export function AcceptInviteForm({ initialToken = "" }: AcceptInviteFormProps) {
  const acceptInvite = useAcceptInvite();

  const [token, setToken] = useState(initialToken);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);
    if (!token.trim()) {
      setError("Token is required");
      return;
    }
    if (password !== confirmPassword) {
      setError("Passwords do not match");
      return;
    }
    try {
      await acceptInvite.mutateAsync({
        token: token.trim(),
        name: name.trim() || null,
        phone: phone.trim() || null,
        password,
        confirmPassword,
      });
    } catch (err: any) {
      setError(err?.message || "Failed to accept invite");
    }
  };

  return (
    <div className="w-full space-y-6 p-1 sm:p-2">
      <form onSubmit={handleSubmit} className="space-y-4">
        {}
        <div className="space-y-1.5">
          <label
            htmlFor="inviteToken"
            className="text-muted-foreground/80 text-xs font-bold tracking-wider uppercase"
          >
            <>
              <I18n>Invitation Token</I18n>
            </>
          </label>
          <div className="relative">
            <ShieldAlert className="text-muted-foreground/60 absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2" />
            <input
              id="inviteToken"
              type="text"
              value={token}
              onChange={(event) => setToken(event.target.value)}
              className="border-border bg-muted/40 text-foreground shadow-3xs hover:border-border-strong focus:border-primary focus:bg-background focus:ring-primary/10 w-full rounded-xl border py-2.5 pr-4 pl-10 text-sm transition-all focus:ring-4 focus:outline-hidden disabled:cursor-not-allowed disabled:opacity-50"
              placeholder="Enter invitation token"
            />
          </div>
        </div>

        {}
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-1.5">
            <label className="text-muted-foreground/80 text-xs font-bold tracking-wider uppercase">
              <>
                <I18n>Full Name</I18n>
              </>
            </label>
            <div className="relative">
              <UserRound className="text-muted-foreground/60 absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2" />
              <input
                value={name}
                onChange={(event) => setName(event.target.value)}
                className="border-border bg-muted/40 text-foreground shadow-3xs hover:border-border-strong focus:border-primary focus:bg-background focus:ring-primary/10 w-full rounded-xl border py-2.5 pr-4 pl-10 text-sm transition-all focus:ring-4 focus:outline-hidden disabled:cursor-not-allowed disabled:opacity-50"
                placeholder="John Doe"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-muted-foreground/80 text-xs font-bold tracking-wider uppercase">
              <>
                <I18n>Phone Number</I18n>
              </>
            </label>
            <div className="relative">
              <Phone className="text-muted-foreground/60 absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2" />
              <input
                value={phone}
                onChange={(event) => setPhone(event.target.value)}
                className="border-border bg-muted/40 text-foreground shadow-3xs hover:border-border-strong focus:border-primary focus:bg-background focus:ring-primary/10 w-full rounded-xl border py-2.5 pr-4 pl-10 text-sm transition-all focus:ring-4 focus:outline-hidden disabled:cursor-not-allowed disabled:opacity-50"
                placeholder="+880..."
              />
            </div>
          </div>
        </div>

        {}
        <div className="space-y-1.5">
          <label
            htmlFor="password"
            className="text-muted-foreground/80 text-xs font-bold tracking-wider uppercase"
          >
            <>
              <I18n>New Password</I18n>
            </>
          </label>
          <div className="relative">
            <KeyRound className="text-muted-foreground/60 absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2" />
            <input
              id="password"
              name="password"
              type={showPassword ? "text" : "password"}
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              className="border-border bg-muted/40 text-foreground shadow-3xs hover:border-border-strong focus:border-primary focus:bg-background focus:ring-primary/10 w-full rounded-xl border py-2.5 pr-11 pl-10 text-sm transition-all focus:ring-4 focus:outline-hidden disabled:cursor-not-allowed disabled:opacity-50"
              autoComplete="new-password"
              placeholder="••••••••"
            />
            <button
              type="button"
              onClick={() => setShowPassword((value) => !value)}
              className="text-muted-foreground/70 hover:bg-muted hover:text-foreground absolute top-1/2 right-3 inline-flex h-8 w-8 -translate-y-1/2 cursor-pointer items-center justify-center rounded-lg transition-colors"
              aria-label={showPassword ? "Hide Password" : "Show Password"}
              aria-pressed={showPassword}
            >
              {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {}
        <div className="space-y-1.5">
          <label
            htmlFor="confirmPassword"
            className="text-muted-foreground/80 text-xs font-bold tracking-wider uppercase"
          >
            <>
              <I18n>Confirm Password</I18n>
            </>
          </label>
          <div className="relative">
            <KeyRound className="text-muted-foreground/60 absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2" />
            <input
              id="confirmPassword"
              name="confirmPassword"
              type={showPassword ? "text" : "password"}
              value={confirmPassword}
              onChange={(event) => setConfirmPassword(event.target.value)}
              className="border-border bg-muted/40 text-foreground shadow-3xs hover:border-border-strong focus:border-primary focus:bg-background focus:ring-primary/10 w-full rounded-xl border py-2.5 pr-4 pl-10 text-sm transition-all focus:ring-4 focus:outline-hidden disabled:cursor-not-allowed disabled:opacity-50"
              autoComplete="new-password"
              placeholder="••••••••"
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
          disabled={acceptInvite.isPending}
          className="bg-primary text-primary-foreground hover:bg-primary/90 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold shadow-2xs transition-all disabled:pointer-events-none disabled:opacity-50"
        >
          {acceptInvite.isPending && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
          <span>{acceptInvite.isPending ? "Accepting Invite..." : "Accept Invite"}</span>
        </button>
      </form>
    </div>
  );
}
