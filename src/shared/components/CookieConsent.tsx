"use client";

import { useState, useEffect } from "react";
import Cookies from "js-cookie";
import { Cookie, ShieldCheck, Settings2, Check, X } from "lucide-react";
import { Link } from "@/shared/i18n";
import I18n from "@/shared/components/I18n";
import { cn } from "@/lib/utils";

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
            const timer = setTimeout(() => setShowBanner(true), 800);
            return () => clearTimeout(timer);
        } else {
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

        if (consentData.analytics) {
            // initializeAnalytics();
        }
    };

    if (!showBanner) return null;

    return (
        <div className="fixed bottom-4 right-4 left-4 md:left-auto md:right-6 md:bottom-6 z-50 max-w-md w-full animate-in fade-in slide-in-from-bottom-5 duration-300">
            <div className="bg-card/85 border border-border/80 shadow-2xl backdrop-blur-xl rounded-2xl p-5 md:p-6 space-y-4 text-foreground selection:bg-primary/20">

                {/* Header Bar */}
                <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5 text-primary">
                        <div className="bg-primary/10 border border-primary/20 p-2 rounded-xl">
                            <Cookie className="h-4 w-4" />
                        </div>
                        <h3 className="font-bold text-sm sm:text-base tracking-tight text-foreground">
                            <I18n>We Value Your Privacy</I18n>
                        </h3>
                    </div>
                    <button
                        type="button"
                        onClick={() => saveConsent("rejected")}
                        className="text-muted-foreground/70 hover:text-foreground p-1 rounded-lg transition-colors cursor-pointer hover:bg-muted/60"
                        aria-label="Close"
                    >
                        <X className="h-4 w-4" />
                    </button>
                </div>

                {/* Description Paragraph */}
                <p className="text-xs text-muted-foreground leading-relaxed font-normal">
                    <I18n>
                        We use essential cookies to keep our platform secure. With your consent, we also use optional cookies for performance analytics and customized experience.
                    </I18n>{" "}
                    <Link href="/privacy-policy" className="text-primary hover:underline font-semibold">
                        <I18n>Privacy Policy</I18n>
                    </Link>
                </p>

                {/* Custom Preferences Modal Accordion */}
                {showPreferences && (
                    <div className="border-t border-border/60 pt-3.5 space-y-2.5 animate-in fade-in duration-200">
                        {/* Essential */}
                        <div className="flex items-center justify-between text-xs bg-muted/30 p-2.5 rounded-xl border border-border/60">
                            <div className="space-y-0.5 min-w-0 pr-2">
                                <p className="font-bold text-foreground flex items-center gap-1.5 text-xs">
                                    <ShieldCheck className="h-3.5 w-3.5 text-emerald-500 shrink-0" />
                                    <I18n>Strictly Necessary</I18n>
                                </p>
                                <p className="text-[11px] text-muted-foreground truncate">
                                    <I18n>Required for security & core functions.</I18n>
                                </p>
                            </div>
                            <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground bg-muted/80 px-2 py-0.5 rounded-md border border-border/60 shrink-0">
                                <I18n>Always Active</I18n>
                            </span>
                        </div>

                        {/* Analytics Switch Toggle */}
                        <div className="flex items-center justify-between text-xs bg-card/60 p-2.5 rounded-xl border border-border/60">
                            <div className="space-y-0.5 min-w-0 pr-2">
                                <p className="font-bold text-foreground text-xs"><I18n>Analytics & Performance</I18n></p>
                                <p className="text-[11px] text-muted-foreground truncate"><I18n>Helps us measure site traffic & usage.</I18n></p>
                            </div>
                            <button
                                type="button"
                                role="switch"
                                aria-checked={analytics}
                                onClick={() => setAnalytics(!analytics)}
                                className={cn(
                                    "relative inline-flex h-5 w-9 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none",
                                    analytics ? "bg-primary" : "bg-muted"
                                )}
                            >
                                <span
                                    className={cn(
                                        "pointer-events-none inline-block h-4 w-4 transform rounded-full bg-background shadow-lg ring-0 transition duration-200 ease-in-out",
                                        analytics ? "translate-x-4" : "translate-x-0"
                                    )}
                                />
                            </button>
                        </div>

                        {/* Marketing Switch Toggle */}
                        <div className="flex items-center justify-between text-xs bg-card/60 p-2.5 rounded-xl border border-border/60">
                            <div className="space-y-0.5 min-w-0 pr-2">
                                <p className="font-bold text-foreground text-xs"><I18n>Marketing & Preferences</I18n></p>
                                <p className="text-[11px] text-muted-foreground truncate"><I18n>Customizes recommendations & ads.</I18n></p>
                            </div>
                            <button
                                type="button"
                                role="switch"
                                aria-checked={marketing}
                                onClick={() => setMarketing(!marketing)}
                                className={cn(
                                    "relative inline-flex h-5 w-9 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none",
                                    marketing ? "bg-primary" : "bg-muted"
                                )}
                            >
                                <span
                                    className={cn(
                                        "pointer-events-none inline-block h-4 w-4 transform rounded-full bg-background shadow-lg ring-0 transition duration-200 ease-in-out",
                                        marketing ? "translate-x-4" : "translate-x-0"
                                    )}
                                />
                            </button>
                        </div>
                    </div>
                )}

                {/* Action Buttons Toolbar */}
                <div className="flex flex-col sm:flex-row items-center gap-2 pt-1">
                    {!showPreferences ? (
                        <>
                            <button
                                type="button"
                                onClick={() => saveConsent("all")}
                                className="w-full sm:flex-1 bg-primary text-primary-foreground hover:bg-primary/90 font-bold text-xs tracking-wide py-2.5 px-4 rounded-xl shadow-2xs transition-all cursor-pointer"
                            >
                                <I18n>Accept All</I18n>
                            </button>
                            <button
                                type="button"
                                onClick={() => saveConsent("rejected")}
                                className="w-full sm:flex-1 bg-muted/50 hover:bg-muted/80 border border-border/80 text-foreground font-semibold text-xs tracking-wide py-2.5 px-4 rounded-xl transition-all cursor-pointer"
                            >
                                <I18n>Reject Optional</I18n>
                            </button>
                            <button
                                type="button"
                                onClick={() => setShowPreferences(true)}
                                className="p-2.5 text-muted-foreground hover:text-foreground transition-colors rounded-xl border border-border/80 hover:border-primary/40 shrink-0 cursor-pointer bg-card/40"
                                title="Customize Preferences"
                            >
                                <Settings2 className="h-4 w-4" />
                            </button>
                        </>
                    ) : (
                        <button
                            type="button"
                            onClick={() => saveConsent("custom", analytics, marketing)}
                            className="w-full bg-primary text-primary-foreground hover:bg-primary/90 font-bold text-xs tracking-wide py-2.5 px-4 rounded-xl shadow-2xs transition-all flex items-center justify-center gap-2 cursor-pointer"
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