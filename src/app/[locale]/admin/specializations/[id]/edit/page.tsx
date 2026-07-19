"use client";

import { Button } from "@/components/ui/button";
import { useSpecialization, useUpdateSpecialization } from "@/features/specialization";
import { SpecializationForm } from "@/features/specialization";
import { StateScreen } from "@/shared/components/StateScreen";
import { ArrowLeft, Layers3, PencilLine } from "lucide-react";
import { useParams, useRouter } from "next/navigation";
import I18n from "@/shared/components/I18n";
import { useLocale } from "next-intl";
import { AdminPageHeader } from "@/shared/components/admin/AdminPageHeader";

export default function EditSpecializationPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const locale = useLocale();

  const { data, isLoading } = useSpecialization(id);
  const updateSpecialization = useUpdateSpecialization();

  const handleSubmit = async (formData: any) => {
    await updateSpecialization.mutateAsync({ id, data: formData });
    router.push(`/${locale}/admin/specializations`);
  };

  if (isLoading) {
    return <StateScreen state="loading" title="Loading specialization editor..." compact />;
  }

  if (!data?.data) {
    return <StateScreen state="notFound" title="Specialization record not found" compact />;
  }

  return (
    <div className="ui-admin-page ui-reveal-up container-custom space-y-6 p-4 md:p-6 lg:p-8">
      <AdminPageHeader
        icon={PencilLine}
        eyebrow={<I18n>Edit Record</I18n>}
        title={
          <>
            <I18n>Edit Specialization</I18n>
          </>
        }

        actions={
          <>
            <Button
              variant="outline"
              onClick={() => router.push(`/${locale}/admin/specializations`)}
              className="border-border bg-surface-elevated text-foreground ui-card-hover h-10 cursor-pointer rounded-xl px-4 shadow-sm"
            >
              <ArrowLeft className="mr-2 h-4 w-4" />
              <I18n>Back</I18n>
            </Button>
          </>
        }
      />

      <div className="ui-admin-muted-panel ui-card-hover mb-6 flex items-center gap-3">
        <Layers3 className="text-primary/80 h-4 w-4 shrink-0" />
        <span>
          <I18n>Structured editing keeps the admin experience consistent across resources.</I18n>
        </span>
      </div>

      <div className="ui-admin-section ui-card-hover">
        <SpecializationForm
          initialData={data.data}
          onSubmit={handleSubmit}
          isSubmitting={updateSpecialization.isPending}
        />
      </div>
    </div>
  );
}
