"use client";

import Image from "next/image";
import { Link } from "@/shared/i18n";
import { Skill } from "../types/skill.types";

interface SkillCardProps {
  skill: Skill;
  onClick?: () => void;
  href?: string;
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

export function SkillCard({ skill, onClick, href }: SkillCardProps) {
  const isImage = isImageLike(skill.icon);
  const showRawIcon = shouldRenderRawIcon(skill.icon);

  const content = (
    <article
      onClick={onClick}
      /* 🔧 h-full w-full নিশ্চিত করা হলো যেন গ্রিডের সব কার্ড সমান ডাইমেনশন পায় */
      className="group border-border bg-card ui-card-hover flex h-full w-full flex-col items-center justify-center gap-4 rounded-none sm:rounded-lg border p-6 text-center shadow-sm cursor-pointer transition-all duration-300"
    >
      {/* 🔧 ব্যাকগ্রাউন্ড, বর্ডার এবং শ্যাডো রিমুভ করে শুধু ফিক্সড সাইজ (h-16 w-16) ও হোভার অ্যানিমেশন রাখা হলো */}
      <div className="text-primary relative flex h-16 w-16 shrink-0 items-center justify-center transition-transform duration-300 group-hover:scale-105 font-bold text-xl">
        {showRawIcon ? <span className="text-4xl leading-none">{skill.icon}</span> : null}

        {isImage ? (
          <Image
            src={skill.icon || ""}
            alt={skill.title}
            fill
            sizes="64px"
            unoptimized
            /* 🔧 আইকনটি যেন বক্সের ভেতর সুন্দরভাবে ফিট হয় তাই p-0 বা হালকা p-1 ব্যবহার করতে পারেন */
            className="object-contain p-1 rounded-md"
          />
        ) : null}

        {!isImage && !showRawIcon ? (
          <span aria-hidden="true" className="tracking-wider text-muted-foreground text-sm font-semibold">
            {skill.title.slice(0, 2).toUpperCase()}
          </span>
        ) : null}
      </div>

      <div className="w-full min-w-0">
        <h3 className="text-foreground line-clamp-2 text-base font-bold tracking-tight">
          {skill.title}
        </h3>
      </div>
    </article>
  );

  return href ? (
    <Link href={href} className="block h-full w-full">
      {content}
    </Link>
  ) : (
    content
  );
}