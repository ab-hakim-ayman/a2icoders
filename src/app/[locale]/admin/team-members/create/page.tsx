"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useLocale } from "next-intl";
import { ArrowLeft, UserPlus } from "lucide-react";

import { useCreateTeamMember, TeamMemberForm } from "@/features/team-member";
import { Button } from "@/components/ui/button";
import { AdminPageBanner } from "@/shared/components/admin/AdminPageBanner";
import I18n from "@/shared/components/I18n";

export default function CreateTeamMemberPage() {
  const router = useRouter();
  const locale = useLocale();
  const createTeamMember = useCreateTeamMember();

  const handleSubmit = async (data: any) => {
    await createTeamMember.mutateAsync(data);
    router.push(`/${locale}/admin/team-members`);
  };

  return (
    <div className="ui-reveal-up w-full space-y-6 select-none">
      <AdminPageBanner
        icon={UserPlus}
        eyebrow={<I18n>Create Record</I18n>}
        title={<I18n>Create Team Member</I18n>}
        description={<I18n>Assign a user to a team with a specific role and ordering.</I18n>}
        actions={
          <Link href={`/${locale}/admin/team-members`}>
            <Button
              variant="outline"
              className="border-border bg-surface-elevated text-foreground ui-card-hover h-10 cursor-pointer rounded-xl px-4 shadow-sm"
            >
              <ArrowLeft className="mr-2 h-4 w-4" />
              <I18n>Back</I18n>
            </Button>
          </Link>
        }
      />
      <TeamMemberForm onSubmit={handleSubmit} isSubmitting={createTeamMember.isPending} />
    </div>
  );
}
