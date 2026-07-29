"use client";

import { Button } from "@/components/ui/button";
import { useDeleteTestimonial, useTestimonials } from "@/features/testimonial";
import { testimonialTableColumns } from "@/features/testimonial";
import { useTestimonialStore } from "@/features/testimonial";
import { StateScreen } from "@/shared/components/StateScreen";
import { DataTableEngine } from "@/shared/components/tables/DataTableEngine";
import { DataTableFilterConfig } from "@/shared/components/tables/data-table-engine.types";
import { Plus, Quote } from "lucide-react";
import { useRouter } from "next/navigation";
import I18n from "@/shared/components/I18n";
import { useLocale } from "next-intl";
import { AdminPageBanner } from "@/shared/components/admin/AdminPageBanner";
import React from "react";

export default function TestimonialsPage() {
  const router = useRouter();
  const locale = useLocale();
  const page = useTestimonialStore((state) => state.page);
  const setPage = useTestimonialStore((state) => state.setPage);
  const [statusFilter, setStatusFilter] = React.useState<string>("");
  const [typeFilter, setTypeFilter] = React.useState<string>("");
  const [featuredFilter, setFeaturedFilter] = React.useState<string>("");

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
        { label: "Client", value: "CLIENT" },
        { label: "Employee", value: "EMPLOYEE" },
      ],
    },
    {
      key: "isFeatured",
      placeholder: "Featured",
      options: [
        { label: "Featured", value: "true" },
        { label: "Not Featured", value: "false" },
      ],
    },
  ];

  return (
    <div className="ui-reveal-up w-full space-y-6 select-none">
      <AdminPageBanner
        icon={Quote}
        title={<I18n>Testimonials</I18n>}
        description={<I18n>Manage client and employee testimonials.</I18n>}
        actions={
          <Button
            onClick={() => router.push(`/${locale}/admin/testimonials/create`)}
            className="bg-primary text-primary-foreground hover:bg-primary/90 shadow-primary/10 ui-card-hover h-11 rounded-xl px-5 font-semibold shadow-md"
          >
            <Plus className="mr-2 h-4 w-4" />
            <I18n>Create New</I18n>
          </Button>
        }
      />

      <DataTableEngine
        columns={testimonialTableColumns}
        data={testimonials}
        searchKey="authorName"
        searchPlaceholder="Search by author name..."
        filters={filters}
        isLoading={isLoading}
        pageCount={pagination?.totalPages || 1}
        currentPage={page}
        onPageChange={setPage}
        onView={(item) => router.push(`/${locale}/admin/testimonials/${item.id}`)}
        onEdit={(item) => router.push(`/${locale}/admin/testimonials/${item.id}/edit`)}
        onDelete={(item) => handleDelete(item.id)}
      />
    </div>
  );
}
