"use client";
import Image from "next/image";
import { useState } from "react";

interface TechnologyCardProps {
  technology: {
    title: string;
    logo?: string | null;
  };
}

function isImageSource(value?: string | null) {
  if (!value) return false;
  return /^(https?:\/\/|\/|data:image\/)/i.test(value);
}

export function TechnologyCard({ technology }: TechnologyCardProps) {
  const [imageFailed, setImageFailed] = useState(false);
  const hasImageIcon = isImageSource(technology.logo) && !imageFailed;

  return (
    <div
      /* 
        🔧 [Rule 5: Edge Bleed Correction] -> মোবাইলে ফুল-উইডথ স্ক্রিন টাচ করলে rounded-none, বড় স্ক্রিনে sm:rounded-lg
        🔧 আইকন উপরে এবং টাইটেল নিচে পারফেক্টলি সেন্টার অ্যালাইন করার জন্য ফ্লেক্স লেআউট অপ্টিমাইজ করা হয়েছে 
      */
      className="group border-border bg-card/50 hover:bg-card flex h-full w-full flex-col items-center justify-center gap-3 rounded-none sm:rounded-lg border p-5 shadow-xs transition-all duration-300 ease-out text-center"
    >
      {/* 🔧 আইকন বক্স: সম্পূর্ণ বর্ডার/ব্যাকগ্রাউন্ড ছাড়া ক্লিন ফিক্সড সাইজ (h-12 w-12) */}
      <div className="relative flex h-12 w-12 shrink-0 items-center justify-center transition-transform duration-300 ease-out group-hover:scale-105">
        {hasImageIcon ? (
          <div className="relative h-full w-full">
            <Image
              src={technology.logo || ""}
              alt={`${technology.title} logo`}
              fill
              sizes="48px"
              unoptimized
              /* 🔧 SVG/PNG লোগো যেন কোনো কাটাকাটি ছাড়া নিজস্ব সাইজে ফিট হয় */
              className="object-contain"
              onError={() => setImageFailed(true)}
            />
          </div>
        ) : (
          /* 🔧 লোগো ইমেজ না থাকলে টাইটেলের প্রথম ২ অক্ষর দেখাবে, যা টোকেন অনুযায়ী টেক্সট স্কেলিং করা */
          <span aria-hidden="true" className="tracking-wider text-muted-foreground text-sm font-bold uppercase select-none">
            {technology.logo?.trim() || technology.title.slice(0, 2).toUpperCase()}
          </span>
        )}
      </div>

      {/* 🔧 টাইটেল বক্স: টেক্সট ওভারফ্লো হ্যান্ডেল করার জন্য truncate এবং সেন্টারে লকড */}
      <div className="w-full">
        <h3 className="text-foreground/90 group-hover:text-primary truncate text-sm font-semibold tracking-tight transition-colors duration-300">
          {technology.title}
        </h3>
      </div>
    </div>
  );
}