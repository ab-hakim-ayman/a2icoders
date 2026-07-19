import { CareerSection } from "@/features/career";
import { FeatureBanner } from "@/shared/components";
import { A2I_BANNER_MANIFEST } from "@/shared/utils/banner-menifest";

export default async function PublicCareersPage() {
  return (
    <>
      <FeatureBanner {...A2I_BANNER_MANIFEST.career} />
      <CareerSection />
    </>
  );
}
