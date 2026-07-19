"use client";

import { Button } from "@/components/ui/button";
import { useDeleteIndustry, useIndustries } from "@/features/industry";
import { createIndustryColumns } from "@/features/industry";
import { useIndustryStore } from "@/features/industry";
import { StateScreen } from "@/shared/components/StateScreen";
import { UniversalDataTable } from "@/shared/components/tables/UniversalDataTable";
import { Factory, Plus } from "lucide-react";
import { useRouter } from "next/navigation";
import I18n from "@/shared/components/I18n";
import { useLocale } from "next-intl";
import { AdminPageHeader } from "@/shared/components/admin/AdminPageHeader";

export default function AdminIndustriesPage() {
  const router = useRouter();
  const locale = useLocale();
  const page = useIndustryStore((state) => state.page);
  const statusFilter = useIndustryStore((state) => state.page) as unknown as string;
  const setPage = useIndustryStore((state) => state.setPage);

  const { data, isLoading, error } = useIndustries({ page, limit: 10 });

  const deleteIndustry = useDeleteIndustry();

  const handleDelete = (id: string) => {
    if (confirm("Are you sure? This will archive the industry.")) {
      deleteIndustry.mutateAsync(id);
    }
  };

  if (isLoading) {
    return <StateScreen state="loading" title="Loading industries" compact />;
  }
  if (error) {
    return <StateScreen state="error" title="Unable to load industries" compact />;
  }

  const industries = data?.data?.data || [];
  const pagination = data?.data?.pagination;

  const columns = createIndustryColumns({
    onView: (id) => router.push(`/${locale}/admin/industries/${id}`),
    onEdit: (id) => router.push(`/${locale}/admin/industries/${id}/edit`),
    onDelete: handleDelete,
  });

  return (
    <div className="ui-admin-page ui-reveal-up container-custom space-y-8 p-4 md:p-6 lg:p-8">
      <AdminPageHeader
        icon={Factory}
        title={
          <>
            <I18n>Industries</I18n>
          </>
        }
        description={
          <>
            <I18n>Manage supported industries and sectors.</I18n>
          </>
        }
        actions={
          <>
            <Button
              onClick={() => router.push(`/${locale}/admin/industries/create`)}
              className="bg-primary text-primary-foreground hover:bg-primary/90 shadow-primary/10 ui-card-hover h-11 rounded-xl px-5 font-semibold shadow-md"
            >
              <Plus className="mr-2 h-4 w-4" />
              <I18n>Create New</I18n>
            </Button>
          </>
        }
      />

      <UniversalDataTable columns={columns} data={industries} searchKey="title" />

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
