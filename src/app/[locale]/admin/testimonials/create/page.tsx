"use client";

import { useCreateTestimonial } from "@/features/testimonial";
import { TestimonialForm } from "@/features/testimonial";
import { Link, useRouter } from "@/shared/i18n";
import { Plus, Quote } from "lucide-react";
import I18n from "@/shared/components/I18n";
import { AdminPageHeader } from "@/shared/components/admin/AdminPageHeader";

export default function CreateTestimonialPage() {
  const router = useRouter();
  const createTestimonial = useCreateTestimonial();

  const handleSubmit = async (data: any) => {
    await createTestimonial.mutateAsync(data);
    router.push("/admin/testimonials");
  };

  return (
    <div className="ui-admin-page ui-reveal-up container-custom space-y-8 p-4 md:p-6 lg:p-8">
      <AdminPageHeader
        icon={Plus}
        eyebrow={<I18n>Create Record</I18n>}
        title={<I18n>Create Testimonial</I18n>}
        description={
          <I18n>Add new client feedback with a layout that stays polished in both themes.</I18n>
        }
        actions={
          <Link
            href="/admin/testimonials"
            className="border-border bg-surface-elevated text-foreground ui-card-hover inline-flex h-11 items-center justify-center rounded-xl border px-6 text-sm font-semibold shadow-sm"
          >
            <I18n>Back</I18n>
          </Link>
        }
      />

      <div className="ui-admin-muted-panel ui-card-hover mb-6 flex items-center gap-3">
        <Quote className="text-primary h-4 w-4" />
        <I18n>This editor keeps featured status, rating, and profile details aligned.</I18n>
      </div>

      <div className="ui-admin-section ui-card-hover">
        <TestimonialForm onSubmit={handleSubmit} isSubmitting={createTestimonial.isPending} />
      </div>
    </div>
  );
}
