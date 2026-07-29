"use client";

import { Button } from "@/components/ui/button";
import { useDeleteTechnology, useTechnologies } from "@/features/technology";
import { technologyTableColumns } from "@/features/technology";
import { useTechnologyStore } from "@/features/technology";
import { StateScreen } from "@/shared/components/StateScreen";
import { DataTableEngine } from "@/shared/components/tables/DataTableEngine";
import { DataTableFilterConfig } from "@/shared/components/tables/data-table-engine.types";
import { Cpu, Plus } from "lucide-react";
import { useRouter } from "next/navigation";
import I18n from "@/shared/components/I18n";
import { useLocale } from "next-intl";
import { AdminPageBanner } from "@/shared/components/admin/AdminPageBanner";

export default function TechnologiesPage() {
  const router = useRouter();
  const locale = useLocale();
  const page = useTechnologyStore((state) => state.page);
  const setPage = useTechnologyStore((state) => state.setPage);

  const { data, isLoading, error } = useTechnologies({ page, limit: 10 });

  const deleteTechnology = useDeleteTechnology();

  const handleDelete = async (item: { id: string }) => {
    if (confirm("Permanently delete this technology?")) {
      await deleteTechnology.mutateAsync(item.id);
    }
  };

  if (isLoading) {
    return <StateScreen state="loading" title="Loading technologies" compact />;
  }
  if (error) {
    return <StateScreen state="error" title="Unable to load technologies" compact />;
  }

  const technologies = data?.data?.data || [];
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
        icon={Cpu}
        title={<I18n>Technologies</I18n>}
        description={
          <I18n>Manage tools, stack visibility, proficiency levels, and archive state.</I18n>
        }
        actions={
          <Button
            onClick={() => router.push(`/${locale}/admin/technologies/create`)}
            className="bg-primary text-primary-foreground hover:bg-primary/90 shadow-primary/10 ui-card-hover h-11 rounded-xl px-5 font-semibold shadow-md"
          >
            <Plus className="mr-2 h-4 w-4" />
            <I18n>Create New</I18n>
          </Button>
        }
      />
      <DataTableEngine
        columns={technologyTableColumns}
        data={technologies}
        searchKey="title"
        searchPlaceholder="Search by title..."
        filters={filters}
        isLoading={isLoading}
        pageCount={pagination?.totalPages || 1}
        currentPage={page}
        onPageChange={setPage}
        onView={(item) => router.push(`/${locale}/admin/technologies/${item.id}`)}
        onEdit={(item) => router.push(`/${locale}/admin/technologies/${item.id}/edit`)}
        onDelete={(item) => handleDelete(item)}
      />
    </div>
  );
}
