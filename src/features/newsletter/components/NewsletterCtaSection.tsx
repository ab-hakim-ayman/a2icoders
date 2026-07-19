import { Rocket } from "lucide-react";
import { getCachedCurrentSiteInfo } from "@/features/site-info/server";
import { PreviewSectionHeader } from "@/shared/components";
import { SubscribeForm } from "./SubscribeForm";
import I18n from "@/shared/components/I18n";

export async function NewsletterCtaSection() {
  const siteInfo = await getCachedCurrentSiteInfo();
  return (
    <section className="container-custom pt-16 pb-10 sm:pt-20 sm:pb-14">
      {" "}
      <div className="bg-primary text-primary-foreground overflow-hidden rounded-xl p-6 shadow-xl sm:p-8 lg:p-10">
        {" "}
        <div className="grid gap-8 xl:gap-10 3xl:gap-12 lg:grid-cols-[1fr_0.9fr] lg:items-center 3xl:grid-cols-5 5xl:grid-cols-8">
          {" "}
          <div className="ui-reveal-up">
            {" "}
            <PreviewSectionHeader
              eyebrow={"Eyebrow"}
              title={"Title"}
              description={"Description"}
              href="/newsletters"
              ctaLabel={"Form Label"}
              theme="dark"
              className="mb-0"
            />{" "}
            <div className="mt-6 flex flex-wrap gap-3">
              {" "}
              {["Point One", "Point Two", "Point Three"].map((item) => (
                <span
                  key={item}
                  className="border-border bg-card text-foreground inline-flex items-center rounded-full border px-3.5 py-2 text-xs font-medium"
                >
                  {" "}
                  <Rocket className="text-warning mr-2 h-3.5 w-3.5" /> {item}{" "}
                </span>
              ))}{" "}
            </div>{" "}
          </div>{" "}
          <div className="ui-reveal-up ui-reveal-delay-1 border-border bg-card text-foreground rounded-none sm:rounded-lg border p-6 backdrop-blur-sm">
            {" "}
            <p className="text-muted-foreground text-xs font-semibold tracking-[0.22em] uppercase">
              <I18n>Form Label</I18n>
            </p>{" "}
            <h3 className="text-foreground mt-3 text-xl font-semibold">
              <I18n>Form Title</I18n>
            </h3>{" "}
            <p className="text-foreground mt-3 text-sm leading-7">
              {" "}
              {siteInfo?.email || siteInfo?.phone ? "Contact Hint" : "Fallback Hint"}{" "}
            </p>{" "}
            <div className="mt-6">
              {" "}
              <SubscribeForm />{" "}
            </div>{" "}
          </div>{" "}
        </div>{" "}
      </div>{" "}
    </section>
  );
}
