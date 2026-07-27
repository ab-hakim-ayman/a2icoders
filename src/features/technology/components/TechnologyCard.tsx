"use client";

import Image from "next/image";
import { useState } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";
import { cardVariants } from "@/shared/components/card-variants";

// 🎯 লোগো ও আইকনের সাইজ ভ্যারিয়েন্ট অনুযায়ী স্কেল করার লজিক
const iconVariants = cva(
  "relative flex shrink-0 items-center justify-center transition-transform duration-300 ease-out group-hover:scale-110",
  {
    variants: {
      size: {
        sm: "h-8 w-8",
        md: "h-12 w-12",
        lg: "h-16 w-16",
      },
    },
    defaultVariants: {
      size: "md",
    },
  }
);

export interface TechnologyCardProps
  extends React.HTMLAttributes<HTMLElement>, VariantProps<typeof cardVariants> {
  technology: {
    title: string;
    logo?: string | null;
  };
  hide?: boolean;
}

function isImageSource(value?: string | null) {
  if (!value) return false;
  return /^(https?:\/\/|\/|data:image\/)/i.test(value);
}

export function TechnologyCard({
  technology,
  hide,
  variant,
  size,
  className,
  ...props
}: TechnologyCardProps) {
  if (hide) return null;
  const [imageFailed, setImageFailed] = useState(false);
  const hasImageIcon = isImageSource(technology.logo) && !imageFailed;

  return (
    <article
      className={cn(
        cardVariants({ variant, size, className }),
        "items-center justify-center text-center"
      )}
      {...props}
    >
      {/* 🟢 আইকন বক্স */}
      <div className={cn(iconVariants({ size }))}>
        {hasImageIcon ? (
          <div className="relative h-full w-full">
            <Image
              src={technology.logo || ""}
              alt={`${technology.title} logo`}
              fill
              sizes="(max-width: 768px) 48px, 64px"
              unoptimized
              className="object-contain"
              onError={() => setImageFailed(true)}
            />
          </div>
        ) : (
          <span
            aria-hidden="true"
            className={cn(
              "text-muted-foreground font-bold tracking-wider uppercase select-none",
              size === "sm" ? "text-xs" : size === "lg" ? "text-base" : "text-sm"
            )}
          >
            {technology.logo?.trim() || technology.title.slice(0, 2).toUpperCase()}
          </span>
        )}
      </div>

      {/* 🟢 টাইটেল বক্স */}
      <div className="w-full">
        <h3 className="line-clamp-2 min-h-[3rem] text-base font-bold">{technology.title}</h3>
      </div>
    </article>
  );
}
