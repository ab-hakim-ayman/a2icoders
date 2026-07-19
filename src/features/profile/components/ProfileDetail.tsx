"use client";
import Image from "next/image";
import { BriefcaseBusiness, Globe, Mail, UserRound } from "lucide-react";
import type { AdminProfileRecord } from "../types/profile.types";
import I18n from "@/shared/components/I18n";

interface ProfileDetailProps {
  profile: AdminProfileRecord;
}
function detailValue(value?: string | number | null, fallback = "N/A") {
  if (value === null || value === undefined || value === "") return fallback;
  return String(value);
}
export function ProfileDetail({ profile }: ProfileDetailProps) {
  const links = [
    profile.portfolioUrl
      ? {
          key: "portfolio",
          label: "Portfolio",
          href: profile.portfolioUrl,
          icon: Globe,
        }
      : null,
    profile.linkedinUrl
      ? {
          key: "linkedin",
          label: "LinkedIn",
          href: profile.linkedinUrl,
          icon: Globe,
        }
      : null,
    profile.githubUrl
      ? { key: "github", label: "GitHub", href: profile.githubUrl, icon: Globe }
      : null,
  ].filter(Boolean) as Array<{
    key: string;
    label: string;
    href: string;
    icon: typeof Globe;
  }>;
  const profileFacts = [
    ["Full name", detailValue(profile.fullName)],
    ["Headline", detailValue(profile.headline)],
    ["Designation", detailValue(profile.designation)],
    ["Experience", profile.experienceYears != null ? `${profile.experienceYears} years` : "N/A"],
    ["Public profile", profile.isPublic ? "Enabled" : "Hidden"],
  ];
  const accountFacts = [
    ["Email", detailValue(profile.user?.email)],
    ["Phone", detailValue(profile.user?.phone)],
    ["Role", detailValue(profile.user?.role)],
    ["Status", detailValue(profile.user?.status)],
    ["Verified", profile.user?.isVerified ? "Yes" : "No"],
  ];
  return (
    <div className="space-y-6 lg:space-y-8 3xl:space-y-10">
      {" "}
      <div className="border-border bg-card ui-card-hover overflow-hidden rounded-none sm:rounded-lg border p-0 shadow-xs">
        {" "}
        <div className="bg-muted/50 relative h-36 sm:h-44">
          {" "}
          {profile.coverImage ? (
            <Image
              src={profile.coverImage}
              alt={profile.fullName || "Profile cover"}
              fill
              sizes="(min-width: 1024px) 70vw, 100vw"
              unoptimized
              className="object-cover"
            />
          ) : (
            <div className="bg-muted absolute inset-0" />
          )}{" "}
        </div>{" "}
        <div className="p-5 sm:p-8">
          {" "}
          <div className="-mt-12 flex flex-col gap-5 sm:-mt-16 sm:flex-row sm:items-end sm:justify-between">
            {" "}
            <div className="flex min-w-0 items-end gap-4">
              {" "}
              <div className="border-border/70 bg-muted/50 relative flex h-20 w-20 shrink-0 items-center justify-center overflow-hidden rounded-full border-4 shadow-lg sm:h-24 sm:w-24">
                {" "}
                {profile.avatar ? (
                  <Image
                    src={profile.avatar}
                    alt={profile.fullName || "Profile avatar"}
                    fill
                    sizes="96px"
                    unoptimized
                    className="object-cover"
                  />
                ) : (
                  <UserRound className="text-muted-foreground h-8 w-8 sm:h-10 sm:w-10" />
                )}{" "}
              </div>{" "}
              <div className="min-w-0 pb-1">
                {" "}
                <h2 className="text-foreground text-2xl font-semibold tracking-tighter wrap-break-word">
                  {profile.fullName || "Untitled Profile"}
                </h2>{" "}
                <p className="text-foreground mt-1 text-sm wrap-break-word">
                  {profile.designation || profile.headline || "No designation added yet."}
                </p>{" "}
              </div>{" "}
            </div>{" "}
            <div className="flex flex-wrap gap-2">
              {" "}
              <span
                className={
                  profile.isPublic
                    ? "bg-success/10 text-success border-success/20 inline-flex items-center rounded-full border px-3 py-1 text-xs font-medium"
                    : "bg-warning/10 text-warning border-warning/20 inline-flex items-center rounded-full border px-3 py-1 text-xs font-medium"
                }
              >
                {" "}
                {profile.isPublic ? "Public" : "Private"}{" "}
              </span>{" "}
            </div>{" "}
          </div>{" "}
          {profile.bio ? (
            <div className="border-border bg-muted/30 mt-6 rounded-md border p-4 sm:p-5">
              {" "}
              <h3 className="text-muted-foreground text-sm font-semibold tracking-[0.18em] uppercase">
                <I18n>Biography</I18n>
              </h3>{" "}
              <p className="text-foreground mt-3 text-sm leading-7 wrap-break-word">
                {profile.bio}
              </p>{" "}
            </div>
          ) : null}{" "}
        </div>{" "}
      </div>{" "}
      <div className="grid gap-6 sm:gap-7 3xl:gap-8 xl:grid-cols-2">
        {" "}
        <div className="border-border bg-card sm:p-6 ui-card-hover rounded-none sm:rounded-lg border p-5 shadow-xs">
          {" "}
          <h3 className="text-foreground text-lg font-semibold">
            <I18n>Profile details</I18n>
          </h3>{" "}
          <dl className="mt-5 grid gap-4 sm:gap-5 3xl:gap-6 sm:grid-cols-2">
            {" "}
            {profileFacts.map(([label, value]) => (
              <div
                key={label}
                className="border-border/70 bg-muted/50 rounded-md border p-4 shadow-xs"
              >
                {" "}
                <dt className="text-muted-foreground text-xs font-semibold tracking-[0.18em] uppercase">
                  {label}
                </dt>{" "}
                <dd className="text-foreground mt-2 text-sm font-medium wrap-break-word">
                  {value}
                </dd>{" "}
              </div>
            ))}{" "}
          </dl>{" "}
        </div>{" "}
        <div className="border-border bg-card sm:p-6 ui-card-hover rounded-none sm:rounded-lg border p-5 shadow-xs">
          {" "}
          <h3 className="text-foreground text-lg font-semibold">
            <I18n>Account details</I18n>
          </h3>{" "}
          <dl className="mt-5 grid gap-4 sm:gap-5 3xl:gap-6 sm:grid-cols-2">
            {" "}
            {accountFacts.map(([label, value]) => (
              <div
                key={label}
                className="border-border/70 bg-muted/50 rounded-md border p-4 shadow-xs"
              >
                {" "}
                <dt className="text-muted-foreground text-xs font-semibold tracking-[0.18em] uppercase">
                  {label}
                </dt>{" "}
                <dd className="text-foreground mt-2 text-sm font-medium wrap-break-word">
                  {value}
                </dd>{" "}
              </div>
            ))}{" "}
          </dl>{" "}
        </div>{" "}
      </div>{" "}
      <div className="grid gap-6 sm:gap-7 3xl:gap-8 xl:grid-cols-[0.95fr_1.05fr]">
        {" "}
        <div className="border-border bg-card sm:p-6 ui-card-hover rounded-none sm:rounded-lg border p-5 shadow-xs">
          {" "}
          <div className="flex items-center gap-3">
            {" "}
            <span className="bg-primary/10 text-primary border-primary/20 inline-flex h-10 w-10 items-center justify-center rounded-md border">
              {" "}
              <BriefcaseBusiness className="h-4 w-4" />{" "}
            </span>{" "}
            <div>
              {" "}
              <h3 className="text-foreground text-lg font-semibold">
                <I18n>Skills and expertise</I18n>
              </h3>{" "}
              <p className="text-foreground mt-1 text-sm">
                <I18n>Areas attached to the profile for internal and public presentation.</I18n>
              </p>{" "}
            </div>{" "}
          </div>{" "}
          {profile.skills.length > 0 ? (
            <div className="mt-5 flex flex-wrap gap-2 sm:gap-3 3xl:gap-4">
              {" "}
              {profile.skills.map((skill) => (
                <span
                  key={skill.id}
                  className="bg-muted/50 text-foreground inline-flex items-center rounded-full px-3 py-1 text-xs font-medium"
                >
                  {" "}
                  {skill.title}{" "}
                </span>
              ))}{" "}
            </div>
          ) : (
            <div className="border-border text-muted-foreground mt-5 rounded-none sm:rounded-xl border border-dashed p-4 text-sm">
              {" "}
              <I18n>No skills added yet.</I18n>{" "}
            </div>
          )}{" "}
        </div>{" "}
        <div className="border-border bg-card sm:p-6 ui-card-hover rounded-none sm:rounded-lg border p-5 shadow-xs">
          {" "}
          <div className="flex items-center gap-3">
            {" "}
            <span className="bg-primary/10 text-primary border-primary/20 inline-flex h-10 w-10 items-center justify-center rounded-md border">
              {" "}
              <Mail className="h-4 w-4" />{" "}
            </span>{" "}
            <div>
              {" "}
              <h3 className="text-foreground text-lg font-semibold">
                <I18n>Profile links</I18n>
              </h3>{" "}
              <p className="text-foreground mt-1 text-sm">
                <I18n>Connected URLs used for public and internal references.</I18n>
              </p>{" "}
            </div>{" "}
          </div>{" "}
          {links.length > 0 ? (
            <div className="mt-5 grid gap-3 sm:gap-4 3xl:gap-5 sm:grid-cols-2 xl:grid-cols-3">
              {" "}
              {links.map((link) => {
                return (
                  <a
                    key={link.key}
                    href={link.href}
                    target="_blank"
                    rel="noreferrer"
                    className="border-border/70 bg-muted/50 hover:bg-muted block rounded-md border p-4 shadow-xs transition-colors"
                  >
                    {" "}
                    <span className="block min-w-0">
                      {" "}
                      <span className="text-foreground text-sm font-semibold">
                        {link.label}
                      </span>{" "}
                      <span className="text-muted-foreground mt-1 block text-xs break-all">
                        {link.href}
                      </span>{" "}
                    </span>{" "}
                  </a>
                );
              })}{" "}
            </div>
          ) : (
            <div className="border-border text-muted-foreground mt-5 rounded-none sm:rounded-xl border border-dashed p-4 text-sm">
              {" "}
              <I18n>No profile links added yet.</I18n>{" "}
            </div>
          )}{" "}
        </div>{" "}
      </div>{" "}
    </div>
  );
}
