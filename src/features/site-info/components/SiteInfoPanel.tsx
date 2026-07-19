"use client";
import Image from "next/image";
import { Building2, Clock3, Globe2, Mail, MapPin, Phone } from "lucide-react";
import I18n from "@/shared/components/I18n";
import { usePublicSiteInfo } from "../hooks/useSiteInfo";

const socialEntries = [
  ["linkedin", "LinkedIn"],
  ["github", "GitHub"],
  ["youtube", "YouTube"],
  ["behance", "Behance"],
] as const;
export function SiteInfoPanel() {
  const { data, isLoading, error } = usePublicSiteInfo();
  if (isLoading)
    return (
      <div className="container-custom py-12">
        <div className="border-border bg-muted h-80 animate-pulse rounded-none sm:rounded-xl border shadow-md" />
      </div>
    );
  if (error || !data?.data) return null;
  const siteInfo = data.data;
  const socials = socialEntries.filter(([key]) => Boolean(siteInfo[key]));
  return (
    <section className="container-custom py-16 3xl:py-24 3xl:py-32 5xl:py-40 5xl:py-32 sm:py-20 3xl:py-28 5xl:py-36">
      {" "}
      <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr] 3xl:grid-cols-5 5xl:grid-cols-8">
        {" "}
        <div className="border-border bg-muted overflow-hidden rounded-none sm:rounded-xl border p-8 shadow-md sm:p-10">
          {" "}
          <div className="flex flex-wrap items-center gap-4">
            {" "}
            {siteInfo.logo ? (
              <div className="relative h-14 w-14">
                {" "}
                <Image
                  src={siteInfo.logo}
                  alt={siteInfo.siteTitle}
                  fill
                  sizes="56px"
                  unoptimized
                  className="object-contain p-2"
                />{" "}
              </div>
            ) : (
              <div className="text-foreground inline-flex h-14 w-14 items-center justify-center">
                {" "}
                <Building2 className="h-6 w-6" />{" "}
              </div>
            )}{" "}
            <div>
              {" "}
              <p className="text-primary text-xs font-semibold tracking-[0.18em] uppercase">
                <I18n>Site Profile</I18n>
              </p>{" "}
              <h1 className="text-foreground mt-2 text-3xl font-semibold tracking-tighter sm:text-4xl">
                {siteInfo.companyTitle}
              </h1>{" "}
            </div>{" "}
          </div>{" "}
          <div className="mt-8 space-y-5">
            {" "}
            <p className="text-foreground text-lg font-medium">{siteInfo.siteTitle}</p>{" "}
            {siteInfo.tagline ? (
              <p className="text-foreground text-2xl font-semibold tracking-tighter">
                {siteInfo.tagline}
              </p>
            ) : null}{" "}
            {siteInfo.shortDesc ? (
              <p className="text-foreground text-sm leading-7">{siteInfo.shortDesc}</p>
            ) : null}{" "}
            {siteInfo.seoTitle || siteInfo.seoDescription ? (
              <div className="border-border-variant bg-muted-variant/50 rounded-none sm:rounded-xl border p-5 shadow-sm">
                {" "}
                <h2 className="text-muted-foreground text-sm font-semibold tracking-[0.18em] uppercase">
                  <I18n>SEO Summary</I18n>
                </h2>{" "}
                {siteInfo.seoTitle ? (
                  <p className="text-foreground mt-3 text-lg font-semibold">{siteInfo.seoTitle}</p>
                ) : null}{" "}
                {siteInfo.seoDescription ? (
                  <p className="text-foreground mt-2 text-sm leading-7">
                    {siteInfo.seoDescription}
                  </p>
                ) : null}{" "}
                {siteInfo.seoKeywords.length > 0 ? (
                  <div className="mt-4 flex flex-wrap gap-2">
                    {siteInfo.seoKeywords.map((keyword) => (
                      <span
                        key={keyword}
                        className="bg-muted-variant/50 text-foreground inline-flex items-center rounded-full px-3 py-1 text-xs font-medium"
                      >
                        {keyword}
                      </span>
                    ))}
                  </div>
                ) : null}{" "}
              </div>
            ) : null}{" "}
          </div>{" "}
        </div>{" "}
        <div className="space-y-5">
          {" "}
          {siteInfo.ogImage ? (
            <div className="border-border bg-card ui-card-hover overflow-hidden rounded-none sm:rounded-lg border shadow-sm">
              {" "}
              <div className="relative aspect-4/3 w-full">
                {" "}
                <Image
                  src={siteInfo.ogImage}
                  alt={siteInfo.companyTitle}
                  fill
                  sizes="(min-width: 1024px) 32vw, 100vw"
                  unoptimized
                  className="object-cover"
                />{" "}
              </div>{" "}
            </div>
          ) : null}{" "}
          <div className="border-border bg-card sm:p-7ui-card-hover rounded-none sm:rounded-lg border p-6 shadow-sm">
            {" "}
            <h2 className="text-foreground text-lg font-semibold">
              <I18n>Contact & Operations</I18n>
            </h2>{" "}
            <div className="text-foreground mt-4 space-y-3 text-sm">
              {" "}
              {siteInfo.email ? (
                <div className="flex items-start gap-3">
                  <Mail className="text-primary mt-0.5 h-4 w-4" />
                  <span>{siteInfo.email}</span>
                </div>
              ) : null}{" "}
              {siteInfo.phone ? (
                <div className="flex items-start gap-3">
                  <Phone className="text-primary mt-0.5 h-4 w-4" />
                  <span>{siteInfo.phone}</span>
                </div>
              ) : null}{" "}
              {siteInfo.address ? (
                <div className="flex items-start gap-3">
                  <MapPin className="text-primary mt-0.5 h-4 w-4" />
                  <span>{siteInfo.address}</span>
                </div>
              ) : null}{" "}
              {siteInfo.officeHours ? (
                <div className="flex items-start gap-3">
                  <Clock3 className="text-primary mt-0.5 h-4 w-4" />
                  <span>{siteInfo.officeHours}</span>
                </div>
              ) : null}{" "}
              {siteInfo.foundedYear ? (
                <div className="flex items-start gap-3">
                  <Building2 className="text-primary mt-0.5 h-4 w-4" />
                  <span>
                    <I18n>Founded in</I18n> {siteInfo.foundedYear}
                  </span>
                </div>
              ) : null}{" "}
              {siteInfo.businessType ? (
                <div className="flex items-start gap-3">
                  <Globe2 className="text-primary mt-0.5 h-4 w-4" />
                  <span>{siteInfo.businessType}</span>
                </div>
              ) : null}{" "}
            </div>{" "}
          </div>{" "}
          {socials.length > 0 ? (
            <div className="border-border bg-card sm:p-7ui-card-hover rounded-none sm:rounded-lg border p-6 shadow-sm">
              {" "}
              <h2 className="text-foreground text-lg font-semibold">
                <I18n>Social Presence</I18n>
              </h2>{" "}
              <div className="mt-4 flex flex-wrap gap-3">
                {" "}
                {socials.map(([key, label]) => (
                  <a
                    key={key}
                    href={siteInfo[key] || "#"}
                    target="_blank"
                    rel="noreferrer"
                    className="border-border bg-muted text-foreground hover:bg-muted inline-flex items-center justify-center rounded-none sm:rounded-xl border px-4 py-2.5 text-sm font-semibold shadow-sm transition-colors disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    {" "}
                    {label}{" "}
                  </a>
                ))}{" "}
              </div>{" "}
            </div>
          ) : null}{" "}
          {siteInfo.primaryColor || siteInfo.secondaryColor ? (
            <div className="border-border bg-card sm:p-7ui-card-hover rounded-none sm:rounded-lg border p-6 shadow-sm">
              {" "}
              <h2 className="text-foreground text-lg font-semibold">
                <I18n>Brand Colors</I18n>
              </h2>{" "}
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {" "}
                {siteInfo.primaryColor ? (
                  <div className="border-border-variant bg-muted-variant/50 flex items-center gap-3 rounded-none sm:rounded-xl border p-4 shadow-sm">
                    <span
                      className="border-border h-10 w-10 rounded-full border"
                      style={{ backgroundColor: siteInfo.primaryColor }}
                    />
                    <div>
                      <p className="text-foreground text-sm font-semibold">
                        <I18n>Primary</I18n>
                      </p>
                      <p className="text-muted-foreground text-xs">{siteInfo.primaryColor}</p>
                    </div>
                  </div>
                ) : null}{" "}
                {siteInfo.secondaryColor ? (
                  <div className="border-border-variant bg-muted-variant/50 flex items-center gap-3 rounded-none sm:rounded-xl border p-4 shadow-sm">
                    <span
                      className="border-border h-10 w-10 rounded-full border"
                      style={{ backgroundColor: siteInfo.secondaryColor }}
                    />
                    <div>
                      <p className="text-foreground text-sm font-semibold">
                        <I18n>Secondary</I18n>
                      </p>
                      <p className="text-muted-foreground text-xs">{siteInfo.secondaryColor}</p>
                    </div>
                  </div>
                ) : null}{" "}
              </div>{" "}
            </div>
          ) : null}{" "}
        </div>{" "}
      </div>{" "}
    </section>
  );
}
