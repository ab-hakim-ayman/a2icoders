"use client";
import Image from "next/image";
import { ArrowRight, Sparkles } from "lucide-react";
import { Link } from "@/shared/i18n";
import I18n from "@/shared/components/I18n";
import { usePublishedAbout } from "../hooks/useAbout";

export function AboutSection() {
  const { data, isLoading, error } = usePublishedAbout();
  const about = data?.data;

  if (isLoading) {
    return (
      <div className="container-custom py-12">
        {" "}
        <div className="bg-card h-80 animate-pulse rounded-none sm:rounded-lg" />{" "}
      </div>
    );
  }
  if (error || !about) return null;

  const heroImageAlt = (about as any).heroImageAlt || about.title;

  return (
    <section className="bg-background text-foreground py-12 sm:py-20 lg:py-24 3xl:py-32 5xl:py-40">
      {" "}
      <div className="container-custom grid gap-10 lg:grid-cols-[0.88fr_1.12fr] lg:items-start 3xl:grid-cols-5 5xl:grid-cols-8">
        {" "}
        <div className="space-y-6">
          {" "}
          <div className="flex flex-wrap items-center gap-4">
            {" "}
            <span className="text-muted-foreground inline-flex items-center gap-2 text-[10px] font-semibold tracking-[0.3em] uppercase">
              {" "}
              <Sparkles className="text-primary h-4 w-4" />{" "}
              <>
                <I18n>About Us</I18n>
              </>{" "}
            </span>{" "}
            <span className="bg-border h-px w-16" />{" "}
          </div>{" "}
          <div>
            {" "}
            <h2 className="text-foreground max-w-3xl text-[clamp(2.8rem,5vw,4.8rem)] leading-[1.08] font-semibold tracking-tighter">
              {" "}
              {about.title}{" "}
            </h2>{" "}
          </div>{" "}
          <div className="text-muted-foreground max-w-2xl space-y-5 text-base leading-8">
            {" "}
            <p>{about.shortDesc}</p>{" "}
            {about.contentJson ? (
              <div
                className="prose prose-invert max-w-none"
                dangerouslySetInnerHTML={{ __html: about.contentJson }}
              />
            ) : null}{" "}
          </div>{" "}
          <div className="flex flex-wrap items-center gap-6 pt-2">
            {" "}
            <Link
              href="/abouts"
              className="border-border text-foreground hover:bg-card hover:text-foreground inline-flex items-center gap-2 rounded-full border px-5 py-3 text-sm font-semibold transition"
            >
              {" "}
              <I18n>Explore the full company story</I18n> <ArrowRight className="h-4 w-4" />{" "}
            </Link>{" "}
          </div>{" "}
        </div>{" "}
        <div className="grid gap-8">
          {" "}
          {about.heroImage ? (
            <div className="bg-card relative min-h-[380px] overflow-hidden rounded-none sm:rounded-lg">
              {" "}
              <Image
                src={about.heroImage}
                alt={heroImageAlt}
                fill
                sizes="(min-width: 1024px) 44vw, 100vw"
                unoptimized
                className="object-cover"
              />{" "}
              <div className="bg-foreground/5 text-foreground absolute inset-x-0 bottom-0 px-6 py-6 sm:px-8">
                {" "}
                <p className="text-foreground text-[10px] font-semibold tracking-[0.18em] uppercase">
                  <I18n>Company narrative</I18n>
                </p>{" "}
                <p className="text-muted-foreground mt-2 max-w-lg text-sm leading-7">
                  {" "}
                  <I18n>
                    Clear positioning, stronger internal standards, and product delivery that stays
                    aligned with business goals.
                  </I18n>{" "}
                </p>{" "}
              </div>{" "}
            </div>
          ) : null}{" "}
          <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr] 3xl:grid-cols-5 5xl:grid-cols-8">
            {" "}
            <div className="space-y-6"> </div>{" "}
          </div>{" "}
        </div>{" "}
      </div>{" "}
    </section>
  );
}
