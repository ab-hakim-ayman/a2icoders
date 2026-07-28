// 🟢 src/shared/components/ScrollToTop.tsx
"use client";

import { usePathname, useSearchParams } from "next/navigation";
import { useEffect } from "react";

export function ScrollToTop() {
    const pathname = usePathname();
    const searchParams = useSearchParams();

    useEffect(() => {
        // 🎯 ১. ব্রাউজারের ডিফল্ট স্ক্রল রিস্টোরেশন ডিজেবল করা
        if (typeof window !== "undefined" && "scrollRestoration" in window.history) {
            window.history.scrollRestoration = "manual";
        }

        // 🎯 ২. সব সম্ভাব্য স্ক্রলিং কন্টেইনারকে ফোর্সবিলি টপে (0px) পাঠিয়ে দেওয়া
        const forceScrollTop = () => {
            window.scrollTo({ top: 0, left: 0, behavior: "instant" });
            document.documentElement.scrollTop = 0;
            document.body.scrollTop = 0;

            // যদি কোনো কাস্টম overflowing কন্টেইনার থাকে
            const mainElement = document.querySelector("main");
            if (mainElement) {
                mainElement.scrollTop = 0;
            }
        };

        forceScrollTop();

        // DOM রেন্ডার হওয়ার সাথে সাথে ৩টি ফ্রেম পর আবার রি-চেক করা (Async Content Load ফিক্স)
        const timeoutId = setTimeout(forceScrollTop, 10);

        return () => clearTimeout(timeoutId);
    }, [pathname, searchParams]);

    return null;
}