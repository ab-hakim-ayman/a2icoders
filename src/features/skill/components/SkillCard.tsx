"use client";

import Image from "next/image";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";
import { cardVariants } from "@/shared/components/card-variants";
import { Link } from "@/shared/i18n";
import { Skill } from "../types/skill.types";

// 🎯 আইকন/লোগো সাইজ ভ্যারিয়েন্ট
const iconVariants = cva(
  "text-primary relative flex shrink-0 items-center justify-center font-bold transition-transform duration-300 ease-out group-hover:scale-110",
  {
    variants: {
      size: {
        sm: "h-8 w-8 text-lg",
        md: "h-12 w-12 text-2xl",
        lg: "h-16 w-16 text-3xl",
      },
    },
    defaultVariants: {
      size: "md",
    },
  }
);

export interface SkillCardProps
  extends React.HTMLAttributes<HTMLElement>, VariantProps<typeof cardVariants> {
  skill: Skill;
  onClick?: () => void;
  href?: string;
  hide?: boolean;
}

function isImageLike(value: string | null | undefined) {
  if (!value) return false;
  return /^(https?:\/\/|\/|data:image\/)/i.test(value);
}

function shouldRenderRawIcon(value: string | null | undefined) {
  if (!value) return false;
  const trimmed = value.trim();
  return trimmed.length <= 3 && !/\s/.test(trimmed);
}

export function SkillCard({
  skill,
  onClick,
  href,
  hide,
  variant,
  size,
  className,
  ...props
}: SkillCardProps) {
  if (hide) return null;
  const isImage = isImageLike(skill.icon);
  const showRawIcon = shouldRenderRawIcon(skill.icon);

  const cardContent = (
    <article
      onClick={onClick}
      className={cn(
        cardVariants({ variant, size, className }),
        "items-center justify-center text-center"
      )}
      {...props}
    >
      {/* 🟢 ১. আইকন কন্টেইনার */}
      <div className={cn(iconVariants({ size }))}>
        {showRawIcon ? (
          <span className="leading-none">{skill.icon}</span>
        ) : isImage ? (
          <div className="relative h-full w-full">
            <Image
              src={skill.icon || ""}
              alt={skill.title}
              fill
              sizes="(max-width: 768px) 48px, 64px"
              unoptimized
              className="object-contain p-1"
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
            {skill.title.slice(0, 2).toUpperCase()}
          </span>
        )}
      </div>

      {/* 🟢 ২. টাইটেল (টেক্সট ট্রাঙ্কেট ও সেন্টার এলাইনমেন্ট) */}
      <div className="w-full">
        <h3
          className={cn(
            "text-foreground/90 group-hover:text-primary truncate font-semibold tracking-tight transition-colors duration-300",
            size === "sm" ? "text-xs" : size === "lg" ? "text-base" : "text-sm"
          )}
        >
          {skill.title}
        </h3>
      </div>
    </article>
  );

  return href ? (
    <Link href={href} className="block h-full w-full">
      {cardContent}
    </Link>
  ) : (
    cardContent
  );
}
