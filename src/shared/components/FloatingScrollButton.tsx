"use client";

import { useEffect, useState } from "react";
import { ArrowDown, ArrowUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cva, type VariantProps } from "class-variance-authority";

// 🎛️ CVA diye button-er variant styling (base class e cursor-default add kora hoyeche)
const scrollButtonVariants = cva(
  "z-10 h-11 w-11 cursor-default p-0 transition-all duration-200 hover:-translate-y-0.5",
  {
    variants: {
      variant: {
        classic:
          "bg-card border border-border text-foreground hover:bg-muted hover:border-primary/30 shadow-md rounded-full",
        glassmorphic:
          "bg-background/40 border border-border/40 text-foreground backdrop-blur-md hover:bg-card/10 shadow-lg rounded-full",
        brutalist:
          "bg-card border-3 border-border-strong text-foreground rounded-none shadow-brand hover:bg-muted",
        "gradient-glow":
          "bg-foreground border border-border text-background shadow-brand hover:border-primary/50 rounded-full",
        minimal:
          "bg-transparent border-transparent text-muted-foreground hover:text-foreground hover:bg-muted rounded-xl shadow-none",
      },
    },
    defaultVariants: {
      variant: "classic",
    },
  }
);

export interface FloatingScrollButtonProps extends VariantProps<typeof scrollButtonVariants> {
  className?: string;
}

function getScrollMetrics() {
  if (typeof window === "undefined") {
    return { scrollTop: 0, viewportHeight: 0, documentHeight: 0, maxScroll: 0, progress: 0 };
  }
  const scrollTop = window.scrollY;
  const viewportHeight = window.innerHeight;
  const documentHeight = document.documentElement.scrollHeight;
  const maxScroll = Math.max(documentHeight - viewportHeight, 0);
  const progress = maxScroll === 0 ? 0 : scrollTop / maxScroll;

  return { scrollTop, viewportHeight, documentHeight, maxScroll, progress };
}

export function FloatingScrollButton({
  variant = "classic",
  className = "",
}: FloatingScrollButtonProps) {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [canScroll, setCanScroll] = useState(false);

  useEffect(() => {
    const sync = () => {
      const { maxScroll, progress } = getScrollMetrics();
      setCanScroll(maxScroll > 160);
      setScrollProgress(progress);
    };

    sync();

    window.addEventListener("scroll", sync, { passive: true });
    window.addEventListener("resize", sync);

    return () => {
      window.removeEventListener("scroll", sync);
      window.removeEventListener("resize", sync);
    };
  }, []);

  if (!canScroll) return null;

  const shouldGoTop = scrollProgress > 0.52;

  const handleClick = () => {
    const { documentHeight } = getScrollMetrics();
    window.scrollTo({
      top: shouldGoTop ? 0 : documentHeight,
      behavior: "smooth",
    });
  };

  const isMinimal = variant === "minimal";
  const isBrutalist = variant === "brutalist";
  const isGlow = variant === "gradient-glow";

  const radius = 20;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - scrollProgress * circumference;

  return (
    <div
      className={`group fixed right-5 bottom-5 z-40 flex items-center justify-center sm:right-6 sm:bottom-6 ${className}`}
    >
      {/* 🔄 SVG Progress Circle */}
      {!isMinimal && !isBrutalist && (
        <svg className="pointer-events-none absolute z-0 h-13 w-13 -rotate-90" aria-hidden="true">
          <circle
            cx="26"
            cy="26"
            r={radius}
            className="stroke-muted/20 fill-none"
            strokeWidth="2.5"
          />
          <circle
            cx="26"
            cy="26"
            r={radius}
            className={`fill-none transition-all duration-700 ease-out ${
              isGlow ? "stroke-primary" : "stroke-primary/70"
            }`}
            strokeWidth="2.5"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
          />
        </svg>
      )}

      {/* 🔘 Scroll Button trigger via CVA (with cursor-default) */}
      <Button
        type="button"
        variant="ghost"
        onClick={handleClick}
        aria-label={shouldGoTop ? "Scroll to top" : "Scroll to bottom"}
        className={scrollButtonVariants({ variant })}
      >
        {shouldGoTop ? (
          <ArrowUp className="h-4 w-4 transition-transform group-hover:-translate-y-0.5" />
        ) : (
          <ArrowDown className="h-4 w-4 transition-transform group-hover:translate-y-0.5" />
        )}
      </Button>
    </div>
  );
}
