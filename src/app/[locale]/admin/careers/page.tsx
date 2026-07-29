"use client";

import { Button } from "@/components/ui/button";
import { useCareers, useDeleteCareer } from "@/features/career";
import { careerTableColumns } from "@/features/career";
import { useCareerStore } from "@/features/career";
import { StateScreen } from "@/shared/components/StateScreen";
import { DataTableEngine } from "@/shared/components/tables/DataTableEngine";
import { DataTableFilterConfig } from "@/shared/components/tables/data-table-engine.types";
import { BriefcaseBusiness, Plus } from "lucide-react";
import { useRouter } from "next/navigation";
import I18n from "@/shared/components/I18n";
import { useLocale } from "next-intl";
import { AdminPageBanner } from "@/shared/components/admin/AdminPageBanner";

export default function AdminCareersPage() {
  const router = useRouter();
  const locale = useLocale();
  const page = useCareerStore((state) => state.page);
  const setPage = useCareerStore((state) => state.setPage);

  const { data, isLoading, error } = useCareers({ page, limit: 10 });

  const deleteCareer = useDeleteCareer();

  const handleDelete = async (item: { id: string }) => {
    if (confirm("Are you sure? This will permanently delete this career.")) {
      await deleteCareer.mutateAsync(item.id);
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

  const filters: DataTableFilterConfig[] = [
    {
      key: "status",
      placeholder: "Status",
      options: [
        { label: "Active", value: "PUBLISHED" },
        { label: "Inactive", value: "DRAFT" },
      ],
    },
    {
      key: "type",
      placeholder: "Type",
      options: [
        { label: "Full Time", value: "FULL_TIME" },
        { label: "Part Time", value: "PART_TIME" },
        { label: "Contract", value: "CONTRACT" },
        { label: "Remote", value: "REMOTE" },
        { label: "Internship", value: "INTERNSHIP" },
      ],
    },
  ];

  return (
    <div className="ui-reveal-up w-full space-y-6 select-none">
      <AdminPageBanner
        icon={BriefcaseBusiness}
        title={<I18n>Careers</I18n>}
        description={<I18n>Manage job openings, hiring pipeline, and application tracking.</I18n>}
        actions={
          <Button
            onClick={() => router.push(`/${locale}/admin/careers/create`)}
            className="bg-primary text-primary-foreground hover:bg-primary/90 shadow-primary/10 ui-card-hover h-11 rounded-xl px-5 font-semibold shadow-md"
          >
            <Plus className="mr-2 h-4 w-4" />
            <I18n>Create New</I18n>
          </Button>
        }
      />
      <DataTableEngine
        columns={careerTableColumns}
        data={careers}
        searchKey="title"
        searchPlaceholder="Search by title..."
        filters={filters}
        isLoading={isLoading}
        pageCount={pagination?.totalPages || 1}
        currentPage={page}
        onPageChange={setPage}
        onView={(item) => router.push(`/${locale}/admin/careers/${item.id}`)}
        onEdit={(item) => router.push(`/${locale}/admin/careers/${item.id}/edit`)}
        onDelete={(item) => handleDelete(item)}
      />
    </div>
  );
}
