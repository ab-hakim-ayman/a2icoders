"use client";

import { Button } from "@/components/ui/button";
import { useCreateTeamMember } from "@/features/team-member";
import { TeamMemberForm } from "@/features/team-member";
import { ArrowLeft, UserPlus } from "lucide-react";
import { useRouter } from "next/navigation";
import I18n from "@/shared/components/I18n";
import { useLocale } from "next-intl";
import { AdminPageHeader } from "@/shared/components/admin/AdminPageHeader";

export default function CreateTeamMemberPage() {
  const router = useRouter();
  const locale = useLocale();
  const createTeamMember = useCreateTeamMember();

  const handleSubmit = async (data: any) => {
    await createTeamMember.mutateAsync(data);
    router.push(`/${locale}/admin/team-members`);
  };

  return (
    <div className="ui-admin-page ui-reveal-up container-custom space-y-6 p-4 md:p-6 lg:p-8">
      <AdminPageHeader
        icon={UserPlus}
        eyebrow={<I18n>Create Record</I18n>}
        title={
          <>
            <I18n>Create Team Member</I18n>
          </>
        }
        description={
          <>
            <I18n>Assign a user to a team with a specific role and ordering.</I18n>
          </>
        }
        actions={
          <>
            <Button
              variant="outline"
              onClick={() => router.push(`/${locale}/admin/team-members`)}
              className="border-border bg-surface-elevated text-foreground ui-card-hover h-10 cursor-pointer rounded-xl px-4 shadow-sm"
            >
              <ArrowLeft className="mr-2 h-4 w-4" />
              <I18n>Back</I18n>
            </Button>
          </>
        }
      />

      <div className="ui-admin-muted-panel ui-card-hover mb-6 flex items-center gap-3">
        <UserPlus className="text-primary/80 h-4 w-4 shrink-0" />
        <span>
          <I18n>
            Team member assignments control visibility and display ordering on the public team
            section.
          </I18n>
        </span>
      </div>

      <div className="ui-admin-section ui-card-hover">
        <TeamMemberForm onSubmit={handleSubmit} isSubmitting={createTeamMember.isPending} />
      </div>
    </div>
  );
}
