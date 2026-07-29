"use client";

import { Button } from "@/components/ui/button";
import { useDeleteSiteInfo, useSiteInfos } from "@/features/site-info";
import { siteInfoTableColumns } from "@/features/site-info";
import { useSiteInfoStore } from "@/features/site-info";
import { StateScreen } from "@/shared/components/StateScreen";
import { DataTableEngine } from "@/shared/components/tables/DataTableEngine";
import { Globe, Plus } from "lucide-react";
import { useRouter } from "next/navigation";
import I18n from "@/shared/components/I18n";
import { useLocale } from "next-intl";
import { AdminPageBanner } from "@/shared/components/admin/AdminPageBanner";

export default function AdminSiteInfoPage() {
  const router = useRouter();
  const locale = useLocale();
  const page = useSiteInfoStore((state) => state.page);
  const setPage = useSiteInfoStore((state) => state.setPage);

  const { data, isLoading, error } = useSiteInfos({ page, limit: 10 });
  const deleteSiteInfo = useDeleteSiteInfo();

  const handleDelete = async (item: { id: string }) => {
    if (confirm("Are you sure? This will permanently delete this site info record.")) {
      await deleteSiteInfo.mutateAsync(item.id);
    }
  };

  if (isLoading) {
    return <StateScreen state="loading" title="Loading site info records" compact />;
  }
  if (error) {
    return <StateScreen state="error" title="Unable to load site info records" compact />;
  }

  const records = data?.data?.data || [];
  const pagination = data?.data?.pagination;

  return (
    <div className="ui-reveal-up w-full space-y-6 select-none">
      <AdminPageBanner
        icon={Globe}
        title={<I18n>Site Info</I18n>}
        description={<I18n>Manage site branding, contact info, and SEO metadata.</I18n>}
        actions={
          <Button
            onClick={() => router.push(`/${locale}/admin/site-info/create`)}
            className="bg-primary text-primary-foreground hover:bg-primary/90 shadow-primary/10 ui-card-hover h-11 rounded-xl px-5 font-semibold shadow-md"
          >
            <Plus className="mr-2 h-4 w-4" />
            <I18n>Create New</I18n>
          </Button>
        }
      />
      <DataTableEngine
        columns={siteInfoTableColumns}
        data={records}
        searchKey="siteTitle"
        searchPlaceholder="Search by site title..."
        isLoading={isLoading}
        pageCount={pagination?.totalPages || 1}
        currentPage={page}
        onPageChange={setPage}
        onView={(item) => router.push(`/${locale}/admin/site-info/${item.id}`)}
        onEdit={(item) => router.push(`/${locale}/admin/site-info/${item.id}/edit`)}
        onDelete={(item) => handleDelete(item)}
      />
    </div>
  );
}
