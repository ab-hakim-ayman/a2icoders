"use client";

import { Button } from "@/components/ui/button";
import { useDeleteSkill, useSkills } from "@/features/skill";
import { createSkillColumns } from "@/features/skill";
import { StateScreen } from "@/shared/components/StateScreen";
import { UniversalDataTable } from "@/shared/components/tables/UniversalDataTable";
import { Gauge, Plus } from "lucide-react";
import { useRouter } from "next/navigation";
import I18n from "@/shared/components/I18n";
import { useLocale } from "next-intl";
import { AdminPageHeader } from "@/shared/components/admin/AdminPageHeader";

export default function SkillsPage() {
  const router = useRouter();
  const locale = useLocale();
  const { data, isLoading, error } = useSkills({
    page: 1,
    limit: 100,
  });

  const deleteSkill = useDeleteSkill();

  const handleDelete = async (id: string) => {
    if (confirm("Are you sure? This will archive the skill.")) {
      await deleteSkill.mutateAsync(id);
    }
  };

  if (isLoading) {
    return <StateScreen state="loading" title="Loading skills" compact />;
  }
  if (error) {
    return <StateScreen state="error" title="Unable to load skills" compact />;
  }

  const skills = data?.data?.data || [];
  const pagination = data?.data?.pagination;

  const columns = createSkillColumns({
    onView: (id) => router.push(`/${locale}/admin/skills/${id}`),
    onEdit: (id) => router.push(`/${locale}/admin/skills/${id}/edit`),
    onDelete: handleDelete,
  });

  return (
    <div className="ui-admin-page ui-reveal-up container-custom space-y-8 p-4 md:p-6 lg:p-8">
      <AdminPageHeader
        icon={Gauge}
        title={
          <>
            <I18n>Skills</I18n>
          </>
        }
        description={
          <>
            <I18n>Manage technical capabilities, ordering, and publishing state.</I18n>
          </>
        }
        actions={
          <>
            <Button
              onClick={() => router.push(`/${locale}/admin/skills/create`)}
              className="bg-primary text-primary-foreground hover:bg-primary/90 shadow-primary/10 ui-card-hover h-11 rounded-xl px-5 font-semibold shadow-md"
            >
              <Plus className="mr-2 h-4 w-4" />
              <I18n>Create New</I18n>
            </Button>
          </>
        }
      />

      <UniversalDataTable columns={columns} data={skills} searchKey="title" />

      {pagination && pagination.totalPages > 1 && (
        <div className="border-border/30 flex items-center justify-end border-t pt-4">
          <span className="text-muted-foreground text-xs font-medium">
            <I18n>Page</I18n> {pagination.page} <I18n>of</I18n> {pagination.totalPages}
          </span>
        </div>
      )}
    </div>
  );
}
