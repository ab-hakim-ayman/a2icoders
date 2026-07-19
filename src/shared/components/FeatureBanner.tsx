"use client";

import Image from "next/image";
import type { ReactNode } from "react";
import { ScrollReveal } from "@/shared/components/ScrollReveal";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { cva, type VariantProps } from "class-variance-authority";
import { useRouter } from "next/navigation";

type FeatureBannerAction = {
  label: string;
  href: string;
  variant?: "primary" | "secondary";
  icon?: ReactNode;
};

type FeatureBannerStat = {
  label: string;
  value: string;
  tone?: string;
};

const bannerVariants = cva(
  "relative isolate flex w-full items-center overflow-hidden transition-all duration-300",
  {
    variants: {
      variant: {
        classic: "h-[440px] bg-foreground text-background md:h-[480px]",
        glassmorphic: "h-[440px] bg-foreground/40 text-background backdrop-blur-md md:h-[480px]",
        brutalist:
          "my-4 h-[440px] border-4 border-border-strong bg-muted shadow-brand md:h-[480px] text-foreground",
        "gradient-glow": "h-[460px] bg-foreground text-background md:h-[500px]",
        minimal: "bg-background border-border/70 h-[290px] border-b text-foreground",
      },
    },
    defaultVariants: {
      variant: "classic",
    },
  }
);

const overlayVariants = cva(
  "absolute inset-0 z-0 opacity-100 transition-all duration-300 pointer-events-none",
  {
    variants: {
      variant: {
        classic: "bg-foreground/5",
        glassmorphic: "bg-foreground/10 backdrop-blur-3xs",
        brutalist: "bg-transparent",
        "gradient-glow": "bg-foreground/10",
        minimal: "bg-transparent",
      },
    },
    defaultVariants: {
      variant: "classic",
    },
  }
);

const titleVariants = cva("leading-[1.1] font-black tracking-tight transition-all duration-300", {
  variants: {
    variant: {
      minimal: "text-foreground text-xl sm:text-2xl md:text-3xl",
      brutalist:
        "border-b-4 border-border-strong pb-2 font-mono text-2xl text-foreground uppercase sm:text-3xl md:text-4xl ",
      "gradient-glow":
        "bg-gradient-to-r from-white via-zinc-200 to-zinc-500 bg-clip-text text-2xl text-transparent sm:text-3xl md:text-4xl",
      classic: "text-2xl text-background sm:text-3xl md:text-4xl lg:text-5xl drop-shadow-md",
      glassmorphic:
        "text-2xl text-primary-foreground sm:text-3xl md:text-4xl lg:text-5xl drop-shadow-md",
    },
  },
  defaultVariants: {
    variant: "classic",
  },
});

interface FeatureBannerProps extends VariantProps<typeof bannerVariants> {
  eyebrow: string;
  title: string;
  description: string;
  supportingCopy?: string;
  chips?: string[];
  actions?: FeatureBannerAction[];
  stats?: FeatureBannerStat[];
  icon?: ReactNode;
  imageSrc?: string;
  imageAlt?: string;
  imagePriority?: boolean;
  imagePosition?: string;
  videoSrc?: string;
  videoPoster?: string;
}

export function FeatureBanner({
  variant = "classic",
  eyebrow,
  title,
  description,
  supportingCopy,
  chips = [],
  actions = [],
  stats = [],
  icon,
  imageSrc,
  imageAlt = "Feature listing banner",
  imagePriority = false,
  imagePosition = "center",
  videoSrc,
  videoPoster,
}: FeatureBannerProps) {
  const router = useRouter();

  const isMinimal = variant === "minimal";
  const isBrutalist = variant === "brutalist";
  const isGlass = variant === "glassmorphic";
  const isGlow = variant === "gradient-glow";

  const handleNavigation = (href: string) => {
    if (/^https?:\/\//i.test(href)) {
      window.open(href, "_blank", "noopener,noreferrer");
    } else {
      router.push(href);
    }
  };

  return (
    <section className={bannerVariants({ variant })}>
      {imageSrc && !isMinimal && !isGlow && (
        <>
          <Image
            src={imageSrc}
            alt={imageAlt}
            fill
            priority={imagePriority}
            sizes="100vw"
            className={`object-cover transition-all duration-500 select-none ${
              isBrutalist ? "contrast-[1.1] grayscale" : "brightness-100"
            }`}
            style={{ objectPosition: imagePosition }}
          />
          {!isBrutalist && <div className={overlayVariants({ variant })} />}
        </>
      )}

      {videoSrc && !isMinimal && !isGlow && (
        <>
          <video
            src={videoSrc}
            poster={videoPoster}
            autoPlay
            muted
            loop
            playsInline
            className={`absolute inset-0 h-full w-full object-cover transition-all duration-500 select-none ${
              isBrutalist ? "contrast-[1.1] grayscale" : "brightness-100"
            }`}
            style={{ objectPosition: imagePosition }}
          />
          {!isBrutalist && <div className={overlayVariants({ variant })} />}
        </>
      )}

      {isGlow && (
        <div className="absolute inset-0 z-0">
          <div className="bg-primary/20 absolute -top-[40%] -left-[20%] h-[80%] w-[70%] animate-pulse rounded-full blur-[120px]" />
          <div className="bg-primary/15 absolute -right-[10%] -bottom-[30%] h-[70%] w-[60%] rounded-full blur-[100px]" />
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff02_1px,transparent_1px),linear-gradient(to_bottom,#ffffff02_1px,transparent_1px)] bg-[size:32px_32px] opacity-40" />
          <div className={overlayVariants({ variant })} />
        </div>
      )}

      <div className="relative z-10 container-custom py-10 md:py-14 xl:py-16 3xl:py-20 5xl:py-24">
        <ScrollReveal className="w-full">
          <div
            className={`flex w-full max-w-3xl flex-col gap-4 ${
              isBrutalist || isGlass ? "items-start text-left" : "mx-auto items-center text-center"
            }`}
          >
            <div
              className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1 text-[11px] font-bold tracking-[0.2em] uppercase shadow-xs select-none ${
                isMinimal
                  ? "border-primary/20 bg-primary/5 text-primary"
                  : isBrutalist
                    ? "text-foreground border-border-strong bg-warning rounded-none border-2 shadow-md"
                    : isGlass
                      ? "bg-card/10 text-foreground border-border/40 backdrop-blur-md"
                      : "bg-card/5 text-muted-foreground border-border/20"
              }`}
            >
              {icon ? (
                <span className="text-primary flex h-3.5 w-3.5 items-center justify-center">
                  {icon}
                </span>
              ) : (
                <span className="bg-primary h-1.5 w-1.5 rounded-full" />
              )}
              <span>{eyebrow}</span>
            </div>

            <h1 className={titleVariants({ variant })}>{title}</h1>

            <p
              className={`text-sm leading-relaxed sm:text-base ${
                isMinimal
                  ? "text-muted-foreground/90 font-medium"
                  : isBrutalist
                    ? "text-foreground font-mono"
                    : "text-primary-foreground/90 font-normal"
              }`}
            >
              {description}
            </p>

            {supportingCopy ? (
              <p
                className={`text-xs leading-relaxed sm:text-sm ${
                  isMinimal
                    ? "text-muted-foreground/80 font-medium"
                    : isBrutalist
                      ? "text-foreground font-mono"
                      : "text-primary-foreground/80"
                }`}
              >
                {supportingCopy}
              </p>
            ) : null}

            {stats.length > 0 && !isMinimal && (
              <div
                className={`flex flex-wrap gap-x-8 gap-y-3 pt-3 ${
                  isBrutalist || isGlass ? "justify-start" : "justify-center"
                }`}
              >
                {stats.slice(0, 4).map((stat) => (
                  <div key={`${stat.label}-${stat.value}`} className="flex flex-col">
                    <span
                      className={`text-xl font-black tracking-tight sm:text-2xl ${
                        isBrutalist ? "text-foreground font-mono" : "text-primary-foreground"
                      }`}
                    >
                      {stat.value}
                    </span>
                    <span
                      className={`text-[10px] font-semibold tracking-[0.18em] uppercase ${
                        isBrutalist ? "text-foreground" : "text-primary-foreground/70"
                      }`}
                    >
                      {stat.label}
                    </span>
                  </div>
                ))}
              </div>
            )}

            {chips.length > 0 && !isMinimal && (
              <div
                className={`flex flex-wrap gap-2 pt-2 ${
                  isBrutalist || isGlass ? "justify-start" : "justify-center"
                }`}
              >
                {chips.slice(0, 5).map((chip) => (
                  <Badge
                    key={chip}
                    variant={isBrutalist ? "default" : "outline"}
                    className={`px-3.5 py-0.5 text-xs font-medium transition-all duration-200 hover:cursor-pointer ${
                      isBrutalist
                        ? "bg-card text-foreground hover:bg-muted border-border-strong rounded-none border-2 shadow-md"
                        : "bg-card/5 text-foreground hover:bg-card/15 border-border/20 rounded-full backdrop-blur-xs"
                    }`}
                  >
                    {chip}
                  </Badge>
                ))}
              </div>
            )}

            {actions.length > 0 && (
              <div
                className={`flex w-full flex-wrap gap-3 pt-3 ${
                  isBrutalist || isGlass ? "justify-start" : "justify-center"
                }`}
              >
                {actions.slice(0, 2).map((action) => {
                  const isPrimary = action.variant !== "secondary";
                  return (
                    <Button
                      key={`${action.label}-${action.href}`}
                      onClick={() => handleNavigation(action.href)}
                      className={`h-11 rounded-md px-6 text-xs font-bold tracking-wider uppercase transition-all duration-200 hover:-translate-y-0.5 hover:cursor-pointer ${
                        isBrutalist
                          ? "shadow-brand border-border-strong bg-info hover:bg-info/80 text-foreground rounded-none border-2 font-mono"
                          : isPrimary
                            ? "bg-primary text-primary-foreground hover:bg-primary/90 shadow-xs"
                            : "bg-card/5 text-primary-foreground hover:bg-card/15 border-border/40"
                      }`}
                    >
                      <span>{action.label}</span>
                      {action.icon ? (
                        <span className="ml-2">{action.icon}</span>
                      ) : (
                        <span className="ml-1.5">→</span>
                      )}
                    </Button>
                  );
                })}
              </div>
            )}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
