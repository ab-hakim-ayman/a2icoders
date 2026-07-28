"use client";

import { useCurrentUser, useLogout } from "@/features/auth";
import type { SiteInfoRecord } from "@/features/site-info";
import { Link } from "@/shared/i18n";
import LanguageSwitcher from "@/shared/i18n/components/LanguageSwitcher";
import { ThemeToggle } from "@/shared/theme";
import { ArrowRight, LayoutGrid, LogOut, Menu, UserCog } from "lucide-react";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { useCallback, useEffect, useState, Suspense } from "react";
import { usePublicSiteInfo } from "@/features/site-info";

import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import I18n from "@/shared/components/I18n";
import { useLocale } from "next-intl";

const navigation = [
  { key: "home", label: "Home", href: "/" },
  { key: "about", label: "About Us", href: "/about" },
  { key: "services", label: "Services", href: "/services" },
  { key: "caseStudies", label: "Case Studies", href: "/case-studies" },
  { key: "technologies", label: "Technologies", href: "/technologies" },
  { key: "blogs", label: "Blogs", href: "/blogs" },
  { key: "careers", label: "Careers", href: "/careers" },
  { key: "contact", label: "Contact Us", href: "/contact" },
] as const;

function getInitials(name?: string | null, email?: string | null) {
  const source = (name || email || "A2I").trim();
  return source
    .split(/\s+/)
    .slice(0, 2)
    .map((item) => item[0]?.toUpperCase() ?? "")
    .join("");
}

function ProfileAvatar({
  src,
  name,
  email,
}: {
  src?: string | null;
  name?: string | null;
  email?: string | null;
}) {
  const initials = getInitials(name, email);
  return (
    <div className="border-border bg-muted/80 text-foreground relative flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-full border shadow-2xs select-none">
      {src ? (
        <Image
          src={src}
          alt={name || email || "Profile avatar"}
          fill
          sizes="36px"
          unoptimized
          className="object-cover"
        />
      ) : (
        <span className="text-muted-foreground text-xs font-bold tracking-tight">{initials}</span>
      )}
    </div>
  );
}

export type HeaderVariant = "classic" | "glassmorphic" | "brutalist" | "gradient-glow" | "minimal";

interface HeaderProps {
  siteInfo?: SiteInfoRecord | null;
  variant?: HeaderVariant;
}

export function Header({ siteInfo, variant = "classic" }: HeaderProps) {
  const pathname = usePathname();
  const router = useRouter();
  const locale = useLocale();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const { data: siteInfoResponse } = usePublicSiteInfo();
  const activeSiteInfo = siteInfo || siteInfoResponse?.data;

  const { data: userData, isLoading: authLoading } = useCurrentUser();
  const logout = useLogout();
  const currentUser = userData?.data?.user;
  const profileName = currentUser?.profile?.fullName || currentUser?.name || currentUser?.email;
  const profileAvatar = currentUser?.profile?.avatar || currentUser?.avatar;
  const profileLabel = currentUser?.profile?.designation || currentUser?.role || "Dashboard";
  const isAuthenticated = !!currentUser && !authLoading;
  const brandTitle = activeSiteInfo?.siteTitle || activeSiteInfo?.companyTitle || "A2ICoders";
  const brandKicker = activeSiteInfo?.businessType || "Software";
  const brandLogoAlt =
    activeSiteInfo?.companyTitle || activeSiteInfo?.siteTitle || brandTitle || "Logo";

  const isActiveLink = useCallback(
    (href: string) => {
      if (href === "/") return pathname === href;
      return pathname.startsWith(href);
    },
    [pathname]
  );

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 12);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleLogout = async () => {
    setIsMenuOpen(false);
    await logout.mutateAsync();
    router.push("/" + locale + "/login");
  };

  const profileActions = [
    { href: "/admin/profiles/me", icon: UserCog, label: "My Profile" },
    { href: "/admin", icon: LayoutGrid, label: "Dashboard" },
  ];

  const variantStyles = {
    classic: isScrolled
      ? "bg-background/95 border-b border-border shadow-xs backdrop-blur-md"
      : "bg-transparent border-transparent",
    // 🟢 টাইপো ফিক্স করা হলো (`/40` রিমুভড)
    glassmorphic: "bg-background/70 backdrop-blur-md border-b border-border shadow-xs",
    brutalist: "bg-card border-b-4 border-border-strong shadow-md",
    "gradient-glow":
      "bg-background/80 backdrop-blur-md border-b border-border after:absolute after:bottom-0 after:left-1/4 after:w-1/2 after:h-[1px] after:bg-gradient-to-r after:from-transparent after:via-primary/50 after:to-transparent",
    minimal: "bg-background border-b border-border",
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 w-full transition-all duration-300 ${variantStyles[variant]}`}
    >
      <nav className="container-custom mx-auto flex h-16 items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link href="/" className="group inline-flex min-w-0 shrink-0 items-center gap-2.5">
          <span
            className={`relative inline-flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden transition-all duration-300 ${variant === "brutalist"
                ? "text-foreground border-border-strong bg-warning rounded-none border-2 shadow-md"
                : "border-primary/20 bg-primary/10 text-primary rounded-lg border text-xs font-bold"
              }`}
          >
            {activeSiteInfo?.logo || activeSiteInfo?.darkLogo ? (
              <>
                {activeSiteInfo?.logo && (
                  <Image
                    src={activeSiteInfo.logo}
                    alt={brandLogoAlt}
                    fill
                    sizes="36px"
                    unoptimized
                    className="object-contain p-1 dark:hidden"
                  />
                )}
                {activeSiteInfo?.darkLogo && (
                  <Image
                    src={activeSiteInfo.darkLogo}
                    alt={brandLogoAlt}
                    fill
                    sizes="36px"
                    unoptimized
                    className="hidden object-contain p-1 dark:block"
                  />
                )}
              </>
            ) : (
              <I18n>A2I</I18n>
            )}
          </span>
          <span className="flex min-w-0 flex-col">
            <span
              className={`text-xs leading-none font-black tracking-[0.25em] uppercase ${variant === "brutalist" ? "text-foreground" : "text-primary"
                }`}
            >
              {brandKicker}
            </span>
            <span
              className={`mt-0.5 truncate text-sm leading-none font-bold tracking-tight transition-colors ${variant === "brutalist"
                  ? "text-foreground font-mono"
                  : "text-foreground group-hover:text-primary"
                }`}
            >
              {brandTitle}
            </span>
          </span>
        </Link>

        {/* Navigation Bar */}
        <div
          className={`hidden items-center gap-0.5 p-0.5 lg:flex xl:gap-1 ${variant === "brutalist"
              ? "bg-card shadow-brand border-border-strong rounded-none border-2"
              : "bg-muted/40 border-border rounded-full border"
            }`}
        >
          {navigation.map((item) => {
            const active = isActiveLink(item.href);
            return (
              <Link
                key={item.key}
                href={item.href}
                className={`px-4 py-2 text-xs font-bold whitespace-nowrap transition-all duration-200 ${active
                    ? variant === "brutalist"
                      ? "text-background rounded-none bg-foreground font-mono"
                      : "bg-background text-primary border-border rounded-full border shadow-2xs"
                    : variant === "brutalist"
                      ? "text-foreground hover:bg-muted font-mono"
                      : "text-foreground/85 hover:text-primary hover:bg-background/40 rounded-full"
                  }`}
              >
                <I18n>{item.label}</I18n>
              </Link>
            );
          })}
        </div>

        {/* Right Actions */}
        <div className="relative z-50 flex shrink-0 items-center gap-2">
          <div className="hidden md:block">
            <Suspense fallback={<div className="w-12 h-11 bg-card rounded-full border border-border animate-pulse" />}>
              <LanguageSwitcher />
            </Suspense>
          </div>

          <ThemeToggle />

          {isAuthenticated ? (
            <div className="hidden lg:block">
              <DropdownMenu>
                <DropdownMenuTrigger
                  render={
                    <button className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border-0 bg-transparent p-0 transition-opacity hover:opacity-90 focus:outline-hidden" />
                  }
                >
                  <ProfileAvatar
                    src={profileAvatar}
                    name={profileName}
                    email={currentUser?.email}
                  />
                </DropdownMenuTrigger>

                <DropdownMenuContent
                  align="end"
                  className="border-border bg-popover/95 z-50 w-64 rounded-lg border p-1.5 shadow-md backdrop-blur-md"
                >
                  <DropdownMenuGroup>
                    <DropdownMenuLabel className="p-2 font-normal">
                      <div className="bg-muted/40 border-border flex items-center gap-2.5 rounded-none sm:rounded-lg border p-2">
                        <ProfileAvatar
                          src={profileAvatar}
                          name={profileName}
                          email={currentUser?.email}
                        />
                        <div className="flex min-w-0 flex-col">
                          <span className="text-foreground truncate text-xs leading-tight font-bold">
                            {profileName}
                          </span>
                          <span className="text-primary mt-0.5 text-xs leading-none font-black tracking-wider uppercase">
                            {profileLabel}
                          </span>
                        </div>
                      </div>
                    </DropdownMenuLabel>

                    <DropdownMenuSeparator />

                    {profileActions.map((item) => {
                      const Icon = item.icon;
                      return (
                        <DropdownMenuItem
                          key={item.href}
                          render={
                            <Link
                              href={item.href}
                              className="text-foreground/90 flex w-full cursor-pointer items-center justify-between rounded-md px-3 py-2 text-xs font-semibold focus:outline-hidden"
                            />
                          }
                        >
                          <span className="inline-flex items-center gap-2">
                            <Icon className="text-muted-foreground h-4 w-4" />
                            <I18n>{item.label}</I18n>
                          </span>
                          <ArrowRight className="text-muted-foreground/60 h-3.5 w-3.5" />
                        </DropdownMenuItem>
                      );
                    })}

                    <DropdownMenuSeparator />

                    <DropdownMenuItem
                      onClick={handleLogout}
                      className="text-destructive hover:bg-destructive/10 focus:bg-destructive/10 focus:text-destructive flex cursor-pointer items-center justify-between rounded-md px-3 py-2 text-xs font-bold focus:outline-hidden"
                    >
                      <span className="inline-flex items-center gap-2">
                        <LogOut className="h-4 w-4" />
                        <I18n>Logout</I18n>
                      </span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </DropdownMenuItem>
                  </DropdownMenuGroup>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          ) : (
            <Link
              href="/login"
              className={buttonVariants({
                variant: "outline",
                className: `hidden h-8 cursor-pointer px-4 text-xs font-bold shadow-2xs lg:inline-flex ${variant === "brutalist"
                    ? "bg-card text-foreground hover:bg-muted border-border-strong rounded-none border-2 font-mono shadow-md"
                    : "border-border hover:bg-muted/80 rounded-full"
                  }`,
              })}
            >
              <I18n>Login</I18n>
            </Link>
          )}

          {/* Mobile Drawer */}
          <Sheet open={isMenuOpen} onOpenChange={setIsMenuOpen}>
            <SheetTrigger
              render={
                <button
                  className={`border-border hover:bg-muted/80 inline-flex h-11 w-11 cursor-pointer items-center justify-center border bg-transparent p-0 shadow-2xs outline-hidden lg:hidden ${variant === "brutalist"
                      ? "bg-card text-foreground border-border-strong rounded-none border-2 shadow-md"
                      : "rounded-full"
                    }`}
                />
              }
            >
              <Menu className="h-4 w-4" />
            </SheetTrigger>

            <SheetContent
              side="right"
              className="border-border bg-background z-max flex w-[min(22rem,calc(100vw-1rem))] flex-col gap-4 rounded-l-xl border-l p-4 shadow-xl"
            >
              <SheetTitle className="sr-only">
                <I18n>Mobile Device Navigation Drawer</I18n>
              </SheetTitle>

              <div className="border-border flex items-center justify-between border-b pb-3">
                <span className="text-muted-foreground text-xs font-black tracking-wider uppercase">
                  <I18n>Main Navigation</I18n>
                </span>
                <div className="md:hidden">
                  <Suspense fallback={<div className="w-12 h-11 bg-card rounded-full border border-border animate-pulse" />}>
                    <LanguageSwitcher />
                  </Suspense>
                </div>
              </div>

              <div className="flex-1 space-y-4 overflow-y-auto pr-0.5">
                {isAuthenticated ? (
                  <Card className="border-border bg-muted/20 overflow-hidden rounded-lg shadow-2xs">
                    <CardContent className="flex items-center gap-3 p-4">
                      <ProfileAvatar
                        src={profileAvatar}
                        name={profileName}
                        email={currentUser?.email}
                      />
                      <div className="flex min-w-0 flex-col">
                        <span className="text-foreground truncate text-xs font-bold">
                          {profileName}
                        </span>
                        <span className="text-primary mt-0.5 text-xs font-black tracking-wider uppercase">
                          {profileLabel}
                        </span>
                      </div>
                    </CardContent>
                  </Card>
                ) : (
                  <Card className="border-border bg-card rounded-lg shadow-2xs">
                    <CardContent className="space-y-1 p-4">
                      <h3 className="text-foreground pt-1 text-sm font-bold">
                        <I18n>Engineering peace of mind</I18n>
                      </h3>
                    </CardContent>
                  </Card>
                )}

                <div className="border-border bg-card grid gap-1 rounded-none sm:rounded-md border p-1.5 shadow-2xs">
                  {navigation.map((item) => {
                    const active = isActiveLink(item.href);
                    return (
                      <Link
                        key={item.key}
                        href={item.href}
                        onClick={() => setIsMenuOpen(false)}
                        className={`flex items-center justify-between rounded-md px-4 py-3 text-xs font-bold transition-all ${active
                            ? "bg-primary text-primary-foreground font-bold shadow-xs"
                            : "text-foreground/80 hover:bg-muted"
                          }`}
                      >
                        <I18n>{item.label}</I18n>
                        <ArrowRight className="h-3.5 w-3.5 opacity-60" />
                      </Link>
                    );
                  })}
                </div>

                {isAuthenticated ? (
                  <div className="border-border bg-card grid gap-1 rounded-none sm:rounded-md border p-1.5 shadow-2xs">
                    {profileActions.map((item) => {
                      const Icon = item.icon;
                      return (
                        <Link
                          key={item.href}
                          href={item.href}
                          onClick={() => setIsMenuOpen(false)}
                          className="text-foreground/80 hover:bg-muted flex items-center justify-between rounded-md px-3 py-3 text-xs font-semibold"
                        >
                          <span className="inline-flex items-center gap-2">
                            <Icon className="text-muted-foreground h-4 w-4" />
                            <I18n>{item.label}</I18n>
                          </span>
                          <ArrowRight className="h-3.5 w-3.5 opacity-60" />
                        </Link>
                      );
                    })}
                    <button
                      onClick={handleLogout}
                      className="text-destructive hover:bg-destructive/10 flex w-full cursor-pointer items-center justify-between rounded-md border-0 bg-transparent px-3 py-3 text-left text-xs font-bold"
                    >
                      <span className="inline-flex items-center gap-2">
                        <LogOut className="h-4 w-4" />
                        <I18n>Logout</I18n>
                      </span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                ) : (
                  <div className="grid gap-2 pt-2">
                    <Link
                      href="/contact"
                      onClick={() => setIsMenuOpen(false)}
                      className={buttonVariants({
                        className:
                          "inline-flex h-10 w-full cursor-pointer items-center justify-center rounded-lg text-xs font-bold tracking-wider uppercase",
                      })}
                    >
                      <I18n>Contact Us</I18n>
                      <ArrowRight className="ml-1.5 h-3.5 w-3.5" />
                    </Link>
                  </div>
                )}
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </nav>
    </header>
  );
}