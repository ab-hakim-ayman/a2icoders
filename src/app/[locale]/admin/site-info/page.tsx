"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { useDeleteSiteInfo, useSiteInfos } from "@/features/site-info";
import { createSiteInfoColumns } from "@/features/site-info";
import { useSiteInfoStore } from "@/features/site-info";
import { StateScreen } from "@/shared/components/StateScreen";
import { Pagination } from "@/shared/components";
import { TableSearch } from "@/shared/components/tables/TableSearch";
import { UniversalDataTable } from "@/shared/components/tables/UniversalDataTable";
import { Globe, Plus } from "lucide-react";
import { useRouter } from "next/navigation";
import I18n from "@/shared/components/I18n";
import { useLocale } from "next-intl";
import { AdminPageHeader } from "@/shared/components/admin/AdminPageHeader";

export default function AdminSiteInfoPage() {
  const router = useRouter();
  const locale = useLocale();
  const page = useSiteInfoStore((state) => state.page);
  const setPage = useSiteInfoStore((state) => state.setPage);
  const [searchValue, setSearchValue] = useState("");

  const { data, isLoading, error } = useSiteInfos({ page, limit: 10 });
  const deleteSiteInfo = useDeleteSiteInfo();

  const handleDelete = async (id: string) => {
    if (confirm("Are you sure? This will permanently delete this site info record.")) {
      await deleteSiteInfo.mutateAsync(id);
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

  const columns = createSiteInfoColumns({
    onView: (id) => router.push(`/${locale}/admin/site-info/${id}`),
    onEdit: (id) => router.push(`/${locale}/admin/site-info/${id}/edit`),
    onDelete: handleDelete,
  });

  return (
    <div className=" ui-reveal-up  space-y-8 p-4 md:p-6 lg:p-8">
      <AdminPageHeader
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

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div />
        <TableSearch
          value={searchValue}
          onChange={setSearchValue}
          placeholder="Search by site title..."
        />
      </div>

      <UniversalDataTable
        columns={columns}
        data={records}
        searchKey="siteTitle"
        searchValue={searchValue}
        onSearchChange={setSearchValue}
      />

      {pagination && pagination.totalPages > 1 && (
        <Pagination
          currentPage={page}
          totalPages={pagination.totalPages}
          onPageChange={setPage}
          variant="classic"
          size="sm"
        />
      )}
    </div>
  );
}
