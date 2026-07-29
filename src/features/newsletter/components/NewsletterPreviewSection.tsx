"use client";

import { ArrowUpRight, Mail, Radio, Rocket } from "lucide-react";
import { PreviewSectionHeader } from "@/shared/components";
import { SubscribeForm } from "./SubscribeForm";
import { Badge } from "@/components/ui/badge";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";
import I18n from "@/shared/components/I18n";

const defaultTopics = ["Product updates", "Engineering notes", "Team announcements"];

const containerVariants = cva(
  "relative w-full overflow-hidden bg-background text-foreground transition-all duration-300",
  {
    variants: {
      variant: {
        classic: "bg-background border-y border-border",
        glassmorphic: "bg-background/80 backdrop-blur-md border-y border-border",
        brutalist: "bg-background border-y-4 border-border-strong ",
        "gradient-glow": "bg-background border-y border-border",
        minimal: "bg-background border-0",
      },
      size: {
        sm: "py-6 sm:py-10",
        default: "py-20 sm:py-28",
        lg: "py-24 sm:py-32",
      },
    },
    defaultVariants: { variant: "classic", size: "default" },
  }
);

const previewBadgeVariants = cva(
  "font-sans text-xs font-bold uppercase tracking-[0.2em] px-3 py-1 inline-flex items-center gap-2 select-none",
  {
    variants: {
      variant: {
        classic: "bg-primary/5 border border-primary/10 text-primary rounded-full",
        glassmorphic:
          "bg-card/40 backdrop-blur-xs border border-border text-foreground/80 rounded-full shadow-3xs",
        brutalist:
          "bg-background border-2 border-border-strong text-foreground rounded-none font-bold",
        "gradient-glow": "bg-primary/10 border border-primary/20 text-primary rounded-xl",
        minimal: "bg-transparent border-transparent text-foreground px-0 shadow-none",
      },
    },
    defaultVariants: { variant: "classic" },
  }
);

const cardVariants = cva("relative w-full transition-all duration-300 p-8 sm:p-10", {
  variants: {
    variant: {
      classic: "rounded-xl border border-border bg-card shadow-lg",
      glassmorphic:
        "rounded-xl border border-border bg-card/40 backdrop-blur-xl shadow-xl shadow-foreground/5 ",
      brutalist: "rounded-none border-4 border-border-strong bg-card shadow-brand ",
      "gradient-glow": "rounded-xl border border-primary/20 bg-card shadow-brand",
      minimal: "rounded-xl border border-border/20 bg-background shadow-none",
    },
  },
  defaultVariants: { variant: "classic" },
});

const topicTagVariants = cva(
  "inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold transition-all select-none",
  {
    variants: {
      variant: {
        classic:
          "rounded-xl border border-border bg-card text-foreground/80 shadow-3xs hover:border-primary/50",
        glassmorphic:
          "rounded-full border border-border bg-surface-elevated/40 backdrop-blur-xs text-foreground/80 shadow-3xs",
        brutalist:
          "rounded-none border-2 border-border-strong text-foreground bg-warning hover:bg-warning font-mono shadow-md",
        "gradient-glow": "rounded-lg border border-primary/20 bg-primary-subtle text-primary",
        minimal:
          "rounded-md border border-transparent bg-surface-elevated/50 text-muted-foreground",
      },
    },
    defaultVariants: { variant: "classic" },
  }
);

interface NewsletterPreviewSectionProps extends VariantProps<typeof containerVariants> {
  // 🟢 ১. কাস্টম হেডার প্রপস
  eyebrow?: string;
  title?: string;
  description?: string;
  href?: string;
  ctaLabel?: string;
  hideHeader?: boolean;

  // 🟢 ২. কাস্টম কন্টেন্ট প্রপস
  badgeText?: string;
  contactInfo?: string;
  topics?: string[];

  className?: string;
}

export function NewsletterPreviewSection({
  eyebrow = "Newsletter ecosystem",
  title = "Engineering insights, built for builders.",
  description = "Subscribe to get granular, deeply technical changelogs, structural engineering notes, and product evolution mapping directly from our production workflow.",
  href = "/newsletters",
  ctaLabel = "All newsletter",
  hideHeader = false,
  badgeText = "System Dispatches",
  contactInfo,
  topics = defaultTopics,
  variant = "classic",
  size,
  className,
}: NewsletterPreviewSectionProps) {
  const isBrutalist = variant === "brutalist";

  return (
    <section className={cn(containerVariants({ variant, size }), className)}>
      <div className="container-custom relative">
        <div className="3xl:grid-cols-5 5xl:grid-cols-8 grid gap-16 lg:grid-cols-[1.15fr_0.85fr] lg:items-start lg:gap-20">
          <div className="space-y-8">
            <div className="space-y-5">
              <Badge variant="outline" className={previewBadgeVariants({ variant })}>
                <Radio className={cn("h-3 w-3 animate-pulse", !isBrutalist && "text-primary")} />
                <I18n>{badgeText}</I18n>
              </Badge>

              {!hideHeader && (
                <PreviewSectionHeader
                  eyebrow={eyebrow}
                  title={title}
                  description={description}
                  href={href}
                  ctaLabel={ctaLabel}
                  variant={"stacked"}
                  className="mb-0 max-w-2xl font-sans"
                />
              )}
            </div>

            {topics && topics.length > 0 && (
              <div className="border-border max-w-xl border-t pt-8">
                <p className="text-muted-foreground text-xs font-black tracking-[0.15em] uppercase">
                  <I18n>Payload Architecture</I18n>
                </p>

                <div className="mt-4 flex flex-wrap gap-2">
                  {topics.map((item) => (
                    <div key={item} className={topicTagVariants({ variant })}>
                      <Rocket
                        className={cn("h-3.5 w-3.5", !isBrutalist && "text-muted-foreground/70")}
                      />
                      {item}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className={cardVariants({ variant })}>
            {variant !== "minimal" && variant !== "brutalist" && (
              <div className="bg-primary/5 pointer-events-none absolute -top-4 -right-4 h-40 w-40 rounded-full blur-3xl" />
            )}

            <div
              className={cn(
                "flex items-center justify-between pb-5",
                variant === "brutalist"
                  ? "border-border-strong border-b-2"
                  : "border-border border-b"
              )}
            >
              <span className="text-muted-foreground/80 text-xs font-black tracking-[0.2em] uppercase">
                <I18n>Data Feed Ingestion</I18n>
              </span>
              <ArrowUpRight className="text-muted-foreground/40 h-4 w-4" />
            </div>

            <div className="mt-8 space-y-3">
              <h3
                className={cn(
                  "text-foreground font-sans text-xl font-bold tracking-tight sm:text-2xl",
                  isBrutalist && "font-mono font-black uppercase"
                )}
              >
                <I18n>Get the next dispatch.</I18n>
              </h3>
              <p
                className={cn(
                  "text-muted-foreground text-sm leading-relaxed font-medium",
                  isBrutalist && "text-foreground/80 font-mono text-xs uppercase"
                )}
              >
                <I18n>
                  Zero commercial spam. Zero fluff. Just structured code updates and architectural
                  case studies.
                </I18n>
              </p>
            </div>

            <div className="mt-8">
              <SubscribeForm variant={variant as any} />
            </div>

            <div className="text-muted-foreground mt-6 flex items-start gap-3 text-xs">
              <Mail className="text-muted-foreground/40 mt-0.5 h-4 w-4 shrink-0" />
              <p className="leading-5">
                {contactInfo
                  ? `Need enterprise telemetry query support? Connect at ${contactInfo}.`
                  : "Unsubscribe flawlessly in one click. Your data privacy is hardcoded into our core rules."}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
