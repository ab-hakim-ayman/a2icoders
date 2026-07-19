"use client";

import { useAchievement, useUpdateAchievement } from "@/features/achievement";
import { AchievementForm } from "@/features/achievement";
import { StateScreen } from "@/shared/components/StateScreen";
import { Link, useRouter } from "@/shared/i18n";
import { ArrowRight, PencilLine } from "lucide-react";
import { useParams } from "next/navigation";
import I18n from "@/shared/components/I18n";
import { AdminPageHeader } from "@/shared/components/admin/AdminPageHeader";

export default function EditAchievementPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const { data, isLoading, error } = useAchievement(id);
  const updateAchievement = useUpdateAchievement();

  if (isLoading) return <StateScreen state="loading" title="Loading achievement editor" compact />;

  if (error || !data?.data)
    return (
      <StateScreen state={error ? "error" : "notFound"} title="Achievement not found" compact />
    );

  const achievement = data.data;

  return (
    <div className="ui-admin-page ui-reveal-up container-custom space-y-6 p-4 md:p-6 lg:p-8">
      <AdminPageHeader
        icon={PencilLine}
        eyebrow={<I18n>Edit Record</I18n>}
        title={
          <>
            <I18n>Edit Achievement</I18n>
          </>
        }
        description={
          <>
            <I18n>Update the milestone details without leaving the same admin shell.</I18n>
          </>
        }
        actions={<></>}
      />

      <div className="ui-admin-section ui-card-hover">
        <AchievementForm
          initialData={achievement}
          onSubmit={async (data) => {
            await updateAchievement.mutateAsync({ id, data });
            router.push("/admin/achievements/" + id);
          }}
          isSubmitting={updateAchievement.isPending}
        />
      </div>
    </div>
  );
}
