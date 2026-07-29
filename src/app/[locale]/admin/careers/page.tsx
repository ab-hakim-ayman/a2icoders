"use client";

import { useRouter } from "next/navigation";
import { useLocale } from "next-intl";
import Link from "next/link";
import { BriefcaseBusiness, Plus, Trash2 } from "lucide-react";

import { useCareers, useDeleteCareer, useCareerStore, careerTableColumns } from "@/features/career";
import { StateScreen } from "@/shared/components/StateScreen";
import { DataTableEngine } from "@/shared/components/tables/DataTableEngine";
import { DataTableFilterConfig } from "@/shared/components/tables/data-table-engine.types";
import { Button } from "@/components/ui/button";
import I18n from "@/shared/components/I18n";
import { AdminPageBanner } from "@/shared/components/admin/AdminPageBanner";

export default function AdminCareersPage() {
  const router = useRouter();
  const locale = useLocale();
  const page = useCareerStore((state) => state.page);
  const setPage = useCareerStore((state) => state.setPage);

  const { data, isLoading, error } = useCareers({ page, limit: 10 });

  const deleteCareer = useDeleteCareer();

  const handleDelete = async (id: string) => {
    if (confirm("Are you sure? This will permanently delete this career.")) {
      await deleteCareer.mutateAsync(id);
    }
  };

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
        { label: "Draft", value: "DRAFT" },
        { label: "Published", value: "PUBLISHED" },
        { label: "Archived", value: "ARCHIVED" },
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
    {
      key: "isOpen",
      placeholder: "Status",
      options: [
        { label: "Open", value: "true" },
        { label: "Closed", value: "false" },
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
          <Link href={`/${locale}/admin/careers/create`}>
            <Button className="bg-primary text-primary-foreground hover:bg-primary/90 shadow-primary/10 ui-card-hover h-11 rounded-xl px-5 font-semibold shadow-md">
              <Plus className="mr-2 h-4 w-4" />
              <I18n>Create New</I18n>
            </Button>
          </Link>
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
        onDelete={(item) => handleDelete(item.id)}
        bulkActions={[
          {
            label: "Delete Selected",
            variant: "destructive",
            icon: <Trash2 className="h-3.5 w-3.5" />,
            onClick: async (selected) => {
              if (confirm(`Delete ${selected.length} selected careers?`)) {
                await Promise.all(selected.map((item) => deleteCareer.mutateAsync(item.id)));
              }
            },
          },
        ]}
      />
    </div>
  );
}
