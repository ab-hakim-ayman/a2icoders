"use client";

import Image from "next/image";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";
import { cardVariants } from "@/shared/components/card-variants";
import type { Specialization } from "../types/specialization.types";

// 🎯 আইকন বক্স ভ্যারিয়েন্ট
const iconBoxVariants = cva(
  "text-primary relative flex shrink-0 items-center justify-center transition-transform duration-300 group-hover:scale-110",
  {
    variants: {
      size: {
        sm: "h-10 w-10 text-2xl mb-2",
        md: "h-14 w-14 text-3xl mb-3",
        lg: "h-16 w-16 text-4xl mb-4",
      },
    },
    defaultVariants: {
      size: "md",
    },
  }
);

export interface SpecializationCardProps
  extends React.HTMLAttributes<HTMLElement>, VariantProps<typeof cardVariants> {
  specialization: Specialization;
  hide?: boolean;
}

function isImageLike(value: string | null | undefined) {
  if (!value) return false;
  return /^(https?:\/\/|\/|data:image\/)/i.test(value);
}

export function SpecializationCard({
  specialization,
  hide,
  variant,
  size,
  className,
  ...props
}: SpecializationCardProps) {
  if (hide) return null;

  const isImage = isImageLike(specialization.icon);

  return (
    <article className={cn(cardVariants({ variant, size, className }))} {...props}>
      {/* 🟢 ১. আইকন কন্টেইনার */}
      <div className={cn(iconBoxVariants({ size }))}>
        {isImage ? (
          <div className="relative h-full w-full">
            <Image
              src={specialization.icon || ""}
              alt={specialization.title}
              fill
              sizes="(max-width: 768px) 48px, 64px"
              unoptimized
              className="rounded-md object-contain p-1"
            />
          </div>
        ) : (
          <span>{specialization.icon || "🚀"}</span>
        )}
      </div>

      {/* 🟢 ২. টাইটেল */}
      <div className="mb-2 min-w-0">
        <h3
          className={cn(
            "text-foreground group-hover:text-primary line-clamp-2 min-h-[2.8rem] font-bold tracking-tight transition-colors",
            size === "sm"
              ? "min-h-[2.3rem] text-base"
              : size === "lg"
                ? "min-h-[3.2rem] text-2xl"
                : "text-xl"
          )}
        >
          {specialization.title}
        </h3>
      </div>

      {/* 🟢 ৩. ডেসক্রিপশন (flex-1 স্পেস লক) */}
      <div className="flex-1">
        <p
          className={cn(
            "text-muted-foreground line-clamp-3 leading-relaxed",
            size === "sm" ? "text-xs" : "text-sm"
          )}
        >
          {specialization.shortDesc}
        </p>
      </div>
    </article>
  );
}
