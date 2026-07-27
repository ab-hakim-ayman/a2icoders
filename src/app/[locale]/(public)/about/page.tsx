import { AboutSection } from "@/features/about";
import { AchievementPreviewSection } from "@/features/achievement";
import { TeamPreviewSection } from "@/features/team";
import { TeamMemberPreviewSection } from "@/features/team-member";
import { ClientPreviewSection } from "@/features/client";
import { PartnerPreviewSection } from "@/features/partner";
import { GalleryPreviewSection } from "@/features/gallery";
import { PublicQuotePreviewSection } from "@/features/quote";
import { FaqPreviewSection } from "@/features/faq";
import { NewsletterPreviewSection } from "@/features/newsletter/server";

import { FeatureBanner } from "@/shared/components";
import { A2I_BANNER_MANIFEST } from "@/shared/utils/banner-menifest";
import { ScrollReveal } from "@/shared/components/ScrollReveal";
import I18n from "@/shared/components/I18n";

export default function PublicAboutPage() {
  return (
    <div className="bg-background text-foreground min-h-screen">
      <FeatureBanner {...A2I_BANNER_MANIFEST.about} />

      {/* 2. The Mission (About Details) */}
      <section id="our-mission" className="bg-background py-12 sm:py-16 lg:py-20">
        <AboutSection />
      </section>

      {/* Separator */}
      <div className="via-border h-px w-full bg-gradient-to-r from-transparent to-transparent opacity-50"></div>

      {/* 3. Scale & Impact (Achievements) */}
      <section className="bg-muted/20 py-10">
        <AchievementPreviewSection />
      </section>

      {/* Separator */}
      <div className="via-border h-px w-full bg-gradient-to-r from-transparent to-transparent opacity-50"></div>

      {/* 4. The Ecosystem (Clients & Partners) */}
      <section className="bg-background py-16">
        <ClientPreviewSection />
        <div className="mt-20">
          <PartnerPreviewSection />
        </div>
      </section>

      {/* Separator */}
      <div className="via-border h-px w-full bg-gradient-to-r from-transparent to-transparent opacity-50"></div>

      {/* 5. The People (Teams & Members) */}
      <section className="bg-muted/20 py-24">
        <div className="container-custom mx-auto mb-16 text-center">
          <ScrollReveal>
            <span className="text-primary mb-4 inline-block text-xs font-bold tracking-[0.2em] uppercase">
              <I18n>Meet the Minds</I18n>
            </span>
            <h2 className="text-foreground text-4xl font-black tracking-tight sm:text-5xl">
              <I18n>The people behind the code.</I18n>
            </h2>
          </ScrollReveal>
        </div>

        <TeamPreviewSection />

        <div className="mt-24">
          <TeamMemberPreviewSection />
        </div>
      </section>

      {/* Separator */}
      <div className="via-border h-px w-full bg-gradient-to-r from-transparent to-transparent opacity-50"></div>

      {/* 6. Company Culture (Galleries & Quotes) */}
      <section className="bg-background py-24">
        <GalleryPreviewSection />

        <div className="mt-32">
          <PublicQuotePreviewSection
            title="Voices of Leadership"
            eyebrow="Culture & Vision"
            description="Hear directly from our founders and engineering leaders about what drives our pursuit of excellence."
          />
        </div>
      </section>

      {/* Separator */}
      <div className="via-border h-px w-full bg-gradient-to-r from-transparent to-transparent opacity-50"></div>

      {/* 7. Support & Knowledge (FAQ) */}
      <section className="bg-muted/20 py-24">
        <FaqPreviewSection />
      </section>

      {/* Separator */}
      <div className="via-border h-px w-full bg-gradient-to-r from-transparent to-transparent opacity-50"></div>

      {/* 8. Stay Connected (Newsletter) */}
      <section className="bg-background py-24">
        <NewsletterPreviewSection />
      </section>
    </div>
  );
}
