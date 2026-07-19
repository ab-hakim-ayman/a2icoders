"use client";

import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useCareers, useDeleteCareer } from "@/features/career";
import { createCareerColumns } from "@/features/career";
import { useCareerStore } from "@/features/career";
import { StateScreen } from "@/shared/components/StateScreen";
import { UniversalDataTable } from "@/shared/components/tables/UniversalDataTable";
import { BriefcaseBusiness, Plus } from "lucide-react";
import { useRouter } from "next/navigation";
import I18n from "@/shared/components/I18n";
import { useLocale } from "next-intl";
import { AdminPageHeader } from "@/shared/components/admin/AdminPageHeader";

export default function AdminCareersPage() {
  const router = useRouter();
  const locale = useLocale();
  const page = useCareerStore((state) => state.page);
  const statusFilter = useCareerStore((state) => state.statusFilter);
  const type = useCareerStore((state) => state.type);
  const setPage = useCareerStore((state) => state.setPage);
  const setStatusFilter = useCareerStore((state) => state.setStatusFilter);
  const setType = useCareerStore((state) => state.setType);

  const { data, isLoading, error } = useCareers({
    page,
    limit: 10,
    type: type || undefined,
    status:
      statusFilter === "active" ? "PUBLISHED" : statusFilter === "inactive" ? "DRAFT" : undefined,
  });

  const deleteCareer = useDeleteCareer();

  const handleDelete = async (id: string) => {
    if (confirm("Are you sure? This will archive the career.")) {
      await deleteCareer.mutateAsync(id);
    }
  };

  if (isLoading) {
    return <StateScreen state="loading" title="Loading careers" compact />;
  }
  if (error) {
    return <StateScreen state="error" title="Unable to load careers" compact />;
  }

  const careers = data?.data?.data || [];
  const pagination = data?.data?.pagination;

  const columns = createCareerColumns({
    onView: (id) => router.push(`/${locale}/admin/careers/${id}`),
    onEdit: (id) => router.push(`/${locale}/admin/careers/${id}/edit`),
    onDelete: handleDelete,
  });

  return (
    <div className="ui-admin-page ui-reveal-up container-custom space-y-8 p-4 md:p-6 lg:p-8">
      <AdminPageHeader
        icon={BriefcaseBusiness}
        title={
          <>
            <I18n>Careers</I18n>
          </>
        }
        description={
          <>
            <I18n>Manage job openings, hiring pipeline, and application tracking.</I18n>
          </>
        }
        actions={
          <>
            <div className="relative w-full sm:w-48">
              <Select
                value={type || "ALL"}
                onValueChange={(value) => setType(value === "ALL" ? "" : (value as any))}
              >
                <SelectTrigger className="border-border/50 bg-background/50 focus:ring-primary/40 h-11 w-full rounded-xl shadow-xs transition-all focus:ring-1">
                  <SelectValue placeholder="All Types" />
                </SelectTrigger>
                <SelectContent className="border-border/80 bg-popover/95 rounded-xl border shadow-md backdrop-blur-sm">
                  <SelectItem value="ALL" className="cursor-pointer rounded-lg">
                    <I18n>All Types</I18n>
                  </SelectItem>
                  <SelectItem value="FULL_TIME" className="cursor-pointer rounded-lg">
                    <I18n>Full Time</I18n>
                  </SelectItem>
                  <SelectItem value="PART_TIME" className="cursor-pointer rounded-lg">
                    <I18n>Part Time</I18n>
                  </SelectItem>
                  <SelectItem value="CONTRACT" className="cursor-pointer rounded-lg">
                    <I18n>Contract</I18n>
                  </SelectItem>
                  <SelectItem value="REMOTE" className="cursor-pointer rounded-lg">
                    <I18n>Remote</I18n>
                  </SelectItem>
                  <SelectItem value="INTERNSHIP" className="cursor-pointer rounded-lg">
                    <I18n>Internship</I18n>
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="relative w-full sm:w-48">
              <Select
                value={statusFilter || "ALL"}
                onValueChange={(value) => setStatusFilter(value === "ALL" ? "" : (value as any))}
              >
                <SelectTrigger className="border-border/50 bg-background/50 focus:ring-primary/40 h-11 w-full rounded-xl shadow-xs transition-all focus:ring-1">
                  <SelectValue placeholder="All Status" />
                </SelectTrigger>
                <SelectContent className="border-border/80 bg-popover/95 rounded-xl border shadow-md backdrop-blur-sm">
                  <SelectItem value="ALL" className="cursor-pointer rounded-lg">
                    <I18n>All Status</I18n>
                  </SelectItem>
                  <SelectItem value="active" className="cursor-pointer rounded-lg">
                    <I18n>Active</I18n>
                  </SelectItem>
                  <SelectItem value="inactive" className="cursor-pointer rounded-lg">
                    <I18n>Inactive</I18n>
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>

            <Button
              onClick={() => router.push(`/${locale}/admin/careers/create`)}
              className="bg-primary text-primary-foreground hover:bg-primary/90 shadow-primary/10 ui-card-hover h-11 rounded-xl px-5 font-semibold shadow-md"
            >
              <Plus className="mr-2 h-4 w-4" />
              <I18n>Create New</I18n>
            </Button>
          </>
        }
      />

      <UniversalDataTable columns={columns} data={careers} searchKey="title" />

      {pagination && pagination.totalPages > 1 && (
        <div className="border-border/30 flex items-center justify-end border-t pt-4">
          <Button
            variant="outline"
            size="sm"
            disabled={page === 1}
            onClick={() => setPage(page - 1)}
            className="border-border/80 bg-surface-elevated text-foreground ui-card-hover h-9 rounded-xl px-4 text-xs shadow-sm"
          >
            <I18n>Previous</I18n>
          </Button>
          <span className="text-muted-foreground mx-4 text-xs font-medium">
            <I18n>Page</I18n> {page} <I18n>of</I18n> {pagination.totalPages}
          </span>
          <Button
            variant="outline"
            size="sm"
            disabled={page === pagination.totalPages}
            onClick={() => setPage(page + 1)}
            className="border-border/80 bg-surface-elevated text-foreground ui-card-hover h-9 rounded-xl px-4 text-xs shadow-sm"
          >
            <I18n>Next</I18n>
          </Button>
        </div>
      )}
    </div>
  );
}
