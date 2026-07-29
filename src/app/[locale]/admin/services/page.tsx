"use client";

import { Button } from "@/components/ui/button";
import { useDeleteService, useServices } from "@/features/service";
import { serviceTableColumns } from "@/features/service";
import { useServiceStore } from "@/features/service";
import { StateScreen } from "@/shared/components/StateScreen";
import { DataTableEngine } from "@/shared/components/tables/DataTableEngine";
import { DataTableFilterConfig } from "@/shared/components/tables/data-table-engine.types";
import { Wrench, Plus } from "lucide-react";
import { useRouter } from "next/navigation";
import I18n from "@/shared/components/I18n";
import { useLocale } from "next-intl";
import { AdminPageBanner } from "@/shared/components/admin/AdminPageBanner";

export default function AdminServicesPage() {
  const router = useRouter();
  const locale = useLocale();
  const page = useServiceStore((state) => state.page);
  const setPage = useServiceStore((state) => state.setPage);

  const { data, isLoading, error } = useServices({ page, limit: 10 });

  const deleteService = useDeleteService();

  const handleDelete = async (item: { id: string }) => {
    if (confirm("Are you sure? This will permanently delete this service.")) {
      await deleteService.mutateAsync(item.id);
    }
  };

  if (isLoading) {
    return <StateScreen state="loading" title="Loading services" compact />;
  }
  if (error) {
    return <StateScreen state="error" title="Unable to load services" compact />;
  }

  const services = data?.data?.data || [];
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
        icon={Wrench}
        title={<I18n>Services</I18n>}
        description={
          <I18n>
            Manage packaged services, visibility, and display order from one consistent workspace.
          </I18n>
        }
        actions={
          <Button
            onClick={() => router.push(`/${locale}/admin/services/create`)}
            className="bg-primary text-primary-foreground hover:bg-primary/90 shadow-primary/10 ui-card-hover h-11 rounded-xl px-5 font-semibold shadow-md"
          >
            <Plus className="mr-2 h-4 w-4" />
            <I18n>Create New</I18n>
          </Button>
        }
      />
      <DataTableEngine
        columns={serviceTableColumns}
        data={services}
        searchKey="title"
        searchPlaceholder="Search by title..."
        filters={filters}
        isLoading={isLoading}
        pageCount={pagination?.totalPages || 1}
        currentPage={page}
        onPageChange={setPage}
        onView={(item) => router.push(`/${locale}/admin/services/${item.id}`)}
        onEdit={(item) => router.push(`/${locale}/admin/services/${item.id}/edit`)}
        onDelete={(item) => handleDelete(item)}
      />
    </div>
  );
}
