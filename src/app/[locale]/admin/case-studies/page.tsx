"use client";

import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useCaseStudies, useDeleteCaseStudy } from "@/features/case-study";
import { createCaseStudyColumns } from "@/features/case-study";
import { StateScreen } from "@/shared/components/StateScreen";
import { UniversalDataTable } from "@/shared/components/tables/UniversalDataTable";
import { Briefcase as BriefcaseIcon, Plus } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import I18n from "@/shared/components/I18n";
import { useLocale } from "next-intl";
import { AdminPageHeader } from "@/shared/components/admin/AdminPageHeader";

export default function AdminCaseStudiesPage() {
  const router = useRouter();
  const locale = useLocale();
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
    if (confirm("Are you sure? This will archive the case study.")) {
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
    onView: (id) => router.push(`/${locale}/admin/case-studies/${id}`),
    onEdit: (id) => router.push(`/${locale}/admin/case-studies/${id}/edit`),
    onDelete: handleDelete,
  });

  return (
    <div className="ui-admin-page ui-reveal-up container-custom space-y-8 p-4 md:p-6 lg:p-8">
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
          <>
            <div className="relative w-full sm:w-48">
              <Select
                value={statusFilter || "ALL"}
                onValueChange={(value) => setStatusFilter(value === "ALL" ? "" : (value ?? ""))}
              >
                <SelectTrigger className="border-border/50 bg-background/50 focus:ring-primary/40 h-11 w-full rounded-xl shadow-xs transition-all focus:ring-1">
                  <SelectValue placeholder="All Status" />
                </SelectTrigger>
                <SelectContent className="border-border/80 bg-popover/95 rounded-xl border shadow-md backdrop-blur-sm">
                  <SelectItem value="ALL" className="cursor-pointer rounded-lg">
                    <I18n>All Status</I18n>
                  </SelectItem>
                  <SelectItem value="PUBLISHED" className="cursor-pointer rounded-lg">
                    <I18n>Published</I18n>
                  </SelectItem>
                  <SelectItem value="DRAFT" className="cursor-pointer rounded-lg">
                    <I18n>Draft</I18n>
                  </SelectItem>
                  <SelectItem value="ARCHIVED" className="cursor-pointer rounded-lg">
                    <I18n>Archived</I18n>
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="relative w-full sm:w-48">
              <Select
                value={featuredFilter || "ALL"}
                onValueChange={(value) => setFeaturedFilter(value === "ALL" ? "" : (value ?? ""))}
              >
                <SelectTrigger className="border-border/50 bg-background/50 focus:ring-primary/40 h-11 w-full rounded-xl shadow-xs transition-all focus:ring-1">
                  <SelectValue placeholder="All Types" />
                </SelectTrigger>
                <SelectContent className="border-border/80 bg-popover/95 rounded-xl border shadow-md backdrop-blur-sm">
                  <SelectItem value="ALL" className="cursor-pointer rounded-lg">
                    <I18n>All</I18n>
                  </SelectItem>
                  <SelectItem value="featured" className="cursor-pointer rounded-lg">
                    <I18n>Featured</I18n>
                  </SelectItem>
                  <SelectItem value="standard" className="cursor-pointer rounded-lg">
                    <I18n>Standard</I18n>
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>

            <Button
              onClick={() => router.push(`/${locale}/admin/case-studies/create`)}
              className="bg-primary text-primary-foreground hover:bg-primary/90 shadow-primary/10 ui-card-hover h-11 rounded-xl px-5 font-semibold shadow-md"
            >
              <Plus className="mr-2 h-4 w-4" />
              <I18n>Create New</I18n>
            </Button>
          </>
        }
      />

      <UniversalDataTable columns={columns} data={caseStudies} searchKey="title" />

      {pagination && pagination.totalPages > 1 && (
        <div className="border-border/30 flex items-center justify-end border-t pt-4">
          <Button
            variant="outline"
            size="sm"
            disabled={page === 1}
            onClick={() => setPage(page - 1)}
            className="border-border/80 h-9 rounded-xl px-4 text-xs shadow-xs transition-all"
          >
            <I18n>Previous</I18n>
          </Button>
          <span className="text-muted-foreground mx-4 text-xs font-medium">
            <I18n>Page</I18n> {page} <I18n>of</I18n> {pagination.totalPages}
          </span>
          <Button
            variant="outline"
            size="sm"
            disabled={page === pagination.totalPages}
            onClick={() => setPage(page + 1)}
            className="border-border/80 h-9 rounded-xl px-4 text-xs shadow-xs transition-all"
          >
            <I18n>Next</I18n>
          </Button>
        </div>
      )}
    </div>
  );
}
