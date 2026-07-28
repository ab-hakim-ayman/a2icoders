"use client";

import { Button } from "@/components/ui/button";
import { Select } from "@/shared/components/Select";
import { useDeleteTestimonial, useTestimonials } from "@/features/testimonial";
import { createTestimonialColumns } from "@/features/testimonial";
import { useTestimonialStore } from "@/features/testimonial";
import { Pagination } from "@/shared/components";
import { StateScreen } from "@/shared/components/StateScreen";
import { UniversalDataTable } from "@/shared/components/tables/UniversalDataTable";
import { TableSearch } from "@/shared/components/tables/TableSearch";
import { Plus, Quote } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import I18n from "@/shared/components/I18n";
import { useLocale } from "next-intl";
import { AdminPageHeader } from "@/shared/components/admin/AdminPageHeader";

export default function TestimonialsPage() {
  const router = useRouter();
  const locale = useLocale();
  const page = useTestimonialStore((state) => state.page);
  const setPage = useTestimonialStore((state) => state.setPage);
  const [searchValue, setSearchValue] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("");
  const [typeFilter, setTypeFilter] = useState<string>("");
  const [featuredFilter, setFeaturedFilter] = useState<string>("");

  const { data, isLoading, error } = useTestimonials({
    page,
    limit: 10,
    status: statusFilter ? (statusFilter as "DRAFT" | "PUBLISHED" | "ARCHIVED") : undefined,
    type: typeFilter ? (typeFilter as "CLIENT" | "EMPLOYEE") : undefined,
    isFeatured: featuredFilter ? featuredFilter === "true" : undefined,
  });
  const deleteTestimonial = useDeleteTestimonial();

  const handleDelete = async (id: string) => {
    if (confirm("Permanently delete this testimonial?")) await deleteTestimonial.mutateAsync(id);
  };

  if (isLoading) {
    return <StateScreen state="loading" title="Loading testimonials" compact />;
  }
  if (error) {
    return <StateScreen state="error" title="Unable to load testimonials" compact />;
  }

  const testimonials = data?.data?.data || [];
  const pagination = data?.data?.pagination;

  const columns = createTestimonialColumns({
    locale,
    onView: (id) => router.push(`/${locale}/admin/testimonials/${id}`),
    onEdit: (id) => router.push(`/${locale}/admin/testimonials/${id}/edit`),
    onDelete: handleDelete,
  });

  return (
    <div className=" ui-reveal-up  space-y-8 p-4 md:p-6 lg:p-8">
      <AdminPageHeader
        icon={Quote}
        title={<I18n>Title</I18n>}
        description={<I18n>Description</I18n>}
        actions={
          <Button
            onClick={() => router.push(`/${locale}/admin/testimonials/create`)}
            className="bg-primary text-primary-foreground hover:bg-primary/90 shadow-primary/10 ui-card-hover h-11 rounded-xl px-5 font-semibold shadow-md"
          >
            <Plus className="mr-2 h-4 w-4" />
            <>
              <I18n>Create New</I18n>
            </>
          </Button>
        }
      />

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-3">
          <Select
            value={statusFilter || "all"}
            onValueChange={(value) =>
              setStatusFilter(value === "all" || value === null ? "" : value)
            }
            options={[
              { label: "All Status", value: "all" },
              { label: "Draft", value: "DRAFT" },
              { label: "Published", value: "PUBLISHED" },
              { label: "Archived", value: "ARCHIVED" },
            ]}
            placeholder="All Status"
          />
          <Select value={typeFilter} onValueChange={(value) => setTypeFilter(value ?? "")} options={[
            { label: "All Types", value: "" },
            { label: "Client", value: "CLIENT" },
            { label: "Employee", value: "EMPLOYEE" },
          ]} placeholder="All Types" />
          <Select value={featuredFilter} onValueChange={(value) => setFeaturedFilter(value ?? "")} options={[
            { label: "All Featured", value: "" },
            { label: "Featured", value: "true" },
            { label: "Not Featured", value: "false" },
          ]} placeholder="All Featured" />
        </div>
        <TableSearch
          value={searchValue}
          onChange={setSearchValue}
          placeholder="Search by authorName..."
        />
      </div>

      <UniversalDataTable
        columns={columns}
        data={testimonials}
        searchKey="authorName"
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
