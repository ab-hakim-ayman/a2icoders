"use client";

import { useCreateAchievement } from "@/features/achievement";
import { AchievementForm } from "@/features/achievement";
import { Link, useRouter } from "@/shared/i18n";
import { Plus } from "lucide-react";
import I18n from "@/shared/components/I18n";
import { AdminPageHeader } from "@/shared/components/admin/AdminPageHeader";

export default function CreateAchievementPage() {
  const router = useRouter();
  const createAchievement = useCreateAchievement();

  return (
    <div className="ui-admin-page ui-reveal-up container-custom space-y-6 p-4 md:p-6 lg:p-8">
      <AdminPageHeader
        icon={Plus}
        eyebrow={<I18n>Create Record</I18n>}
        title={
          <>
            <I18n>Create Achievement</I18n>
          </>
        }
        description={
          <>
            <I18n>Add a milestone, award, or certification to the credibility section.</I18n>
          </>
        }
        actions={<></>}
      />

      <div className="ui-admin-section ui-card-hover">
        <AchievementForm
          onSubmit={async (data) => {
            await createAchievement.mutateAsync(data);
            router.push("/admin/achievements");
          }}
          isSubmitting={createAchievement.isPending}
        />
      </div>
    </div>
  );
}
