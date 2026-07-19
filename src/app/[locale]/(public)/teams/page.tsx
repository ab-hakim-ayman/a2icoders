import { TeamSection } from "@/features/team";
import { FeatureBanner } from "@/shared/components";
import { A2I_BANNER_MANIFEST } from "@/shared/utils/banner-menifest";

export default function PublicTeamsPage() {
  return (
    <>
      <FeatureBanner {...A2I_BANNER_MANIFEST.team} />
      <TeamSection />
    </>
  );
}
