"use client";

import Image from "next/image";
import { Link } from "@/shared/i18n";
import { FaLinkedin, FaGithub } from "react-icons/fa";
import { MapPin, Globe, Cookie } from "lucide-react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

import type { SiteInfoRecord } from "@/features/site-info";
import { usePublicSiteInfo } from "@/features/site-info";
import { Button } from "@/components/ui/button";
import I18n from "@/shared/components/I18n";

const footerVariants = cva(
  "relative w-full overflow-hidden transition-all duration-300 text-foreground",
  {
    variants: {
      variant: {
        classic: "bg-background border-t border-border",
        glassmorphic: "bg-background/40 backdrop-blur-md border-t border-border",
        brutalist: "bg-card border-t-4 border-border-strong shadow-md font-mono",
        "gradient-glow": "bg-background border-t border-border shadow-brand",
        minimal: "bg-background border-t border-border py-6",
      },
    },
    defaultVariants: {
      variant: "classic",
    },
  }
);

const logoVariants = cva(
  "relative flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden transition-all",
  {
    variants: {
      variant: {
        classic: "border-primary/20 bg-primary/10 text-primary rounded-xl border",
        glassmorphic: "border-primary/20 bg-primary/10 text-primary rounded-xl border",
        brutalist: "border-border-strong bg-warning rounded-none border-2 shadow-md text-foreground",
        "gradient-glow": "border-primary/20 bg-primary/10 text-primary rounded-xl border",
        minimal: "border-primary/20 bg-primary/10 text-primary rounded-xl border",
      },
    },
    defaultVariants: {
      variant: "classic",
    },
  }
);

const kickerVariants = cva("text-xs leading-none font-black tracking-[0.25em] uppercase", {
  variants: {
    variant: {
      classic: "text-primary",
      glassmorphic: "text-primary",
      brutalist: "text-foreground",
      "gradient-glow": "text-primary",
      minimal: "text-primary",
    },
  },
  defaultVariants: {
    variant: "classic",
  },
});

const textVariants = cva("text-xs leading-relaxed sm:text-sm text-foreground/90", {
  variants: {
    variant: {
      classic: "",
      glassmorphic: "text-foreground/85",
      brutalist: "text-foreground font-mono",
      "gradient-glow": "",
      minimal: "",
    },
  },
  defaultVariants: {
    variant: "classic",
  },
});

const linkVariants = cva(
  "text-xs font-semibold transition-colors sm:text-sm text-foreground/90 hover:text-primary",
  {
    variants: {
      variant: {
        classic: "",
        glassmorphic: "hover:text-primary",
        brutalist: "text-foreground font-mono hover:underline",
        "gradient-glow": "hover:text-primary",
        minimal: "hover:text-primary",
      },
    },
    defaultVariants: {
      variant: "classic",
    },
  }
);

const socialVariants = cva(
  "border-border text-foreground/80 hover:text-primary h-9 w-9 cursor-pointer rounded-full p-0 shadow-2xs transition-all duration-200 hover:bg-primary/10 hover:border-primary/30",
  {
    variants: {
      variant: {
        classic: "",
        glassmorphic: "",
        brutalist: "border-border-strong bg-info hover:bg-info/80 rounded-none border-2 text-foreground shadow-md hover:text-foreground",
        "gradient-glow": "",
        minimal: "",
      },
    },
    defaultVariants: {
      variant: "classic",
    },
  }
);

type FooterLink =
  | { name: string; label: string; href: string; external?: false }
  | { name: string; label: string; href: string; external: true };

const footerGroups: Array<{ title: string; links: FooterLink[] }> = [
  {
    title: "Company",
    links: [
      { name: "about", label: "About Us", href: "/about" },
      { name: "teams", label: "Our Teams", href: "/teams" },
      { name: "teamMembers", label: "Team Members", href: "/team-members" },
      { name: "careers", label: "Careers", href: "/careers" },
      { name: "contact", label: "Contact Us", href: "/contact" },
    ],
  },
  {
    title: "Services",
    links: [
      { name: "services", label: "Services", href: "/services" },
      { name: "specializations", label: "Specializations", href: "/specializations" },
      { name: "caseStudies", label: "Case Studies", href: "/case-studies" },
      { name: "technologies", label: "Technologies", href: "/technologies" },
    ],
  },
  {
    title: "Resources",
    links: [
      { name: "blog", label: "Blog", href: "/blogs" },
      { name: "events", label: "Events", href: "/events" },
      { name: "galleries", label: "Galleries", href: "/galleries" },
      { name: "skills", label: "Skills", href: "/skills" },
      { name: "faqs", label: "FAQs", href: "/faqs" },
    ],
  },
  {
    title: "Connect",
    links: [
      { name: "clients", label: "Our Clients", href: "/clients" },
      { name: "partners", label: "Partners", href: "/partners" },
      { name: "testimonials", label: "Testimonials", href: "/testimonials" },
      { name: "projects", label: "Projects", href: "/projects" },
      { name: "quotes", label: "Quotes", href: "/quotes" },
    ],
  },
];

const socialIconMap = {
  linkedin: FaLinkedin,
  github: FaGithub,
} as const;

function isExternalLink(link: FooterLink): link is FooterLink & { external: true } {
  return link.external === true;
}

function isAbsoluteUrl(value: string | undefined | null) {
  if (!value) return false;
  return /^https?:\/\//i.test(value);
}

export interface FooterProps extends VariantProps<typeof footerVariants> {
  siteInfo?: SiteInfoRecord | null;
}

export function Footer({ siteInfo, variant = "classic" }: FooterProps) {
  const { data: siteInfoResponse } = usePublicSiteInfo();
  const activeSiteInfo = siteInfo || siteInfoResponse?.data;

  const brandTitle = activeSiteInfo?.siteTitle || activeSiteInfo?.companyTitle;
  const brandKicker = activeSiteInfo?.businessType;
  const footerDescription = activeSiteInfo?.shortDesc || activeSiteInfo?.tagline;
  const footerCopyright = activeSiteInfo?.copyrightText;
  const footerPrivacyUrl = activeSiteInfo?.privacyPolicyUrl;
  const footerTermsUrl = activeSiteInfo?.termsUrl;

  const contactCards = [
    activeSiteInfo?.address
      ? { key: "address", value: activeSiteInfo.address, icon: MapPin }
      : null,
  ].filter(Boolean) as Array<{ key: string; value: string; icon: any }>;

  const socialLinks = [
    ["linkedin", activeSiteInfo?.linkedin],
    ["github", activeSiteInfo?.github],
  ]
    .filter(([, href]) => Boolean(href))
    .map(([name, href]) => ({ name: String(name), href: href as string }));

  const isMinimal = variant === "minimal";

  // 🟢 Cookie Banner ট্রিগার ফাংশন
  const handleOpenCookieConsent = () => {
    window.dispatchEvent(new Event("open-cookie-settings"));
  };

  return (
    <footer className={cn(footerVariants({ variant }))}>
      <div className="container-custom mx-auto w-full px-4 sm:px-6 py-12 md:py-16 xl:py-20 3xl:py-24 5xl:py-28">
        {!isMinimal && (
          <div className="border-border grid grid-cols-1 gap-12 lg:grid-cols-[1fr_2fr] border-b pb-12 w-full max-w-none">

            {/* BRAND SYNOPSIS PANEL */}
            <div className="flex flex-col items-start space-y-5 max-w-sm">
              <Link href="/" className="group inline-flex items-center gap-2.5">
                <span className={cn(logoVariants({ variant }))}>
                  {activeSiteInfo?.logo || activeSiteInfo?.darkLogo ? (
                    <Image
                      src={activeSiteInfo?.logo || activeSiteInfo?.darkLogo || ""}
                      alt={brandTitle || "Logo"}
                      fill
                      sizes="36px"
                      unoptimized
                      className="object-contain p-1.5"
                    />
                  ) : (
                    <span className="text-xs font-black">
                      <I18n>A2ICoders</I18n>
                    </span>
                  )}
                </span>
                <div className="flex min-w-0 flex-col">
                  <span className={cn(kickerVariants({ variant }))}>{brandKicker}</span>
                  <span className="group-hover:text-primary text-foreground mt-0.5 truncate text-sm leading-none font-bold tracking-tight transition-colors">
                    {brandTitle}
                  </span>
                </div>
              </Link>

              <p className={cn(textVariants({ variant }), "text-muted-foreground")}>{footerDescription}</p>

              {contactCards.length > 0 && (
                <div className="space-y-2 pt-1">
                  {contactCards.map((item) => {
                    const Icon = item.icon;
                    return (
                      <div
                        key={item.key}
                        className={cn(textVariants({ variant }), "flex items-start gap-2")}
                      >
                        <Icon className="text-primary mt-0.5 h-4 w-4 shrink-0" />
                        <span className="leading-tight">{item.value}</span>
                      </div>
                    );
                  })}
                </div>
              )}

              {socialLinks.length > 0 && (
                <div className="flex flex-wrap gap-2 pt-1">
                  {socialLinks.map((link) => {
                    const Icon = socialIconMap[link.name as keyof typeof socialIconMap] ?? Globe;
                    return (
                      <Button
                        key={link.name}
                        variant={variant === "brutalist" ? "default" : "outline"}
                        onClick={() => window.open(link.href, "_blank", "noopener,noreferrer")}
                        className={cn(socialVariants({ variant }))}
                      >
                        <Icon className="h-4 w-4" />
                      </Button>
                    );
                  })}
                </div>
              )}
            </div>

            {/* LINK NAVIGATION GRID */}
            <div className="grid grid-cols-2 gap-8 sm:grid-cols-4 w-full">
              {footerGroups.map((group) => (
                <div key={group.title} className="space-y-4">
                  <h3 className="text-foreground text-xs font-black tracking-[0.22em] uppercase select-none">
                    <I18n>{group.title}</I18n>
                  </h3>
                  <ul className="space-y-2.5">
                    {group.links.map((link) => (
                      <li key={link.name}>
                        {isExternalLink(link) ? (
                          <a
                            href={link.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={cn(linkVariants({ variant }))}
                          >
                            <I18n>{link.label}</I18n>
                          </a>
                        ) : (
                          <Link href={link.href} className={cn(linkVariants({ variant }))}>
                            <I18n>{link.label}</I18n>
                          </Link>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

          </div>
        )}

        {/* BOTTOM LEGAL & COOKIE SECTION */}
        <div
          className={cn(
            "text-foreground/80 flex flex-col items-center justify-between gap-4 text-xs sm:flex-row sm:text-sm w-full",
            isMinimal ? "pt-0" : "mt-8"
          )}
        >
          <p className="text-center font-medium sm:text-left">{footerCopyright}</p>
          <div className="flex flex-wrap items-center justify-center gap-6 font-semibold">
            {footerPrivacyUrl &&
              (isAbsoluteUrl(footerPrivacyUrl) ? (
                <a
                  href={footerPrivacyUrl}
                  target="_blank"
                  rel="noreferrer"
                  className={cn(linkVariants({ variant }))}
                >
                  <I18n>Privacy Policy</I18n>
                </a>
              ) : (
                <Link href={footerPrivacyUrl} className={cn(linkVariants({ variant }))}>
                  <I18n>Privacy Policy</I18n>
                </Link>
              ))}
            {footerTermsUrl &&
              (isAbsoluteUrl(footerTermsUrl) ? (
                <a
                  href={footerTermsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className={cn(linkVariants({ variant }))}
                >
                  <I18n>Terms of Service</I18n>
                </a>
              ) : (
                <Link href={footerTermsUrl} className={cn(linkVariants({ variant }))}>
                  <I18n>Terms of Service</I18n>
                </Link>
              ))}

            {/* 🟢 COOKIE CONSENT SETTINGS BUTTON */}
            <button
              type="button"
              onClick={handleOpenCookieConsent}
              className={cn(
                linkVariants({ variant }),
                "inline-flex items-center gap-1.5 cursor-pointer bg-transparent border-0 p-0"
              )}
            >
              <Cookie className="h-3.5 w-3.5 text-primary" />
              <I18n>Cookie Settings</I18n>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}