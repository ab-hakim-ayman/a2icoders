// 🟢 app/[locale]/(public)/layout.tsx

"use client";

import { usePathname } from "next/navigation";
import { Header } from "@/shared/components/Header";
import { Footer } from "@/shared/components/Footer";
import { ScrollToTop } from "@/shared/components/ScrollToTop";

export default function PublicLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    /* 🎯 key={pathname} দিলে Next.js প্রতিটি রাউটকে সম্পূর্ণ নতুনভাবে মাউন্ট করবে */
    <div key={pathname} className="bg-background text-foreground relative flex min-h-screen flex-col">
      {/* 🎯 স্ক্রল রিসেট ক্লায়েন্ট কম্পোনেন্ট */}
      <ScrollToTop />

      <Header variant="glassmorphic" />

      <main className="w-full flex-1 pt-16">
        {children}
      </main>

      <Footer variant="glassmorphic" />
    </div>
  );
}