"use client";

import { useState, useEffect } from "react";
import Cookies from "js-cookie";
import { Cookie, ShieldCheck, Settings2, Check, X } from "lucide-react";
import { Link } from "@/shared/i18n";
import I18n from "@/shared/components/I18n";

const COOKIE_CONSENT_KEY = "cookie_consent_choice";

export function CookieConsent() {
    const [showBanner, setShowBanner] = useState(false);
    const [showPreferences, setShowPreferences] = useState(false);

    // Preference Toggles
    const [analytics, setAnalytics] = useState(true);
    const [marketing, setMarketing] = useState(false);

    useEffect(() => {
        // ১. চেক করি ইউজার আগে কোনো ডিসিশন নিয়েছে কি না
        const consent = Cookies.get(COOKIE_CONSENT_KEY);
        if (!consent) {
            // কিছুটা ডিলে দিয়ে ব্যানার দেখাবো যেন UX স্মুথ মনে হয়
            const timer = setTimeout(() => setShowBanner(true), 1000);
            return () => clearTimeout(timer);
        } else {
            // যদি আগে ডিসিশন নেওয়া থাকে, স্টেট আপডেট করে রাখা
            try {
                const parsed = JSON.parse(consent);
                setAnalytics(parsed.analytics ?? true);
                setMarketing(parsed.marketing ?? false);
            } catch {
                // Fallback for invalid JSON
            }
        }

        // 🟢 ২. কাস্টম ইভেন্ট লিসেনার (ফুটারের Cookie Settings বাটনে ক্লিক করলে রিওপেন করার জন্য)
        const handleReopen = () => {
            setShowPreferences(true);
            setShowBanner(true);
        };

        window.addEventListener("open-cookie-settings", handleReopen);
        return () => window.removeEventListener("open-cookie-settings", handleReopen);
    }, []);

    const saveConsent = (
        choice: "all" | "rejected" | "custom",
        analyticsState = false,
        marketingState = false
    ) => {
        const consentData = {
            choice,
            essential: true,
            analytics: choice === "all" ? true : choice === "rejected" ? false : analyticsState,
            marketing: choice === "all" ? true : choice === "rejected" ? false : marketingState,
            timestamp: new Date().toISOString(),
        };

        // ১ বছরের জন্য কাস্টম কনসেন্ট সেভ রাখা
        Cookies.set(COOKIE_CONSENT_KEY, JSON.stringify(consentData), {
            expires: 365,
            path: "/",
            sameSite: "lax",
            secure: process.env.NODE_ENV === "production",
        });

        setShowBanner(false);
        setShowPreferences(false);

        // 🎯 এখানে আপনি Google Analytics বা থার্ড-পার্টি ট্রিগার অন/অফ করতে পারেন
        if (consentData.analytics) {
            // initializeAnalytics();
        }
    };

    if (!showBanner) return null;

    return (
        <div className="fixed bottom-4 right-4 left-4 md:left-auto md:right-6 md:bottom-6 z-50 max-w-lg w-full animate-in fade-in slide-in-from-bottom-5 duration-500">
            <div className="bg-card/95 border border-border shadow-2xl backdrop-blur-xl rounded-2xl p-6 md:p-6 space-y-4 text-foreground selection:bg-primary/20">

                {/* Header */}
                <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3 text-primary">
                        <div className="bg-primary/10 p-2 rounded-xl">
                            <Cookie className="h-5 w-5" />
                        </div>
                        <h3 className="font-bold text-base sm:text-lg tracking-tight">
                            <I18n>We Value Your Privacy</I18n>
                        </h3>
                    </div>
                    <button
                        onClick={() => saveConsent("rejected")}
                        className="text-muted-foreground hover:text-foreground p-1 rounded-lg transition-colors cursor-pointer"
                        aria-label="Close"
                    >
                        <X className="h-4 w-4" />
                    </button>
                </div>

                {/* Description */}
                <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed font-medium">
                    <I18n>
                        We use essential cookies to keep our platform secure and running smoothly. With your consent, we also use optional cookies for performance analytics and customized experience.
                    </I18n>{" "}
                    <Link href="/privacy-policy" className="text-primary hover:underline font-bold">
                        <I18n>Privacy Policy</I18n>
                    </Link>
                </p>

                {/* Custom Preferences Modal/Accordion View */}
                {showPreferences && (
                    <div className="border-t border-border pt-4 space-y-3 animate-in fade-in duration-300">
                        {/* Essential */}
                        <div className="flex items-center justify-between text-xs bg-muted/40 p-3 rounded-lg border border-border">
                            <div className="space-y-0.5">
                                <p className="font-bold text-foreground flex items-center gap-2">
                                    <ShieldCheck className="h-3.5 w-3.5 text-emerald-500" />
                                    <I18n>Strictly Necessary</I18n>
                                </p>
                                <p className="text-xs text-muted-foreground"><I18n>Required for authentication & security.</I18n></p>
                            </div>
                            <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground bg-muted px-2 py-1 rounded">
                                <I18n>Always Active</I18n>
                            </span>
                        </div>

                        {/* Analytics */}
                        <div className="flex items-center justify-between text-xs bg-card p-3 rounded-lg border border-border">
                            <div className="space-y-0.5">
                                <p className="font-bold text-foreground"><I18n>Analytics & Performance</I18n></p>
                                <p className="text-xs text-muted-foreground"><I18n>Helps us measure & improve performance.</I18n></p>
                            </div>
                            <input
                                type="checkbox"
                                checked={analytics}
                                onChange={(e) => setAnalytics(e.target.checked)}
                                className="h-4 w-4 rounded accent-primary cursor-pointer"
                            />
                        </div>

                        {/* Marketing */}
                        <div className="flex items-center justify-between text-xs bg-card p-3 rounded-lg border border-border">
                            <div className="space-y-0.5">
                                <p className="font-bold text-foreground"><I18n>Marketing & Preferences</I18n></p>
                                <p className="text-xs text-muted-foreground"><I18n>Customizes recommendations & ads.</I18n></p>
                            </div>
                            <input
                                type="checkbox"
                                checked={marketing}
                                onChange={(e) => setMarketing(e.target.checked)}
                                className="h-4 w-4 rounded accent-primary cursor-pointer"
                            />
                        </div>
                    </div>
                )}

                {/* Action Buttons */}
                <div className="flex flex-col sm:flex-row items-center gap-2 pt-2">
                    {!showPreferences ? (
                        <>
                            <button
                                onClick={() => saveConsent("all")}
                                className="w-full sm:flex-1 bg-primary text-primary-foreground hover:bg-primary/90 font-bold text-xs uppercase tracking-wider py-3 px-4 rounded-xl shadow-xs transition-all hover:-translate-y-0.5 cursor-pointer"
                            >
                                <I18n>Accept All</I18n>
                            </button>
                            <button
                                onClick={() => saveConsent("rejected")}
                                className="w-full sm:flex-1 bg-surface-elevated hover:bg-card border border-border text-foreground font-bold text-xs uppercase tracking-wider py-3 px-4 rounded-xl transition-all cursor-pointer"
                            >
                                <I18n>Reject Optional</I18n>
                            </button>
                            <button
                                onClick={() => setShowPreferences(true)}
                                className="p-3 text-muted-foreground hover:text-primary transition-colors rounded-xl border border-border hover:border-primary/40 shrink-0 cursor-pointer"
                                title="Customize Preferences"
                            >
                                <Settings2 className="h-4 w-4" />
                            </button>
                        </>
                    ) : (
                        <button
                            onClick={() => saveConsent("custom", analytics, marketing)}
                            className="w-full bg-primary text-primary-foreground hover:bg-primary/90 font-bold text-xs uppercase tracking-wider py-3 px-4 rounded-xl shadow-xs transition-all flex items-center justify-center gap-2 cursor-pointer"
                        >
                            <Check className="h-4 w-4" />
                            <I18n>Save Preferences</I18n>
                        </button>
                    )}
                </div>

            </div>
        </div>
    );
}