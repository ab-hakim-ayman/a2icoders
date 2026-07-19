"use client";
import { Mail, Sparkles } from "lucide-react";
import { SubscribeForm } from "./SubscribeForm";
import I18n from "@/shared/components/I18n";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const sectionContainerVariants = cva("container-custom py-8 sm:py-10 transition-all duration-300", {
  variants: {
    variant: {
      classic: "",
      glassmorphic: "",
      brutalist: "",
      "gradient-glow": "",
      minimal: "",
    },
  },
  defaultVariants: { variant: "classic" },
});

const sectionCardVariants = cva(
  "relative overflow-hidden px-6 py-10 sm:px-8 sm:py-12 lg:px-10 transition-all duration-300",
  {
    variants: {
      variant: {
        classic: "rounded-xl border border-border bg-card shadow-xl",
        glassmorphic: "rounded-xl border border-border/40 bg-card/40 backdrop-blur-xl shadow-xl",
        brutalist: "rounded-none border-4 border-border-strong bg-card shadow-brand ",
        "gradient-glow": "rounded-xl border border-primary/20 bg-card shadow-brand",
        minimal: "rounded-xl border border-border/20 bg-background shadow-none",
      },
    },
    defaultVariants: { variant: "classic" },
  }
);

const badgeVariants = cva(
  "inline-flex items-center gap-2 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.18em] transition-all select-none",
  {
    variants: {
      variant: {
        classic:
          "rounded-full border border-border bg-surface-elevated text-muted-foreground shadow-sm",
        glassmorphic:
          "rounded-full border border-border/50 bg-card/40 backdrop-blur-xs text-foreground/80 shadow-3xs",
        brutalist:
          "rounded-none border-2 border-border-strong text-foreground bg-background font-mono shadow-md",
        "gradient-glow": "rounded-xl border border-primary/20 bg-primary/10 text-primary",
        minimal: "rounded-md border-transparent bg-transparent text-foreground/70 px-0 py-0",
      },
    },
    defaultVariants: { variant: "classic" },
  }
);

const formBoxVariants = cva("p-6 sm:p-7 transition-all duration-300", {
  variants: {
    variant: {
      classic: "rounded-lg border border-border bg-surface-elevated",
      glassmorphic: "rounded-lg border border-border/40 bg-surface-elevated/40 backdrop-blur-xs",
      brutalist: "rounded-none border-4 border-border-strong bg-warning shadow-brand ",
      "gradient-glow": "rounded-lg border border-primary/10 bg-primary/5",
      minimal: "rounded-lg border-border/20 bg-surface-elevated/20",
    },
  },
  defaultVariants: { variant: "classic" },
});

const topicVariants = cva(
  "inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium transition-all select-none",
  {
    variants: {
      variant: {
        classic: "rounded-full border border-border bg-surface-elevated text-muted-foreground",
        glassmorphic:
          "rounded-full border border-border/40 bg-surface-elevated/30 backdrop-blur-xs text-foreground/80 shadow-3xs",
        brutalist:
          "rounded-none border-2 border-border-strong text-foreground bg-background font-mono",
        "gradient-glow": "rounded-xl border border-primary/20 bg-primary/5 text-primary/80",
        minimal: "rounded-md border-transparent bg-surface-elevated/50 text-muted-foreground",
      },
    },
    defaultVariants: { variant: "classic" },
  }
);

interface NewsletterSectionProps extends VariantProps<typeof sectionContainerVariants> {
  title?: string;
  description?: string;
  className?: string;
}

export function NewsletterSection({
  title = "Subscribe to Our Newsletter",
  description = "Get the latest updates and news delivered straight to your inbox.",
  className = "",
  variant = "classic",
}: NewsletterSectionProps) {
  const isBrutalist = variant === "brutalist";

  return (
    <section className={cn(sectionContainerVariants({ variant }), className)}>
      <div className={sectionCardVariants({ variant })}>
        <div className="relative z-10 grid gap-8 lg:grid-cols-[1fr_0.92fr] lg:items-center 3xl:grid-cols-5 5xl:grid-cols-8">
          <div>
            <span className={badgeVariants({ variant })}>
              <Sparkles className={cn("h-4 w-4", !isBrutalist && "text-primary")} />
              <I18n>Newsletter</I18n>
            </span>
            <h2
              className={cn(
                "text-foreground mt-5 text-3xl font-semibold tracking-tighter sm:text-4xl",
                isBrutalist && "font-mono font-black uppercase"
              )}
            >
              {title}
            </h2>
            <p
              className={cn(
                "text-muted-foreground mt-4 max-w-2xl text-sm leading-8 sm:text-base",
                isBrutalist && "text-foreground/80 font-mono text-xs uppercase"
              )}
            >
              {description}
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <span className={topicVariants({ variant })}>
                <Mail className="h-3.5 w-3.5" /> <I18n>Launch notes</I18n>
              </span>
              <span className={topicVariants({ variant })}>
                <I18n>Product updates</I18n>
              </span>
              <span className={topicVariants({ variant })}>
                <I18n>Engineering insight</I18n>
              </span>
            </div>
          </div>
          <div className={formBoxVariants({ variant })}>
            <SubscribeForm variant={variant as any} />
            <p
              className={cn(
                "text-muted-foreground mt-4 text-sm",
                isBrutalist && "text-foreground font-mono text-[10px] font-bold uppercase"
              )}
            >
              <I18n>We respect your privacy. Unsubscribe at any time.</I18n>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
