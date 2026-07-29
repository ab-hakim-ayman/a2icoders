"use client";

import { Button } from "@/components/ui/button";
import { useCaseStudies, useDeleteCaseStudy } from "@/features/case-study";
import { caseStudyTableColumns } from "@/features/case-study";
import { StateScreen } from "@/shared/components/StateScreen";
import { DataTableEngine } from "@/shared/components/tables/DataTableEngine";
import { DataTableFilterConfig } from "@/shared/components/tables/data-table-engine.types";
import { Briefcase as BriefcaseIcon, Plus } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import I18n from "@/shared/components/I18n";
import { useLocale } from "next-intl";
import { AdminPageBanner } from "@/shared/components/admin/AdminPageBanner";

export default function AdminCaseStudiesPage() {
  const router = useRouter();
  const locale = useLocale();
  const [page, setPage] = useState(1);

  const { data, isLoading, error } = useCaseStudies({ page, limit: 10 });

  const deleteCaseStudy = useDeleteCaseStudy();

  const handleDelete = async (item: { id: string }) => {
    if (confirm("Are you sure? This will permanently delete this case study.")) {
      await deleteCaseStudy.mutateAsync(item.id);
    }
  };

  if (isLoading) {
    return <StateScreen state="loading" title="Loading case studies" compact />;
  }
  if (error) {
    return <StateScreen state="error" title="Unable to load case studies" compact />;
  }

  const caseStudies = data?.data?.data || [];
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
      key: "isFeatured",
      placeholder: "Type",
      options: [
        { label: "Featured", value: "true" },
        { label: "Standard", value: "false" },
      ],
    },
  ];

  return (
    <div className="ui-reveal-up w-full space-y-6 select-none">
      <AdminPageBanner
        icon={BriefcaseIcon}
        title={<I18n>Case Studies</I18n>}
        description={
          <I18n>Manage client success stories, featured outcomes, and media assets.</I18n>
        }
        actions={
          <Button
            onClick={() => router.push(`/${locale}/admin/case-studies/create`)}
            className="bg-primary text-primary-foreground hover:bg-primary/90 shadow-primary/10 ui-card-hover h-11 rounded-xl px-5 font-semibold shadow-md"
          >
            <Plus className="mr-2 h-4 w-4" />
            <I18n>Create New</I18n>
          </Button>
        }
      />
      <DataTableEngine
        columns={caseStudyTableColumns}
        data={caseStudies}
        searchKey="title"
        searchPlaceholder="Search by title..."
        filters={filters}
        isLoading={isLoading}
        pageCount={pagination?.totalPages || 1}
        currentPage={page}
        onPageChange={setPage}
        onView={(item) => router.push(`/${locale}/admin/case-studies/${item.id}`)}
        onEdit={(item) => router.push(`/${locale}/admin/case-studies/${item.id}/edit`)}
        onDelete={(item) => handleDelete(item)}
      />
    </div>
  );
}
