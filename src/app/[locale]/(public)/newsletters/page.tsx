import { FeatureBanner } from "@/shared/components";
import { A2I_BANNER_MANIFEST } from "@/shared/utils/banner-menifest";
import { NewsletterPreviewSection } from "@/features/newsletter/server";
import { UnsubscribeForm } from "@/features/newsletter";
import { BlogPreviewSection } from "@/features/blog";
import { FaqPreviewSection } from "@/features/faq";
import { ShieldAlert } from "lucide-react";
import I18n from "@/shared/components/I18n";

export default function NewslettersPage() {
  return (
    <main className="bg-background min-h-screen">
      <FeatureBanner {...A2I_BANNER_MANIFEST.newsletter} />

      {/* Subscribe Section */}
      <NewsletterPreviewSection variant="glassmorphic" />

      {/* Unsubscribe Section */}
      <section className="border-border/40 bg-muted/20 border-t">
        <div className="container-custom container px-4 py-24 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl space-y-10 text-center">
            <div className="space-y-4">
              <div className="bg-destructive/10 text-destructive mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full">
                <ShieldAlert className="h-8 w-8" />
              </div>
              <h2 className="text-3xl font-black tracking-tight md:text-4xl">
                <I18n>Want to stop receiving emails?</I18n>
              </h2>
              <p className="text-muted-foreground text-lg leading-relaxed">
                <I18n>
                  Enter your email address below to initiate the unsubscription process. We will
                  send you a quick verification code to confirm it's you.
                </I18n>
              </p>
            </div>

            <div className="mx-auto max-w-md text-left">
              <div className="border-border/50 bg-card shadow-foreground/5 rounded-none border p-6 shadow-xl sm:rounded-lg md:p-8">
                <UnsubscribeForm variant="classic" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Other previews as requested */}
      <div className="border-border/40 border-t">
        <BlogPreviewSection />
        <FaqPreviewSection />
      </div>
    </main>
  );
}
