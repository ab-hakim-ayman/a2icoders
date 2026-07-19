"use client";

import { useAchievements, useDeleteAchievement } from "@/features/achievement";
import { Pagination, StateScreen } from "@/shared/components";
import { Link, useRouter } from "@/shared/i18n";
import { Award, Filter, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useState, useMemo } from "react";
import I18n from "@/shared/components/I18n";
import { createAchievementColumns } from "@/features/achievement";
import { UniversalDataTable } from "@/shared/components/tables/UniversalDataTable";
import { AdminPageHeader } from "@/shared/components/admin/AdminPageHeader";

export default function AdminAchievementsPage() {
  const [page, setPage] = useState(1);
  const [published, setPublished] = useState<"all" | "published" | "hidden">("all");
  const { data, isLoading, error } = useAchievements({
    page,
    limit: 10,
    status:
      published === "all"
        ? undefined
        : published === "published"
          ? "PUBLISHED"
          : published === "hidden"
            ? "ARCHIVED"
            : undefined,
  });
  const deleteAchievement = useDeleteAchievement();
  const router = useRouter();

  const handleDelete = async (id: string) => {
    if (confirm("Are you sure?")) await deleteAchievement.mutateAsync(id);
  };

  const columns = useMemo(
    () =>
      createAchievementColumns({
        onEdit: (id) => router.push(`/admin/achievements/${id}/edit`),
        onView: (id) => router.push(`/admin/achievements/${id}`),
        onDelete: handleDelete,
      }),
    [router, deleteAchievement]
  );

  if (isLoading) {
    return <StateScreen state="loading" title="Loading achievements" compact />;
  }
  if (error) {
    return <StateScreen state="error" title="Unable to load achievements" compact />;
  }

  const achievements = data?.data?.data || [];
  const pagination = data?.data?.pagination;

  return (
    <div className="ui-admin-page ui-reveal-up container-custom space-y-8 p-4 md:p-6 lg:p-8">
      <AdminPageHeader
        icon={Award}
        title={<I18n>Achievements</I18n>}
        description={
          <I18n>Track awards, milestones, and recognition that support the brand story.</I18n>
        }
        actions={
          <>
            <div className="relative flex w-full items-center sm:w-48">
              <Filter className="text-muted-foreground/70 pointer-events-none absolute left-3.5 z-10 h-4 w-4" />
              <Select value={published} onValueChange={(value) => setPublished(value as any)}>
                <SelectTrigger className="border-border/50 bg-background/50 focus:ring-primary/40 h-11 w-full rounded-xl pl-10 shadow-xs transition-all focus:ring-1">
                  <SelectValue placeholder="All Status" />
                </SelectTrigger>
                <SelectContent className="border-border/80 bg-popover/95 rounded-xl border shadow-md backdrop-blur-sm">
                  <SelectItem value="all" className="cursor-pointer rounded-lg">
                    <I18n>All Status</I18n>
                  </SelectItem>
                  <SelectItem value="published" className="cursor-pointer rounded-lg">
                    <I18n>Published</I18n>
                  </SelectItem>
                  <SelectItem value="hidden" className="cursor-pointer rounded-lg">
                    <I18n>Archived</I18n>
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>
            <Button
              onClick={() => router.push("/admin/achievements/create")}
              className="bg-primary text-primary-foreground hover:bg-primary/90 shadow-primary/10 ui-card-hover h-11 rounded-xl px-5 font-semibold shadow-md"
            >
              <Plus className="mr-2 h-4 w-4" />
              <I18n>Create New</I18n>
            </Button>
          </>
        }
      />

      <UniversalDataTable columns={columns} data={achievements} searchKey="title" />
      {pagination && pagination.totalPages > 1 && (
        <div className="mt-6">
          <Pagination
            currentPage={pagination.page}
            totalPages={pagination.totalPages}
            onPageChange={setPage}
          />
        </div>
      )}
    </div>
  );
}
