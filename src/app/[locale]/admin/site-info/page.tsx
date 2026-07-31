"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useLocale } from "next-intl";
import Link from "next/link";
import { Globe, Plus, Trash2 } from "lucide-react";

import { useDeleteSiteInfo, useSiteInfos, siteInfoTableColumns } from "@/features/site-info";
import { useSiteInfoStore } from "@/features/site-info";
import { StateScreen } from "@/shared/components/StateScreen";
import { DataTableEngine } from "@/shared/components/tables/DataTableEngine";
import { Button } from "@/components/ui/button";
import I18n from "@/shared/components/I18n";
import { AdminPageBanner } from "@/shared/components/admin/AdminPageBanner";

export default function AdminSiteInfoPage() {
  const router = useRouter();
  const locale = useLocale();
  const page = useSiteInfoStore((state) => state.page);
  const setPage = useSiteInfoStore((state) => state.setPage);

  const [searchQuery, setSearchQuery] = useState("");

  const { data, isLoading, error } = useSiteInfos({
    page,
    limit: 10,
    search: searchQuery.trim() !== "" ? searchQuery : undefined,
  });
  const deleteSiteInfo = useDeleteSiteInfo();

  const handleDelete = async (id: string) => {
    if (confirm("Are you sure? This will permanently delete this site info record.")) {
      await deleteSiteInfo.mutateAsync(id);
    }
  };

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
          <Link href={`/${locale}/admin/site-info/create`}>
            <Button className="bg-primary text-primary-foreground hover:bg-primary/90 shadow-primary/10 ui-card-hover h-11 rounded-xl px-5 font-semibold shadow-md">
              <Plus className="mr-2 h-4 w-4" />
              <I18n>Create New</I18n>
            </Button>
          </Link>
        }
      />
      <DataTableEngine
        columns={siteInfoTableColumns}
        data={records}
        searchKey="siteTitle"
        searchPlaceholder="Search by site title..."
        searchValue={searchQuery}
        onSearchChange={(val) => {
          setSearchQuery(val);
          setPage(1);
        }}
        isLoading={isLoading}
        pageCount={pagination?.totalPages || 1}
        currentPage={page}
        onPageChange={setPage}
        onView={(item) => router.push(`/${locale}/admin/site-info/${item.id}`)}
        onEdit={(item) => router.push(`/${locale}/admin/site-info/${item.id}/edit`)}
        onDelete={(item) => handleDelete(item.id)}
        bulkActions={[
          {
            label: "Delete Selected",
            variant: "destructive",
            icon: <Trash2 className="h-3.5 w-3.5" />,
            onClick: async (selected) => {
              if (confirm(`Delete ${selected.length} selected site info records?`)) {
                await Promise.all(selected.map((item) => deleteSiteInfo.mutateAsync(item.id)));
              }
            },
          },
        ]}
      />
    </div>
  );
}
