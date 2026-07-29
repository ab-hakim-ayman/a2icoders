"use client";

import { useAchievements, useDeleteAchievement } from "@/features/achievement";
import { achievementTableColumns } from "@/features/achievement";
import { StateScreen } from "@/shared/components/StateScreen";
import { DataTableEngine } from "@/shared/components/tables/DataTableEngine";
import { DataTableFilterConfig } from "@/shared/components/tables/data-table-engine.types";
import { useLocale } from "next-intl";
import { useRouter } from "@/shared/i18n";
import { Award, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import I18n from "@/shared/components/I18n";
import { AdminPageBanner } from "@/shared/components/admin/AdminPageBanner";

export default function AdminAchievementsPage() {
  const [page, setPage] = useState(1);
  const { data, isLoading, error } = useAchievements({ page, limit: 10 });
  const deleteAchievement = useDeleteAchievement();
  const router = useRouter();
  const locale = useLocale();

  const handleDelete = async (item: { id: string }) => {
    if (confirm("Permanently delete this achievement?"))
      await deleteAchievement.mutateAsync(item.id);
  };

  if (isLoading) {
    return <StateScreen state="loading" title="Loading achievements" compact />;
  }
  if (error) {
    return <StateScreen state="error" title="Unable to load achievements" compact />;
  }

  const achievements = data?.data?.data || [];
  const pagination = data?.data?.pagination;

  const filters: DataTableFilterConfig[] = [
    {
      key: "status",
      placeholder: "Status",
      options: [
        { label: "Published", value: "PUBLISHED" },
        { label: "Archived", value: "ARCHIVED" },
      ],
    },
  ];

  return (
    <div className="ui-reveal-up w-full space-y-6 select-none">
      <AdminPageBanner
        icon={Award}
        title={<I18n>Achievements</I18n>}
        description={
          <I18n>Track awards, milestones, and recognition that support the brand story.</I18n>
        }
        actions={
          <Button
            onClick={() => router.push(`/admin/achievements/create`)}
            className="bg-primary text-primary-foreground hover:bg-primary/90 shadow-primary/10 ui-card-hover h-11 rounded-xl px-5 font-semibold shadow-md"
          >
            <Plus className="mr-2 h-4 w-4" />
            <I18n>Create New</I18n>
          </Button>
        }
      />
      <DataTableEngine
        columns={achievementTableColumns}
        data={achievements}
        searchKey="title"
        searchPlaceholder="Search by title..."
        filters={filters}
        isLoading={isLoading}
        pageCount={pagination?.totalPages || 1}
        currentPage={page}
        onPageChange={setPage}
        onView={(item) => router.push(`/admin/achievements/${item.id}`)}
        onEdit={(item) => router.push(`/admin/achievements/${item.id}/edit`)}
        onDelete={(item) => handleDelete(item)}
      />
    </div>
  );
}
