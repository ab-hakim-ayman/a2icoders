"use client";

import { useTestimonial, useUpdateTestimonial } from "@/features/testimonial";
import { TestimonialForm } from "@/features/testimonial";
import { StateScreen } from "@/shared/components/StateScreen";
import { Link, useRouter } from "@/shared/i18n";
import { PencilLine, Quote } from "lucide-react";
import { useParams } from "next/navigation";
import I18n from "@/shared/components/I18n";
import { AdminPageHeader } from "@/shared/components/admin/AdminPageHeader";

export default function EditTestimonialPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const { data, isLoading } = useTestimonial(id);
  const updateTestimonial = useUpdateTestimonial();

  const handleSubmit = async (formData: any) => {
    await updateTestimonial.mutateAsync({ id, data: formData });
    router.push("/admin/testimonials");
  };

  if (isLoading) return <StateScreen state="loading" title="Loading testimonial editor" compact />;

  if (!data?.data) return <StateScreen state="notFound" title="Testimonial not found" compact />;

  return (
    <div className="ui-admin-page ui-reveal-up container-custom space-y-8 p-4 md:p-6 lg:p-8">
      <AdminPageHeader
        icon={PencilLine}
        eyebrow={<I18n>Edit Record</I18n>}
        title={<I18n>Edit Testimonial</I18n>}
        description={
          <I18n>
            Update client feedback while keeping the same structured admin editing pattern.
          </I18n>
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
        <I18n>
          Everything from rating to featured state stays within one consistent editor frame.
        </I18n>
      </div>

      <div className="ui-admin-section ui-card-hover">
        <TestimonialForm
          initialData={data.data}
          onSubmit={handleSubmit}
          isSubmitting={updateTestimonial.isPending}
        />
      </div>
    </div>
  );
}
