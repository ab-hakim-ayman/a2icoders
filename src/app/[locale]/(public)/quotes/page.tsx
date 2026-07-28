import { QuoteSection } from "@/features/quote";
import { FeatureBanner } from "@/shared/components";
import { A2I_BANNER_MANIFEST } from "@/shared/utils/banner-menifest";

interface PageProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: PageProps) {
  const { locale } = await params;

  return {
    title: "Leadership Quotes",
    description: "Insights on technical craftsmanship and leadership.",
  };
}

export default async function PublicLeadershipQuotesPage() {
  return (
    <>
      <FeatureBanner {...A2I_BANNER_MANIFEST.quote} />
      <QuoteSection />
    </>
  );
}