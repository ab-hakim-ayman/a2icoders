"use client";

import { Button } from "@/components/ui/button";
import { useDeletePartner, usePartners } from "@/features/partner";
import { partnerTableColumns } from "@/features/partner";
import { usePartnerStore } from "@/features/partner";
import { StateScreen } from "@/shared/components/StateScreen";
import { DataTableEngine } from "@/shared/components/tables/DataTableEngine";
import { DataTableFilterConfig } from "@/shared/components/tables/data-table-engine.types";
import { Globe, Plus } from "lucide-react";
import { useRouter } from "next/navigation";
import I18n from "@/shared/components/I18n";
import { useLocale } from "next-intl";
import { AdminPageBanner } from "@/shared/components/admin/AdminPageBanner";

export default function AdminPartnersPage() {
  const router = useRouter();
  const locale = useLocale();
  const page = usePartnerStore((state) => state.page);
  const setPage = usePartnerStore((state) => state.setPage);

  const { data, isLoading, error } = usePartners({ page, limit: 10 });

  const deletePartner = useDeletePartner();

  const handleDelete = async (item: { id: string }) => {
    if (confirm("Are you sure? This will permanently delete this partner.")) {
      await deletePartner.mutateAsync(item.id);
    }
  };

  if (isLoading) {
    return <StateScreen state="loading" title="Loading partners" compact />;
  }
  if (error) {
    return <StateScreen state="error" title="Unable to load partners" compact />;
  }

  const partners = data?.data?.data || [];
  const pagination = data?.data?.pagination;

  const filters: DataTableFilterConfig[] = [
    {
      key: "status",
      placeholder: "Status",
      options: [
        { label: "Draft", value: "DRAFT" },
        { label: "Published", value: "PUBLISHED" },
        { label: "Archived", value: "ARCHIVED" },
      ],
    },
  ];

  return (
    <div className="ui-reveal-up w-full space-y-6 select-none">
      <AdminPageBanner
        icon={Globe}
        title={<I18n>Partners</I18n>}
        description={
          <I18n>Manage alliances, technology vendors, and ecosystem relationships.</I18n>
        }
        actions={
          <Button
            onClick={() => router.push(`/${locale}/admin/partners/create`)}
            className="bg-primary text-primary-foreground hover:bg-primary/90 shadow-primary/10 ui-card-hover h-11 rounded-xl px-5 font-semibold shadow-md"
          >
            <Plus className="mr-2 h-4 w-4" />
            <I18n>Create New</I18n>
          </Button>
        }
      />
      <DataTableEngine
        columns={partnerTableColumns}
        data={partners}
        searchKey="title"
        searchPlaceholder="Search by title..."
        filters={filters}
        isLoading={isLoading}
        pageCount={pagination?.totalPages || 1}
        currentPage={page}
        onPageChange={setPage}
        onView={(item) => router.push(`/${locale}/admin/partners/${item.id}`)}
        onEdit={(item) => router.push(`/${locale}/admin/partners/${item.id}/edit`)}
        onDelete={(item) => handleDelete(item)}
      />
    </div>
  );
}
