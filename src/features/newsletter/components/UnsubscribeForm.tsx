"use client";

import { useState, type FormEvent } from "react";
import { ArrowRight, Check, LoaderCircle, Mail, AlertTriangle, KeyRound } from "lucide-react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";
import I18n from "@/shared/components/I18n";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { useInitiateUnsubscribe, useVerifyUnsubscribe } from "../hooks/useNewsletter";

const formContainerVariants = cva("w-full transition-all duration-300", {
  variants: {
    variant: {
      classic: "space-y-4",
      glassmorphic: "space-y-4 p-1 backdrop-blur-3xs rounded-xl",
      brutalist: "space-y-5",
      "gradient-glow": "space-y-4 relative group/form",
      minimal: "space-y-3.5",
    },
  },
  defaultVariants: { variant: "classic" },
});

const inputWrapperVariants = cva(
  "flex items-center gap-3 w-full transition-all duration-300 bg-transparent",
  {
    variants: {
      variant: {
        classic: "border-b border-border/60 focus-within:border-primary/80 pb-1.5",
        glassmorphic: "border-b border-border/40 focus-within:border-info/80 pb-2",
        brutalist:
          "border-2 border-border-strong px-4 py-1.5 bg-background shadow-brand focus-within:translate-x-0.5 focus-within:translate-y-0.5 focus-within:shadow-md",
        "gradient-glow":
          "border-b border-border focus-within:border-primary focus-within:shadow-[0_1px_0_0_rgba(99,102,241,1)] pb-1.5",
        minimal: "border-b border-border/20 focus-within:border-foreground/40 pb-1",
      },
    },
    defaultVariants: { variant: "classic" },
  }
);

const actionButtonVariants = cva(
  "group inline-flex shrink-0 items-center justify-center gap-2 font-bold uppercase tracking-[0.14em] text-[10px] transition-all duration-300 disabled:cursor-not-allowed disabled:opacity-50 select-none",
  {
    variants: {
      variant: {
        classic:
          "bg-destructive text-destructive-foreground hover:bg-destructive/90 px-5 py-2.5 rounded-full shadow-3xs",
        glassmorphic:
          "bg-card/80 border border-destructive/60 text-destructive hover:bg-destructive/10 px-5 py-2.5 rounded-full backdrop-blur-md shadow-3xs",
        brutalist:
          "bg-destructive text-background border-2 border-border-strong hover:bg-destructive px-5 py-2.5 rounded-none font-black shadow-md active:translate-x-0 active:translate-y-0 active:shadow-none",
        "gradient-glow":
          "bg-destructive text-destructive-foreground hover:opacity-90 px-6 py-2.5 rounded-xl shadow-md shadow-destructive/10",
        minimal:
          "bg-transparent text-destructive hover:underline px-0 py-2.5 rounded-none shadow-none",
      },
    },
    defaultVariants: { variant: "classic" },
  }
);

const alertBannerVariants = cva(
  "flex items-center gap-2.5 px-3 py-3 text-xs font-semibold leading-relaxed transition-all",
  {
    variants: {
      status: {
        success: "border-l-2 border-success/30 bg-success/10 text-success",
        error: "border-l-2 border-destructive/30 bg-destructive/10 text-destructive",
      },
      variant: {
        classic: "",
        glassmorphic: "backdrop-blur-xs rounded-lg",
        brutalist: "border-2 border-border-strong rounded-none font-mono uppercase bg-background",
        "gradient-glow": "rounded-xl border border-border/40",
        minimal: "border-0 bg-transparent px-0 py-1",
      },
    },
    defaultVariants: { variant: "classic" },
  }
);

interface UnsubscribeFormProps extends VariantProps<typeof formContainerVariants> {
  className?: string;
}

export function UnsubscribeForm({ variant = "classic", className }: UnsubscribeFormProps) {
  const initiateUnsubscribe = useInitiateUnsubscribe();
  const verifyUnsubscribe = useVerifyUnsubscribe();

  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalError, setModalError] = useState<string | null>(null);

  const isBrutalist = variant === "brutalist";
  const isMinimal = variant === "minimal";

  const handleInitiate = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    setError(null);
    setSuccess(false);

    try {
      await initiateUnsubscribe.mutateAsync({ email });
      setIsModalOpen(true);
    } catch (err: any) {
      setError(err?.response?.data?.message || err.message || "Failed to initiate unsubscribe");
    }
  };

  const handleVerify = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setModalError(null);

    try {
      await verifyUnsubscribe.mutateAsync({ email, token: otp });
      setIsModalOpen(false);
      setSuccess(true);
      setEmail("");
      setOtp("");
    } catch (err: any) {
      setModalError(err?.response?.data?.message || err.message || "Failed to verify OTP");
    }
  };

  return (
    <>
      <form onSubmit={handleInitiate} className={cn(formContainerVariants({ variant }), className)}>
        <div className={inputWrapperVariants({ variant })}>
          <div className="flex min-w-0 flex-1 flex-col">
            <label
              htmlFor="unsubscribe-email"
              className={cn(
                "text-muted-foreground/80 mb-1 block text-[9px] font-black tracking-[0.2em] uppercase select-none",
                isBrutalist && "text-foreground font-mono"
              )}
            >
              <I18n>Email address to unsubscribe</I18n>
            </label>

            <div className="flex w-full items-center gap-2.5">
              {!isMinimal && (
                <Mail
                  className={cn(
                    "text-destructive h-3.5 w-3.5 shrink-0 transition-transform duration-300 group-focus-within/form:scale-105",
                    isBrutalist && "text-foreground"
                  )}
                />
              )}

              <input
                id="unsubscribe-email"
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="Enter your email address..."
                autoComplete="email"
                required
                disabled={initiateUnsubscribe.isPending}
                className={cn(
                  "text-foreground placeholder:text-muted-foreground/50 min-w-0 flex-1 border-0 bg-transparent p-0 py-2.5 text-sm outline-hidden focus:ring-0 focus:outline-hidden",
                  isBrutalist && "font-mono"
                )}
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={initiateUnsubscribe.isPending}
            className={actionButtonVariants({ variant })}
          >
            {initiateUnsubscribe.isPending ? (
              <>
                <LoaderCircle className="h-3.5 w-3.5 animate-spin" />
                <span>
                  <I18n>Processing...</I18n>
                </span>
              </>
            ) : (
              <>
                <span>
                  <I18n>Unsubscribe</I18n>
                </span>
                {!isMinimal && (
                  <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5" />
                )}
              </>
            )}
          </button>
        </div>

        {success && (
          <div role="status" className={alertBannerVariants({ status: "success", variant })}>
            <Check className="h-4 w-4 shrink-0" />
            <span>
              <I18n>You have been successfully unsubscribed.</I18n>
            </span>
          </div>
        )}

        {error && (
          <div role="alert" className={alertBannerVariants({ status: "error", variant })}>
            <AlertTriangle className="h-4 w-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}
      </form>

      <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Verification Required</DialogTitle>
            <DialogDescription>
              We've sent a 6-digit verification code to <strong>{email}</strong>. Please enter it
              below to confirm your unsubscription.
            </DialogDescription>
          </DialogHeader>

          <form onSubmit={handleVerify} className="space-y-4 pt-4">
            <div className={inputWrapperVariants({ variant: "classic" })}>
              <div className="flex w-full items-center gap-2.5">
                <KeyRound className="text-muted-foreground h-4 w-4 shrink-0" />
                <input
                  id="otp"
                  type="text"
                  value={otp}
                  onChange={(e) => setOtp(e.target.value)}
                  placeholder="Enter 6-digit code"
                  required
                  disabled={verifyUnsubscribe.isPending}
                  className="text-foreground placeholder:text-muted-foreground/50 min-w-0 flex-1 border-0 bg-transparent p-0 py-2.5 text-sm outline-hidden focus:ring-0 focus:outline-hidden"
                />
              </div>
            </div>

            {modalError && (
              <div
                role="alert"
                className={alertBannerVariants({ status: "error", variant: "classic" })}
              >
                <AlertTriangle className="h-4 w-4 shrink-0" />
                <span>{modalError}</span>
              </div>
            )}

            <div className="mt-4 flex justify-end">
              <button
                type="submit"
                disabled={verifyUnsubscribe.isPending}
                className={actionButtonVariants({ variant: "classic" })}
              >
                {verifyUnsubscribe.isPending ? (
                  <>
                    <LoaderCircle className="h-3.5 w-3.5 animate-spin" />
                    <span>Verifying...</span>
                  </>
                ) : (
                  <span>Verify & Unsubscribe</span>
                )}
              </button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </>
  );
}
