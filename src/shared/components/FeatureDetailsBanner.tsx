"use client";

import Image from "next/image";
import type { ReactNode } from "react";
import { ScrollReveal } from "@/shared/components/ScrollReveal";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft } from "lucide-react";
import { useRouter } from "next/navigation";
import { cva, type VariantProps } from "class-variance-authority";

const bannerVariants = cva(
  "relative isolate flex w-full items-center overflow-hidden border-b transition-all duration-300",
  {
    variants: {
      variant: {
        classic: "min-h-[400px] bg-foreground text-background border-b-border-strong",
        glassmorphic:
          "min-h-[400px] bg-foreground/40 text-background backdrop-blur-md border-border/40",
        brutalist:
          "min-h-[380px] border-b-4 border-border-strong bg-warning-subtle text-foreground ",
        "gradient-glow": "min-h-[440px] border-transparent bg-foreground text-background",
        minimal: "bg-background border-border/60 min-h-[290px] text-foreground",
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

const titleVariants = cva("leading-[1.12] tracking-tight transition-all duration-300", {
  variants: {
    variant: {
      minimal: "text-foreground text-xl font-extrabold sm:text-2xl md:text-3xl lg:text-4xl",
      brutalist: "font-mono text-2xl font-black text-foreground uppercase sm:text-3xl md:text-4xl",
      classic: "text-2xl font-black text-background sm:text-3xl md:text-4xl drop-shadow-xs",
      glassmorphic:
        "text-2xl font-black text-primary-foreground sm:text-3xl md:text-4xl drop-shadow-xs",
      "gradient-glow":
        "bg-gradient-to-r from-white via-zinc-200 to-zinc-500 bg-clip-text text-2xl font-black text-transparent sm:text-3xl md:text-4xl",
    },
  },
  defaultVariants: {
    variant: "classic",
  },
});

interface FeatureDetailsBannerProps extends VariantProps<typeof bannerVariants> {
  backHref: string;
  backLabel?: string;
  eyebrow?: string;
  title: string;
  description?: string;
  stats?: { label: string; value: string }[];
  badges?: string[];
  imageSrc?: string;
  imageAlt?: string;
  videoSrc?: string;
  imagePosition?: string;
  children?: ReactNode;
}

export function FeatureDetailsBanner({
  variant = "classic",
  backHref,
  backLabel = "Back",
  eyebrow,
  title,
  description,
  stats = [],
  badges = [],
  imageSrc,
  imageAlt = "Details asset thumbnail",
  videoSrc,
  imagePosition = "center",
  children,
}: FeatureDetailsBannerProps) {
  const router = useRouter();

  const isMinimal = variant === "minimal";
  const isBrutalist = variant === "brutalist";
  const isGlass = variant === "glassmorphic";
  const isGlow = variant === "gradient-glow";

  return (
    <section className={bannerVariants({ variant })}>
      {(videoSrc || imageSrc) && !isMinimal && !isGlow && (
        <>
          {videoSrc ? (
            <video
              src={videoSrc}
              autoPlay
              loop
              muted
              playsInline
              className={`absolute inset-0 h-full w-full object-cover transition-all duration-700 select-none ${isBrutalist ? "contrast-[1.1] grayscale" : "brightness-100"
                }`}
              style={{ objectPosition: imagePosition }}
            />
          ) : (
            imageSrc && (
              <Image
                src={imageSrc}
                alt={imageAlt}
                fill
                priority
                sizes="100vw"
                className={`object-cover transition-all duration-700 select-none ${isBrutalist ? "contrast-[1.1] grayscale" : "brightness-100"
                  }`}
                style={{ objectPosition: imagePosition }}
              />
            )
          )}
          {!isBrutalist && <div className={overlayVariants({ variant })} />}
        </>
      )}

      {isGlow && (
        <div className="absolute inset-0 z-0 overflow-hidden">
          <div className="bg-success/10 absolute top-[20%] right-[10%] h-[450px] w-[450px] animate-pulse rounded-full blur-[130px]" />
          <div className="bg-primary/10 absolute bottom-[10%] left-[5%] h-[350px] w-[350px] rounded-full blur-[110px]" />
          <div className={overlayVariants({ variant })} />
        </div>
      )}

      <div className="relative z-10 container-custom py-10 md:py-14 xl:py-16 3xl:py-20 5xl:py-24">
        <ScrollReveal className="w-full">
          <div
            className={`grid grid-cols-1 gap-8 lg:grid-cols-[1.25fr_0.75fr] lg:gap-12 xl:gap-14 3xl:gap-16 5xl:gap-20 ${isGlow || isGlass ? "items-center" : "items-end"
              } 3xl:grid-cols-5 5xl:grid-cols-8`}
          >
            <div className="max-w-3xl space-y-4 text-left">
              <Button
                variant={isBrutalist ? "default" : "ghost"}
                onClick={() => router.push(backHref)}
                className={`group -ml-3 h-9 rounded-md px-3 text-xs font-bold tracking-wider uppercase transition-all hover:cursor-pointer ${isBrutalist
                    ? "bg-card text-foreground hover:bg-muted border-border-strong rounded-none border-2 shadow-md"
                    : isMinimal
                      ? "text-muted-foreground hover:text-foreground"
                      : "text-primary-foreground/80 hover:text-primary-foreground"
                  }`}
              >
                <span className="flex items-center">
                  <ArrowLeft className="text-primary mr-2 h-3.5 w-3.5 transition-transform group-hover:-translate-x-0.5" />
                  {backLabel}
                </span>
              </Button>

              {(eyebrow || badges.length > 0) && (
                <div className="flex flex-wrap items-center gap-2 pt-1">
                  {eyebrow && (
                    <Badge
                      className={`px-3 py-0.5 text-[10px] font-extrabold tracking-widest uppercase shadow-xs ${isBrutalist
                          ? "text-foreground border-border-strong bg-info rounded-none border-2 shadow-md"
                          : "bg-primary text-primary-foreground"
                        }`}
                    >
                      {eyebrow}
                    </Badge>
                  )}
                  {badges.map((badge) => (
                    <Badge
                      key={badge}
                      variant="secondary"
                      className={`rounded-full px-3.5 py-0.5 text-[11px] font-semibold backdrop-blur-xs ${isBrutalist
                          ? "bg-card text-foreground border-border-strong rounded-none border-2"
                          : "bg-card/20 text-primary-foreground border-border/40"
                        }`}
                    >
                      {badge}
                    </Badge>
                  ))}
                </div>
              )}

              <h1 className={titleVariants({ variant })}>{title}</h1>

              {description && (
                <p
                  className={`text-sm leading-relaxed sm:text-base ${isMinimal
                      ? "text-muted-foreground"
                      : isBrutalist
                        ? "text-foreground font-mono"
                        : "text-primary-foreground/90"
                    }`}
                >
                  {description}
                </p>
              )}

              {children && <div className="pt-2">{children}</div>}
            </div>

            {stats.length > 0 && (
              <div
                className={`grid grid-cols-2 gap-4 p-2 lg:pl-10 xl:gap-5 3xl:gap-6 5xl:gap-8 ${isBrutalist
                    ? "text-foreground shadow-brand border-border-strong bg-success rounded-none border-2 p-6 font-mono"
                    : isGlass
                      ? "bg-card/5 border-border/20 rounded-lg border p-6 shadow-2xl backdrop-blur-md"
                      : isMinimal
                        ? "border-border/80 text-foreground border-l"
                        : "text-primary-foreground border-border/20 border-l"
                  }`}
              >
                {stats.slice(0, 4).map((stat, idx) => (
                  <div key={idx} className="space-y-1.5">
                    <p className="text-2xl leading-none font-black tracking-tight sm:text-3xl">
                      {stat.value}
                    </p>
                    <p
                      className={`text-[10px] leading-none font-bold tracking-widest uppercase ${isBrutalist ? "text-foreground" : "text-primary-foreground/70"
                        }`}
                    >
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
