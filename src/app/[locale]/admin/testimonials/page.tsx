"use client";

import { Button } from "@/components/ui/button";
import { useDeleteTestimonial, useTestimonials } from "@/features/testimonial";
import { createTestimonialColumns } from "@/features/testimonial";
import { useTestimonialStore } from "@/features/testimonial";
import { StateScreen } from "@/shared/components/StateScreen";
import { UniversalDataTable } from "@/shared/components/tables/UniversalDataTable";
import { Plus, Quote } from "lucide-react";
import { useRouter } from "next/navigation";
import I18n from "@/shared/components/I18n";
import { useLocale } from "next-intl";
import { AdminPageHeader } from "@/shared/components/admin/AdminPageHeader";

export default function TestimonialsPage() {
  const router = useRouter();
  const locale = useLocale();
  const page = useTestimonialStore((state) => state.page);
  const filter = useTestimonialStore((state) => state.filter);
  const setPage = useTestimonialStore((state) => state.setPage);
  const setFilter = useTestimonialStore((state) => state.setFilter);

  const { data, isLoading, error } = useTestimonials({
    page,
    limit: 10,
    status: filter === "published" ? "PUBLISHED" : undefined,
    isFeatured: filter === "featured" ? true : undefined,
  });
  const deleteTestimonial = useDeleteTestimonial();

  const handleDelete = async (id: string) => {
    if (confirm("Confirm Delete")) await deleteTestimonial.mutateAsync(id);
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
    onView: (id) => router.push(`/${locale}/admin/testimonials/${id}`),
    onEdit: (id) => router.push(`/${locale}/admin/testimonials/${id}/edit`),
    onDelete: handleDelete,
  });

  return (
    <div className="ui-admin-page ui-reveal-up container-custom space-y-8 p-4 md:p-6 lg:p-8">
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

      <UniversalDataTable columns={columns} data={testimonials} searchKey="authorName" />

      {pagination && pagination.totalPages > 1 && (
        <div className="border-border/40 flex items-center justify-end border-t pt-4">
          <Button
            variant="outline"
            size="sm"
            disabled={page === 1}
            onClick={() => setPage(page - 1)}
            className="border-border/80 ui-card-hover bg-surface-elevated text-foreground h-9 rounded-xl px-4 text-xs shadow-xs"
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
            className="border-border/80 ui-card-hover bg-surface-elevated text-foreground h-9 rounded-xl px-4 text-xs shadow-xs"
          >
            <I18n>Next</I18n>
          </Button>
        </div>
      )}
    </div>
  );
}
