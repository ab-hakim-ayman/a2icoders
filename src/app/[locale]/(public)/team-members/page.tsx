import { TeamMemberSection } from "@/features/team-member";
import { FeatureBanner } from "@/shared/components";
import { Group, ArrowRight } from "lucide-react";

export default async function PublicTeamMembersPage() {
  return (
    <>
      <FeatureBanner
        eyebrow="Our Core Team"
        title="Meet the powerhouse behind digital breakthroughs."
        description={`${"Description"} Our public team profiles showcase the people guiding delivery, product thinking, engineering standards, and long-term execution across A2ICoders.`}
        icon={<Group className="h-4 w-4" />}
        actions={[
          {
            label: "Consult our experts",
            href: "/contacts",
            variant: "primary",
            icon: <ArrowRight className="h-4 w-4" />,
          },
          {
            label: "Explore team groups",
            href: "/teams",
            variant: "secondary",
          },
        ]}
      />
      <TeamMemberSection />
    </>
  );
}
