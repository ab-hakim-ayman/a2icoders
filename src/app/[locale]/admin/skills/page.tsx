"use client";

import { Button } from "@/components/ui/button";
import { useDeleteSkill, useSkills, useSkillStore } from "@/features/skill";
import { skillTableColumns } from "@/features/skill";
import { StateScreen } from "@/shared/components/StateScreen";
import { DataTableEngine } from "@/shared/components/tables/DataTableEngine";
import { Gauge, Plus } from "lucide-react";
import { useRouter } from "next/navigation";
import I18n from "@/shared/components/I18n";
import { useLocale } from "next-intl";
import { AdminPageBanner } from "@/shared/components/admin/AdminPageBanner";

export default function SkillsPage() {
  const router = useRouter();
  const locale = useLocale();
  const page = useSkillStore((state) => state.page);
  const setPage = useSkillStore((state) => state.setPage);

  const { data, isLoading, error } = useSkills({ page, limit: 10 });

  const deleteSkill = useDeleteSkill();

  const handleDelete = async (item: { id: string }) => {
    if (confirm("Are you sure? This will permanently delete this skill.")) {
      await deleteSkill.mutateAsync(item.id);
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

  return (
    <div className="ui-reveal-up w-full space-y-6 select-none">
      <AdminPageBanner
        icon={Gauge}
        title={<I18n>Skills</I18n>}
        description={<I18n>Manage technical capabilities, ordering, and publishing state.</I18n>}
        actions={
          <Button
            onClick={() => router.push(`/${locale}/admin/skills/create`)}
            className="bg-primary text-primary-foreground hover:bg-primary/90 shadow-primary/10 ui-card-hover h-11 rounded-xl px-5 font-semibold shadow-md"
          >
            <Plus className="mr-2 h-4 w-4" />
            <I18n>Create New</I18n>
          </Button>
        }
      />
      <DataTableEngine
        columns={skillTableColumns}
        data={skills}
        searchKey="title"
        searchPlaceholder="Search by title..."
        isLoading={isLoading}
        pageCount={pagination?.totalPages || 1}
        currentPage={page}
        onPageChange={setPage}
        onView={(item) => router.push(`/${locale}/admin/skills/${item.id}`)}
        onEdit={(item) => router.push(`/${locale}/admin/skills/${item.id}/edit`)}
        onDelete={(item) => handleDelete(item)}
      />
    </div>
  );
}
