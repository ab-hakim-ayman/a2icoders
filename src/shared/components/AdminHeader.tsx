"use client";

import * as React from "react";
import { useSidebar } from "@/components/ui/sidebar";
import { Globe, UserCheck, LogOut, ExternalLink, PanelLeftClose, PanelLeftOpen } from "lucide-react";
import I18n from "@/shared/components/I18n";
import { ThemeToggle } from "@/shared/theme";
import LanguageSwitcher from "@/shared/i18n/components/LanguageSwitcher";
import { useCurrentUser, useLogout } from "@/features/auth";
import { useLocale } from "next-intl";
import { useRouter, usePathname } from "next/navigation";
import { Link } from "@/shared/i18n";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

function getInitials(name?: string | null, email?: string | null) {
    const source = (name || email || "A2I").trim();
    return source
        .split(/\s+/)
        .slice(0, 2)
        .map((item) => item[0]?.toUpperCase() ?? "")
        .join("");
}

export function AdminHeader() {
    const { open, toggleSidebar } = useSidebar();
    const router = useRouter();
    const pathname = usePathname();
    const locale = useLocale();
    const logout = useLogout();
    const { data: userData } = useCurrentUser();

    const [isProfileOpen, setIsProfileOpen] = React.useState(false);
    const dropdownRef = React.useRef<HTMLDivElement>(null);

    const currentUser = userData?.data?.user;
    const profileName = currentUser?.profile?.fullName || currentUser?.name || currentUser?.email;
    const profileAvatar = currentUser?.profile?.avatar || currentUser?.avatar;
    const profileLabel = currentUser?.profile?.designation || currentUser?.role || "Admin";
    const initials = getInitials(profileName, currentUser?.email);

    // Outside click to close profile menu
    React.useEffect(() => {
        function handleClickOutside(event: MouseEvent) {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
                setIsProfileOpen(false);
            }
        }
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    const handleLogout = async () => {
        await logout.mutateAsync();
        router.push(`/${locale}/login`);
    };

    const isMyProfileActive = pathname?.includes("/admin/profiles/me");

    return (
        <header className="border-border bg-card/40 z-20 flex h-14 shrink-0 items-center justify-between border-b px-4 backdrop-blur-md md:px-6">
            {/* Left: Sidebar Trigger & Workspace Label */}
            <div className="flex items-center gap-3">
                {/* 🎯 Custom Sidebar Trigger with Dynamic Icon */}
                <Button
                    variant="ghost"
                    size="icon"
                    onClick={toggleSidebar}
                    className="border-border hover:bg-muted/80 text-foreground/80 hover:text-foreground h-8 w-8 cursor-pointer rounded-md border shadow-2xs transition-colors"
                >
                    {open ? (
                        <PanelLeftClose className="h-4 w-4" />
                    ) : (
                        <PanelLeftOpen className="h-4 w-4" />
                    )}
                    <span className="sr-only">Toggle Sidebar</span>
                </Button>
            </div>

            {/* Right Actions: Go to Site, Language, Theme & Profile Dropdown */}
            <div className="flex items-center gap-3">
                {/* 🎯 Go to Site Button */}
                <Link
                    href="/"
                    target="_blank"
                    className="border-border text-muted-foreground hover:bg-muted hover:text-foreground inline-flex h-8 items-center gap-1.5 rounded-md border px-3 text-xs font-semibold transition-all shadow-2xs"
                >
                    <Globe className="h-3.5 w-3.5 text-primary" />
                    <span className="hidden sm:inline"><I18n>Go to site</I18n></span>
                    <ExternalLink className="h-3 w-3 opacity-60" />
                </Link>

                <div className="bg-border/50 h-4 w-[1px]" />

                {/* Language Switcher & Theme Toggle */}
                <div className="flex items-center gap-1">
                    <React.Suspense fallback={<div className="w-12 h-11 bg-card rounded-full border border-border animate-pulse" />}>
                        <LanguageSwitcher side="bottom" />
                    </React.Suspense>
                    <ThemeToggle />
                </div>

                <div className="bg-border/50 h-4 w-[1px]" />

                {/* 🎯 Profile Avatar Dropdown */}
                <div className="relative" ref={dropdownRef}>
                    <button
                        type="button"
                        onClick={() => setIsProfileOpen((prev) => !prev)}
                        className="focus:outline-none flex items-center gap-2 cursor-pointer group"
                    >
                        <div className="border-border bg-muted relative flex h-8 w-8 shrink-0 items-center justify-center overflow-hidden rounded-full border text-xs font-bold transition-transform group-hover:scale-105">
                            {profileAvatar ? (
                                <Image
                                    src={profileAvatar}
                                    alt={profileName || "Avatar"}
                                    fill
                                    sizes="32px"
                                    unoptimized
                                    className="object-cover"
                                />
                            ) : (
                                <span className="text-muted-foreground">{initials}</span>
                            )}
                        </div>
                    </button>

                    {/* Profile Dropdown Menu */}
                    {isProfileOpen && (
                        <div className="border-border bg-card shadow-xl animate-in fade-in-50 slide-in-from-top-2 absolute right-0 mt-2 w-56 rounded-xl border p-2 backdrop-blur-md z-50">
                            <div className="px-3 py-2 border-b border-border mb-1">
                                <p className="text-foreground truncate text-xs font-bold">{profileName}</p>
                                <p className="text-primary mt-0.5 text-xs font-black tracking-wider uppercase truncate">
                                    {profileLabel}
                                </p>
                            </div>

                            <Link
                                href="/admin/profiles/me"
                                onClick={() => setIsProfileOpen(false)}
                                className={cn(
                                    "group flex h-9 w-full items-center gap-2.5 rounded-md px-3 text-xs font-semibold transition-all cursor-pointer",
                                    isMyProfileActive
                                        ? "bg-primary/15 text-primary font-bold"
                                        : "text-muted-foreground hover:bg-muted hover:text-foreground"
                                )}
                            >
                                <UserCheck className={cn("h-4 w-4 shrink-0", isMyProfileActive ? "text-primary" : "text-muted-foreground")} />
                                <span><I18n>My Profile</I18n></span>
                            </Link>

                            <button
                                type="button"
                                onClick={handleLogout}
                                className="group flex h-9 w-full items-center gap-2.5 rounded-md px-3 text-xs font-bold text-destructive hover:bg-destructive/10 transition-all cursor-pointer mt-1"
                            >
                                <LogOut className="h-4 w-4 shrink-0 text-destructive/80 group-hover:text-destructive" />
                                <span><I18n>Logout</I18n></span>
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </header>
    );
}