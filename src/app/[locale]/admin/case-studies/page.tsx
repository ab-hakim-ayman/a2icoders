"use client";

import { Button } from "@/components/ui/button";
import { Select } from "@/shared/components/Select";
import { useCaseStudies, useDeleteCaseStudy } from "@/features/case-study";
import { createCaseStudyColumns } from "@/features/case-study";
import { Pagination } from "@/shared/components";
import { StateScreen } from "@/shared/components/StateScreen";
import { UniversalDataTable } from "@/shared/components/tables/UniversalDataTable";
import { TableSearch } from "@/shared/components/tables/TableSearch";
import { Briefcase as BriefcaseIcon, Plus } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import I18n from "@/shared/components/I18n";
import { useLocale } from "next-intl";
import { AdminPageHeader } from "@/shared/components/admin/AdminPageHeader";

export default function AdminCaseStudiesPage() {
  const router = useRouter();
  const locale = useLocale();
  const [searchValue, setSearchValue] = useState("");
  const [page, setPage] = useState(1);
  const [statusFilter, setStatusFilter] = useState<string>("");
  const [featuredFilter, setFeaturedFilter] = useState<string>("");

  const { data, isLoading, error } = useCaseStudies({
    page,
    limit: 10,
    status: statusFilter ? (statusFilter as "DRAFT" | "PUBLISHED" | "ARCHIVED") : undefined,
    isFeatured:
      featuredFilter === "featured" ? true : featuredFilter === "standard" ? false : undefined,
  });

  const deleteCaseStudy = useDeleteCaseStudy();

  const handleDelete = async (id: string) => {
    if (confirm("Are you sure? This will permanently delete this case study.")) {
      await deleteCaseStudy.mutateAsync(id);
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

  const columns = createCaseStudyColumns({
    locale,
    onView: (id) => router.push(`/${locale}/admin/case-studies/${id}`),
    onEdit: (id) => router.push(`/${locale}/admin/case-studies/${id}/edit`),
    onDelete: handleDelete,
  });

  return (
    <div className=" ui-reveal-up  space-y-8 p-4 md:p-6 lg:p-8">
      <AdminPageHeader
        icon={BriefcaseIcon}
        title={
          <>
            <I18n>Case Studies</I18n>
          </>
        }
        description={
          <>
            <I18n>Manage client success stories, featured outcomes, and media assets.</I18n>
          </>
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

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-3">
          <div className="relative w-full sm:w-48">
            <Select
              value={statusFilter || "ALL"}
              onValueChange={(value) => setStatusFilter(value === "ALL" ? "" : (value ?? ""))}
              options={[
                { label: "All Status", value: "ALL" },
                { label: "Published", value: "PUBLISHED" },
                { label: "Draft", value: "DRAFT" },
                { label: "Archived", value: "ARCHIVED" },
              ]}
              placeholder="All Status"
            />
          </div>

          <div className="relative w-full sm:w-48">
            <Select
              value={featuredFilter || "ALL"}
              onValueChange={(value) => setFeaturedFilter(value === "ALL" ? "" : (value ?? ""))}
              options={[
                { label: "All", value: "ALL" },
                { label: "Featured", value: "featured" },
                { label: "Standard", value: "standard" },
              ]}
              placeholder="All Types"
            />
          </div>
        </div>
        <TableSearch
          value={searchValue}
          onChange={setSearchValue}
          placeholder="Search by title..."
        />
      </div>

      <UniversalDataTable
        columns={columns}
        data={caseStudies}
        searchKey="title"
        searchValue={searchValue}
        onSearchChange={setSearchValue}
      />

      {pagination && pagination.totalPages > 1 && (
        <Pagination
          currentPage={page}
          totalPages={pagination.totalPages}
          onPageChange={setPage}
          variant="gradient-glow"
          size="sm"
        />
      )}
    </div>
  );
}
